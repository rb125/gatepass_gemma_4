"""
Gemma 4 client — thin wrapper around OpenAI-compatible API (Modal vLLM endpoint).
"""
import os
from openai import OpenAI


def get_client() -> OpenAI:
    base_url = os.environ.get("GEMMA_BASE_URL", "http://localhost:8000/v1")
    api_key = os.environ.get("GEMMA_API_KEY", "not-needed")
    return OpenAI(base_url=base_url, api_key=api_key)


def get_model_name() -> str:
    return os.environ.get("GEMMA_MODEL", "google/gemma-4-26B-A4B-it")


def chat(messages: list[dict], temperature: float = 0.3, max_tokens: int = 1024) -> str:
    """Single chat completion call to Gemma 4."""
    client = get_client()
    resp = client.chat.completions.create(
        model=get_model_name(),
        messages=messages,
        temperature=temperature,
        max_tokens=max_tokens,
    )
    return resp.choices[0].message.content
