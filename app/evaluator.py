"""Metric library for PromptForge.

All metrics are deterministic and require no external models — they rely on
classical text similarity so the lab works offline as a portfolio demo while
still being structurally identical to a real evaluation harness.
"""
from __future__ import annotations

import math
import re
from collections import Counter

_TOKEN_RE = re.compile(r"[\w']+", re.UNICODE)

DEFAULT_WEIGHTS: dict[str, float] = {
    "exact_match": 0.18,
    "token_f1": 0.20,
    "semantic_similarity": 0.20,
    "keyword_coverage": 0.18,
    "length_ratio": 0.09,
    "judge_score_norm": 0.15,
}

PASS_THRESHOLD: float = 0.70


def _normalize(text: str) -> str:
    return " ".join(text.lower().strip().split())


def _tokens(text: str) -> list[str]:
    return _TOKEN_RE.findall(text.lower())


def exact_match(output: str, expected: str) -> float:
    return 1.0 if _normalize(output) == _normalize(expected) else 0.0


def token_f1(output: str, expected: str) -> float:
    out = Counter(_tokens(output))
    exp = Counter(_tokens(expected))
    if not out or not exp:
        return 0.0
    common = out & exp
    same = sum(common.values())
    if same == 0:
        return 0.0
    precision = same / sum(out.values())
    recall = same / sum(exp.values())
    return 2 * precision * recall / (precision + recall)


def _bigrams(text: str) -> Counter:
    text = text.lower().strip()
    if len(text) < 2:
        return Counter([text])
    return Counter(text[i : i + 2] for i in range(len(text) - 1))


def semantic_similarity(output: str, expected: str) -> float:
    """Character-bigram cosine similarity — cheap, deterministic, no model."""
    a, b = _bigrams(output), _bigrams(expected)
    if not a or not b:
        return 0.0
    common_keys = set(a) & set(b)
    dot = sum(a[k] * b[k] for k in common_keys)
    norm_a = math.sqrt(sum(v * v for v in a.values()))
    norm_b = math.sqrt(sum(v * v for v in b.values()))
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return dot / (norm_a * norm_b)


def keyword_coverage(output: str, keywords: list[str]) -> float:
    if not keywords:
        return 1.0
    text = output.lower()
    hits = sum(1 for keyword in keywords if keyword.lower() in text)
    return hits / len(keywords)


def length_ratio(output: str, expected: str) -> float:
    a, b = len(output), len(expected) or 1
    return max(0.0, 1.0 - min(1.0, abs(a - b) / max(b, 1)))


def judge_score(output: str, expected: str) -> float:
    """Cheap LLM-as-judge proxy: 1..5 derived from F1 + semantic similarity."""
    blend = 0.5 * token_f1(output, expected) + 0.5 * semantic_similarity(output, expected)
    return round(1.0 + blend * 4.0, 2)


def composite_score(metrics: dict[str, float], weights: dict[str, float] | None = None) -> float:
    weights = weights or DEFAULT_WEIGHTS
    judge_norm = (metrics.get("judge_score", 1.0) - 1.0) / 4.0
    parts = {
        "exact_match": metrics.get("exact_match", 0.0),
        "token_f1": metrics.get("token_f1", 0.0),
        "semantic_similarity": metrics.get("semantic_similarity", 0.0),
        "keyword_coverage": metrics.get("keyword_coverage", 0.0),
        "length_ratio": metrics.get("length_ratio", 0.0),
        "judge_score_norm": judge_norm,
    }
    total_weight = sum(weights.values()) or 1.0
    score = sum(parts[name] * weights.get(name, 0.0) for name in parts) / total_weight
    return round(min(1.0, max(0.0, score)), 4)


def evaluate(output: str, expected: str, keywords: list[str]) -> dict[str, float]:
    em = exact_match(output, expected)
    f1 = round(token_f1(output, expected), 4)
    sem = round(semantic_similarity(output, expected), 4)
    kw = round(keyword_coverage(output, keywords), 4)
    lr = round(length_ratio(output, expected), 4)
    judge = judge_score(output, expected)
    metrics = {
        "exact_match": em,
        "token_f1": f1,
        "semantic_similarity": sem,
        "keyword_coverage": kw,
        "length_ratio": lr,
        "judge_score": judge,
    }
    metrics["composite_score"] = composite_score(metrics)
    metrics["passed"] = 1.0 if metrics["composite_score"] >= PASS_THRESHOLD else 0.0
    return metrics


def aggregate(case_metrics: list[dict[str, float]]) -> dict[str, float]:
    if not case_metrics:
        return {
            "composite_score": 0.0,
            "exact_match_rate": 0.0,
            "avg_token_f1": 0.0,
            "avg_semantic_similarity": 0.0,
            "avg_keyword_coverage": 0.0,
            "avg_length_ratio": 0.0,
            "avg_judge_score": 0.0,
            "pass_rate": 0.0,
            "passed": 0,
            "failed": 0,
        }

    def avg(key: str) -> float:
        return round(sum(item[key] for item in case_metrics) / len(case_metrics), 4)

    passed = int(sum(item["passed"] for item in case_metrics))
    return {
        "composite_score": avg("composite_score"),
        "exact_match_rate": avg("exact_match"),
        "avg_token_f1": avg("token_f1"),
        "avg_semantic_similarity": avg("semantic_similarity"),
        "avg_keyword_coverage": avg("keyword_coverage"),
        "avg_length_ratio": avg("length_ratio"),
        "avg_judge_score": round(avg("judge_score"), 2),
        "pass_rate": round(passed / len(case_metrics), 4),
        "passed": passed,
        "failed": len(case_metrics) - passed,
    }
