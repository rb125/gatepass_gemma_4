"""
GATEPASS-Gemma: Modal inference server for Gemma 4 27B IT via vLLM.
Exposes an OpenAI-compatible API at /v1.

Deploy:  modal deploy modal_inference/serve.py
Test:    curl <url>/v1/models
"""
import subprocess

import modal

MODEL_ID = "google/gemma-4-26B-A4B-it"
MODEL_DIR = "/model-cache"

vllm_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "vllm>=0.8.5",
        "hf_transfer",
        "huggingface_hub[hf_transfer]",
    )
    .env({"HF_HUB_ENABLE_HF_TRANSFER": "1"})
)

app = modal.App("gatepass-gemma")
model_volume = modal.Volume.from_name("gemma4-weights", create_if_missing=True)


@app.function(
    image=vllm_image,
    gpu="A100-80GB",
    volumes={MODEL_DIR: model_volume},
    secrets=[modal.Secret.from_name("huggingface-secret")],
    timeout=600,
    min_containers=1,  # keep warm to avoid cold starts
)
@modal.concurrent(max_inputs=32)
@modal.web_server(port=8000, startup_timeout=600)
def serve():
    cmd = [
        "python", "-m", "vllm.entrypoints.openai.api_server",
        "--model", MODEL_ID,
        "--download-dir", MODEL_DIR,
        "--dtype", "bfloat16",
        "--max-model-len", "8192",
        "--gpu-memory-utilization", "0.90",
        "--host", "0.0.0.0",
        "--port", "8000",
        "--tensor-parallel-size", "1",
        "--trust-remote-code",
    ]
    subprocess.Popen(cmd)


@app.function(
    image=vllm_image,
    volumes={MODEL_DIR: model_volume},
    secrets=[modal.Secret.from_name("huggingface-secret")],
    timeout=3600,
)
def download_weights():
    from huggingface_hub import snapshot_download

    snapshot_download(
        MODEL_ID,
        local_dir=MODEL_DIR,
        ignore_patterns=["*.pt", "*.bin"],
    )
    model_volume.commit()
    print(f"Weights downloaded to {MODEL_DIR}")
