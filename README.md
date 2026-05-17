# PromptForge

![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688.svg)
![Models](https://img.shields.io/badge/models-16-7c3aed.svg)
![Runs](https://img.shields.io/badge/runs-320-22d3ee.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

LLM evaluation lab: compare prompts and models on shared datasets, score quality, latency and cost, and detect regressions before they ship to production.

## 🟢 Live demo

| What | Where |
|---|---|
| Live demo | **http://89.167.48.92:8015** |
| Leaderboard | http://89.167.48.92:8015/ → *Leaderboard* tab |
| Regression diff (A/B) | http://89.167.48.92:8015/ → *Compare* tab |
| Health probe | http://89.167.48.92:8015/api/health |

**16 frontier models · 5 prompt variants · 4 datasets · 320 pre-computed runs.** Open the leaderboard, pick a dataset, watch the Pareto front (composite ↑ vs cost ↓ vs latency ↓) draw itself. Run a fresh evaluation over Server-Sent Events and see results stream in case-by-case.

## Stack

- FastAPI + Pydantic
- Vanilla HTML + CSS + JS (no build step)
- Server-Sent Events for live evaluation streaming
- Deterministic mock LLM runner so the demo works fully offline

## Features

- 4 datasets across factual QA, summarization, classification and reasoning
- 5 versioned prompt templates with per-domain bias (concise, refined, chain-of-thought, expert persona, few-shot exemplars)
- 16 research-backed simulated frontier models from 7 providers — Claude Opus 4.7 / 4.6 / 4.5, Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.5 / 5.5 Pro / 5.4 mini, Gemini 3.1 Pro / 3 Flash / 3.1 Flash-Lite, Grok 4.3, DeepSeek V4 Flash / V4 Pro, GPT-OSS 120B on Groq, Qwen3.6 Max Preview — with source URLs, release status, context windows, pricing basis, latency and cost bands
- 320 pre-computed prompt × model × dataset runs power the leaderboard on first load
- Prompt × model leaderboard with composite score, pass rate, exact match, judge score, p50 latency, cost
- Pareto front detection across (quality, cost, latency)
- Regression diff: A/B compare runs, identify regressed and improved cases
- Live runner over Server-Sent Events with progressive case-by-case results
- Bilingual UI (RU/EN), dark/light theme, mobile-responsive

## Local run

```bash
python -m venv .venv
. .venv/Scripts/activate    # Windows
. .venv/bin/activate        # Linux/macOS
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8015
```

Open http://127.0.0.1:8015.

## API surface

- `GET /api/health` — liveness, dataset and model counts
- `GET /api/initial` — full payload powering the UI on first load
- `GET /api/datasets`, `GET /api/datasets/{id}` — dataset registry
- `GET /api/prompts`, `GET /api/prompts/{id}` — prompt registry
- `GET /api/models` — model fleet
- `GET /api/leaderboard/{dataset_id}` — full leaderboard with Pareto front
- `POST /api/run` — execute a deterministic eval run
- `POST /api/compare` — A/B regression diff between two runs
- `POST /api/custom-case` — score a custom (input, expected) tuple against any prompt × model
- `GET /api/run/stream` — Server-Sent Events stream of a fresh run

## Methodology

Each test case carries `expected`, `almost`, `wrong`, `keywords` and `difficulty`. The runner derives a deterministic quality score from `(model.base_quality + model.domain_bias + prompt.domain_bias + difficulty_offset + hash_jitter)`, which selects the verbatim, near-miss or wrong output. Metrics are then computed from that output:

- `exact_match`
- `token_f1`
- `semantic_similarity` (character-bigram cosine, no external models)
- `keyword_coverage`
- `length_ratio`
- `judge_score` (1–5, blended F1 + similarity)
- `composite_score` (configurable weights, default in `evaluator.py`)

The runner aggregates these into pass rate, p50 / p95 latency, total cost and tokens. The leaderboard sorts by composite score and highlights the Pareto front on (composite ↑, cost ↓, latency ↓).

## Why simulated outputs

PromptForge is shaped exactly like a production eval harness — datasets, prompts, models, runs, regressions, Pareto front — but uses deterministic mock outputs so the live demo is free, instant and reproducible. Swapping the runner for real provider clients is a localized change inside `app/runner.py`.

## License

MIT for personal portfolio use. Live demo on `http://89.167.48.92:8015`.
