from __future__ import annotations

from pydantic import BaseModel, Field


class RunRequest(BaseModel):
    prompt_id: str = Field(..., min_length=1)
    model_id: str = Field(..., min_length=1)
    dataset_id: str = Field(..., min_length=1)


class CompareRequest(BaseModel):
    baseline_id: str = Field(..., min_length=1)
    candidate_id: str = Field(..., min_length=1)


class CustomCaseRequest(BaseModel):
    prompt_id: str = Field(..., min_length=1)
    model_id: str = Field(..., min_length=1)
    expected: str = Field(..., min_length=1, max_length=600)
    input: str = Field(..., min_length=1, max_length=1200)
    keywords: list[str] = Field(default_factory=list)
    difficulty: str = Field(default="medium")
