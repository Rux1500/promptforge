"""Deterministic mock LLM runner for PromptForge.

A real harness would call provider APIs. To keep the portfolio demo offline,
free and reproducible we generate outputs using a per-(prompt, model, case)
score derived from seed parameters plus a deterministic hash jitter. The
shape of the resulting Run object is identical to what a real runner would
produce, which is what makes the demo credible.
"""
from __future__ import annotations

import hashlib
import math
import time
from typing import Any, Iterator

from app import seed
from app.evaluator import PASS_THRESHOLD, aggregate, evaluate

DIFFICULTY_OFFSET = {"easy": 0.10, "medium": 0.0, "hard": -0.12}


def _hash_unit(*parts: str) -> float:
    """Stable pseudo-random in [0, 1) derived from string parts."""
    digest = hashlib.sha256("|".join(parts).encode("utf-8")).hexdigest()
    return int(digest[:8], 16) / 0xFFFFFFFF


def _quality_score(prompt: dict[str, Any], model: dict[str, Any], dataset: dict[str, Any], case: dict[str, Any]) -> float:
    domain = dataset["domain"]
    base = model["base_quality"]
    base += model["domain_bias"].get(domain, 0.0)
    base += prompt["domain_bias"].get(domain, 0.0)
    base += DIFFICULTY_OFFSET.get(case["difficulty"], 0.0)
    jitter = (_hash_unit(prompt["id"], model["id"], case["id"]) - 0.5) * 0.16
    return max(0.0, min(1.0, base + jitter))


def _pick_output(case: dict[str, Any], score: float) -> str:
    if score >= 0.82:
        return case["expected"]
    if score >= 0.62:
        return case["almost"]
    return case["wrong"]


def _latency_ms(prompt: dict[str, Any], model: dict[str, Any], case: dict[str, Any]) -> int:
    low, high = model["latency_ms"]
    raw = low + (_hash_unit(prompt["id"], model["id"], case["id"], "lat")) * (high - low)
    return int(round(raw + prompt["latency_overhead_ms"]))


def _tokens_in(prompt: dict[str, Any], case: dict[str, Any]) -> int:
    overhead = prompt["tokens_overhead"]
    body = max(1, math.ceil(len(case["input"]) / 4))
    return overhead + body


def _tokens_out(output: str) -> int:
    return max(1, math.ceil(len(output) / 4))


def _cost_usd(model: dict[str, Any], tokens_in: int, tokens_out: int) -> float:
    cost = (tokens_in / 1000.0) * model["cost_in_per_1k"]
    cost += (tokens_out / 1000.0) * model["cost_out_per_1k"]
    return round(cost, 6)


def _filled_template(prompt: dict[str, Any], case_input: str) -> str:
    return prompt["template"].replace("{input}", case_input)


def _execute_case(
    prompt: dict[str, Any], model: dict[str, Any], dataset: dict[str, Any], case: dict[str, Any]
) -> dict[str, Any]:
    score = _quality_score(prompt, model, dataset, case)
    output = _pick_output(case, score)
    latency = _latency_ms(prompt, model, case)
    tokens_in = _tokens_in(prompt, case)
    tokens_out = _tokens_out(output)
    cost = _cost_usd(model, tokens_in, tokens_out)
    metrics = evaluate(output, case["expected"], case.get("keywords", []))
    return {
        "case_id": case["id"],
        "input": case["input"],
        "expected": case["expected"],
        "output": output,
        "difficulty": case["difficulty"],
        "metrics": metrics,
        "latency_ms": latency,
        "tokens_in": tokens_in,
        "tokens_out": tokens_out,
        "cost_usd": cost,
        "quality_signal": round(score, 4),
    }


def run_id(prompt_id: str, model_id: str, dataset_id: str) -> str:
    return f"run::{prompt_id}::{model_id}::{dataset_id}"


def execute_run(prompt_id: str, model_id: str, dataset_id: str) -> dict[str, Any]:
    prompt = seed.get_prompt(prompt_id)
    model = seed.get_model(model_id)
    dataset = seed.get_dataset(dataset_id)
    if not prompt or not model or not dataset:
        raise ValueError("Unknown prompt, model or dataset")

    cases = [_execute_case(prompt, model, dataset, case) for case in dataset["cases"]]
    metrics = [case["metrics"] for case in cases]
    agg = aggregate(metrics)
    return {
        "id": run_id(prompt_id, model_id, dataset_id),
        "prompt_id": prompt_id,
        "model_id": model_id,
        "dataset_id": dataset_id,
        "prompt_name": prompt["name"],
        "model_name": model["name"],
        "dataset_name": dataset["name"],
        "domain": dataset["domain"],
        "cases": cases,
        "aggregate": agg,
        "totals": {
            "cases": len(cases),
            "tokens_in": sum(case["tokens_in"] for case in cases),
            "tokens_out": sum(case["tokens_out"] for case in cases),
            "cost_usd": round(sum(case["cost_usd"] for case in cases), 6),
            "p50_latency_ms": _percentile([case["latency_ms"] for case in cases], 0.5),
            "p95_latency_ms": _percentile([case["latency_ms"] for case in cases], 0.95),
            "total_latency_ms": sum(case["latency_ms"] for case in cases),
        },
        "pass_threshold": PASS_THRESHOLD,
    }


def stream_run(
    prompt_id: str, model_id: str, dataset_id: str, *, sleep: float = 0.18
) -> Iterator[dict[str, Any]]:
    """Yield events shaped for SSE: 'start', many 'case', then 'done'."""
    prompt = seed.get_prompt(prompt_id)
    model = seed.get_model(model_id)
    dataset = seed.get_dataset(dataset_id)
    if not prompt or not model or not dataset:
        raise ValueError("Unknown prompt, model or dataset")

    yield {
        "type": "start",
        "data": {
            "prompt_id": prompt_id,
            "model_id": model_id,
            "dataset_id": dataset_id,
            "prompt_name": prompt["name"],
            "model_name": model["name"],
            "dataset_name": dataset["name"],
            "cases_total": len(dataset["cases"]),
            "domain": dataset["domain"],
            "filled_template_preview": _filled_template(prompt, dataset["cases"][0]["input"]),
        },
    }

    rendered = []
    for index, case in enumerate(dataset["cases"]):
        if sleep:
            time.sleep(sleep)
        case_result = _execute_case(prompt, model, dataset, case)
        rendered.append(case_result)
        yield {
            "type": "case",
            "data": {**case_result, "index": index, "cases_total": len(dataset["cases"])},
        }

    metrics = [case["metrics"] for case in rendered]
    agg = aggregate(metrics)
    totals = {
        "cases": len(rendered),
        "tokens_in": sum(case["tokens_in"] for case in rendered),
        "tokens_out": sum(case["tokens_out"] for case in rendered),
        "cost_usd": round(sum(case["cost_usd"] for case in rendered), 6),
        "p50_latency_ms": _percentile([case["latency_ms"] for case in rendered], 0.5),
        "p95_latency_ms": _percentile([case["latency_ms"] for case in rendered], 0.95),
        "total_latency_ms": sum(case["latency_ms"] for case in rendered),
    }
    yield {
        "type": "done",
        "data": {
            "id": run_id(prompt_id, model_id, dataset_id),
            "aggregate": agg,
            "totals": totals,
            "pass_threshold": PASS_THRESHOLD,
        },
    }


def all_runs_for_dataset(dataset_id: str) -> list[dict[str, Any]]:
    return [
        execute_run(prompt["id"], model["id"], dataset_id)
        for prompt in seed.PROMPTS
        for model in seed.MODELS
    ]


def leaderboard(dataset_id: str) -> dict[str, Any]:
    runs = all_runs_for_dataset(dataset_id)
    rows = [
        {
            "run_id": run["id"],
            "prompt_id": run["prompt_id"],
            "model_id": run["model_id"],
            "prompt_name": run["prompt_name"],
            "model_name": run["model_name"],
            "composite_score": run["aggregate"]["composite_score"],
            "pass_rate": run["aggregate"]["pass_rate"],
            "exact_match_rate": run["aggregate"]["exact_match_rate"],
            "avg_judge_score": run["aggregate"]["avg_judge_score"],
            "p50_latency_ms": run["totals"]["p50_latency_ms"],
            "p95_latency_ms": run["totals"]["p95_latency_ms"],
            "cost_usd": run["totals"]["cost_usd"],
        }
        for run in runs
    ]
    rows.sort(key=lambda row: row["composite_score"], reverse=True)
    pareto = _pareto_front(rows)
    return {
        "dataset_id": dataset_id,
        "rows": rows,
        "champion": rows[0] if rows else None,
        "pareto_front_ids": [row["run_id"] for row in pareto],
    }


def regression_diff(baseline_id: str, candidate_id: str) -> dict[str, Any]:
    baseline = _resolve_run(baseline_id)
    candidate = _resolve_run(candidate_id)
    if baseline["dataset_id"] != candidate["dataset_id"]:
        raise ValueError("Runs are on different datasets and cannot be compared")

    case_diffs: list[dict[str, Any]] = []
    regressions = improvements = unchanged = 0
    for base_case, cand_case in zip(baseline["cases"], candidate["cases"]):
        base_score = base_case["metrics"]["composite_score"]
        cand_score = cand_case["metrics"]["composite_score"]
        delta = round(cand_score - base_score, 4)
        base_passed = base_case["metrics"]["passed"] >= 1.0
        cand_passed = cand_case["metrics"]["passed"] >= 1.0
        if base_passed and not cand_passed:
            verdict = "regression"
            regressions += 1
        elif not base_passed and cand_passed:
            verdict = "improvement"
            improvements += 1
        else:
            if delta > 0.05:
                verdict = "improvement"
                improvements += 1
            elif delta < -0.05:
                verdict = "regression"
                regressions += 1
            else:
                verdict = "unchanged"
                unchanged += 1
        case_diffs.append(
            {
                "case_id": base_case["case_id"],
                "input": base_case["input"],
                "expected": base_case["expected"],
                "baseline_output": base_case["output"],
                "candidate_output": cand_case["output"],
                "baseline_score": base_score,
                "candidate_score": cand_score,
                "delta": delta,
                "verdict": verdict,
            }
        )

    summary = {
        "regressions": regressions,
        "improvements": improvements,
        "unchanged": unchanged,
        "score_delta": round(
            candidate["aggregate"]["composite_score"] - baseline["aggregate"]["composite_score"], 4
        ),
        "pass_rate_delta": round(
            candidate["aggregate"]["pass_rate"] - baseline["aggregate"]["pass_rate"], 4
        ),
        "cost_delta_usd": round(
            candidate["totals"]["cost_usd"] - baseline["totals"]["cost_usd"], 6
        ),
        "latency_delta_ms": candidate["totals"]["p50_latency_ms"] - baseline["totals"]["p50_latency_ms"],
    }
    return {
        "baseline": _short(baseline),
        "candidate": _short(candidate),
        "summary": summary,
        "cases": case_diffs,
    }


def _short(run: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": run["id"],
        "prompt_id": run["prompt_id"],
        "prompt_name": run["prompt_name"],
        "model_id": run["model_id"],
        "model_name": run["model_name"],
        "dataset_id": run["dataset_id"],
        "dataset_name": run["dataset_name"],
        "composite_score": run["aggregate"]["composite_score"],
        "pass_rate": run["aggregate"]["pass_rate"],
        "cost_usd": run["totals"]["cost_usd"],
        "p50_latency_ms": run["totals"]["p50_latency_ms"],
    }


def _resolve_run(identifier: str) -> dict[str, Any]:
    parts = identifier.split("::")
    if len(parts) != 4 or parts[0] != "run":
        raise ValueError("Invalid run id")
    return execute_run(parts[1], parts[2], parts[3])


def _percentile(values: list[int], pct: float) -> int:
    if not values:
        return 0
    ordered = sorted(values)
    rank = max(0, min(len(ordered) - 1, int(round((len(ordered) - 1) * pct))))
    return ordered[rank]


def _pareto_front(rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Pareto-optimal on (composite_score MAX, cost_usd MIN, p50_latency_ms MIN)."""
    front = []
    for candidate in rows:
        dominated = False
        for other in rows:
            if other is candidate:
                continue
            if (
                other["composite_score"] >= candidate["composite_score"]
                and other["cost_usd"] <= candidate["cost_usd"]
                and other["p50_latency_ms"] <= candidate["p50_latency_ms"]
                and (
                    other["composite_score"] > candidate["composite_score"]
                    or other["cost_usd"] < candidate["cost_usd"]
                    or other["p50_latency_ms"] < candidate["p50_latency_ms"]
                )
            ):
                dominated = True
                break
        if not dominated:
            front.append(candidate)
    return front


def initial_payload() -> dict[str, Any]:
    """Pre-compute everything needed for the initial UI render."""
    boards = {dataset["id"]: leaderboard(dataset["id"]) for dataset in seed.DATASETS}
    overall: dict[str, Any] = {
        "datasets_total": len(seed.DATASETS),
        "prompts_total": len(seed.PROMPTS),
        "models_total": len(seed.MODELS),
        "cases_total": sum(len(dataset["cases"]) for dataset in seed.DATASETS),
        "runs_total": len(seed.PROMPTS) * len(seed.MODELS) * len(seed.DATASETS),
    }
    champion_per_dataset = {
        dataset_id: board["champion"] for dataset_id, board in boards.items()
    }
    return {
        "datasets": seed.list_dataset_summaries(),
        "prompts": seed.list_prompt_summaries(),
        "models": seed.list_model_summaries(),
        "leaderboards": boards,
        "champions": champion_per_dataset,
        "summary": overall,
        "pass_threshold": PASS_THRESHOLD,
    }
