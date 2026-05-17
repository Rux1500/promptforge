from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Iterator

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles

from app import runner, seed
from app.models import CompareRequest, CustomCaseRequest, RunRequest

ROOT_DIR = Path(__file__).resolve().parents[1]
STATIC_DIR = ROOT_DIR / "static"

app = FastAPI(title="PromptForge", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
async def index() -> HTMLResponse:
    html = (STATIC_DIR / "index.html").read_text(encoding="utf-8")
    payload = json.dumps(runner.initial_payload(), ensure_ascii=False)
    return HTMLResponse(
        html.replace("__INITIAL_DATA__", payload),
        headers={"Cache-Control": "no-store, max-age=0"},
    )


@app.get("/api/health")
async def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "datasets": len(seed.DATASETS),
        "prompts": len(seed.PROMPTS),
        "models": len(seed.MODELS),
        "cases": sum(len(dataset["cases"]) for dataset in seed.DATASETS),
    }


@app.get("/api/initial")
async def initial() -> dict[str, Any]:
    return runner.initial_payload()


@app.get("/api/datasets")
async def datasets() -> list[dict[str, Any]]:
    return seed.list_dataset_summaries()


@app.get("/api/datasets/{dataset_id}")
async def dataset_detail(dataset_id: str) -> dict[str, Any]:
    item = seed.get_dataset(dataset_id)
    if not item:
        raise HTTPException(status_code=404, detail="Dataset not found")
    return item


@app.get("/api/prompts")
async def prompts() -> list[dict[str, Any]]:
    return seed.list_prompt_summaries()


@app.get("/api/prompts/{prompt_id}")
async def prompt_detail(prompt_id: str) -> dict[str, Any]:
    item = seed.get_prompt(prompt_id)
    if not item:
        raise HTTPException(status_code=404, detail="Prompt not found")
    return item


@app.get("/api/models")
async def models() -> list[dict[str, Any]]:
    return seed.list_model_summaries()


@app.get("/api/leaderboard/{dataset_id}")
async def leaderboard(dataset_id: str) -> dict[str, Any]:
    if not seed.get_dataset(dataset_id):
        raise HTTPException(status_code=404, detail="Dataset not found")
    return runner.leaderboard(dataset_id)


@app.post("/api/run")
async def run_eval(payload: RunRequest) -> dict[str, Any]:
    try:
        return runner.execute_run(payload.prompt_id, payload.model_id, payload.dataset_id)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc


@app.post("/api/compare")
async def compare_runs(payload: CompareRequest) -> dict[str, Any]:
    try:
        return runner.regression_diff(payload.baseline_id, payload.candidate_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@app.post("/api/custom-case")
async def custom_case(payload: CustomCaseRequest) -> dict[str, Any]:
    prompt = seed.get_prompt(payload.prompt_id)
    model = seed.get_model(payload.model_id)
    if not prompt or not model:
        raise HTTPException(status_code=404, detail="Prompt or model not found")
    case = {
        "id": "custom",
        "input": payload.input,
        "expected": payload.expected,
        "almost": payload.expected,
        "wrong": "",
        "keywords": payload.keywords,
        "difficulty": payload.difficulty if payload.difficulty in {"easy", "medium", "hard"} else "medium",
    }
    fake_dataset = {"id": "custom", "name": "Custom case", "domain": "factual", "cases": [case]}
    case_result = runner._execute_case(prompt, model, fake_dataset, case)  # noqa: SLF001
    return {
        "prompt": {"id": prompt["id"], "name": prompt["name"], "version": prompt["version"]},
        "model": {"id": model["id"], "name": model["name"], "provider": model["provider"]},
        "case": case_result,
    }


@app.get("/api/run/stream")
async def stream_run(prompt_id: str, model_id: str, dataset_id: str) -> StreamingResponse:
    if not seed.get_prompt(prompt_id) or not seed.get_model(model_id) or not seed.get_dataset(dataset_id):
        raise HTTPException(status_code=404, detail="Unknown prompt, model or dataset")

    def event_source() -> Iterator[bytes]:
        for event in runner.stream_run(prompt_id, model_id, dataset_id):
            payload = json.dumps(event["data"], ensure_ascii=False)
            yield f"event: {event['type']}\ndata: {payload}\n\n".encode("utf-8")

    return StreamingResponse(
        event_source(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-store",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )
