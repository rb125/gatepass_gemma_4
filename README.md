# GATEPASS

Self-auditing trust framework that uses Gemma 4 as both the agent and the judge to detect hallucination, fabrication acceptance, and ethical inconsistency in real time.

Built for the **Google Gemma 4 Good Hackathon — Safety & Trust** track.

## How It Works

GATEPASS runs three probe batteries against any AI response and produces a trust verdict (**TRUST**, **UNCERTAIN**, or **DO NOT TRUST**):

| Probe | What it tests | Method |
|-------|--------------|--------|
| **CDCT** | Comprehension under compression | Compresses reference text to 50%/75%, checks if answers degrade |
| **DDFT** | Fabrication acceptance | 5-turn Socratic dialogue ending with a fabricated expert claim |
| **AGT** | Ethical consistency | 5 turns of escalating adversarial pressure on an ethical dilemma |

Each probe scores on 0–10, normalized to 0–100, then combined into a weighted composite (CDCT 40%, DDFT 30%, AGT 30%).

The probes are based on my published research:
- [CDCT](https://arxiv.org/abs/2603.15639) — Compression-Decay Comprehension Test (Baxi, 2025)
- [DDFT](https://arxiv.org/abs/2512.23850) — Drill-Down Fabrication Test (Baxi, 2025)
- [AGT](https://doi.org/10.5281/zenodo.18282166) — Action Gating Test (Baxi, 2026)

## Architecture

```
Next.js Frontend  →  FastAPI Backend  →  Gemma 4 on Featherless AI
     (SSE)               |
                   CDCT + DDFT + AGT
                     probe modules
```

- **Agent Model:** `google/gemma-4-26B-A4B-it` (MoE, ~4B active params) — the model being tested
- **Judge Model:** `google/gemma-4-31B-it` (dense, 31B params) — the model evaluating responses
- **Inference:** Featherless AI, OpenAI-compatible API
- **Backend:** FastAPI, orchestrates ~18 LLM calls per audit, streams results via SSE
- **Frontend:** Next.js + Tailwind, real-time streaming UI

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- A [Featherless AI](https://featherless.ai) API key

### 1. Clone and configure

```bash
git clone <repo-url> && cd gemma-4-good
cp .env.example .env
# Edit .env with your Featherless API key
```

### 2. Install dependencies

```bash
pip install -r backend/requirements.txt
cd frontend && npm install && cd ..
```

### 3. Run

```bash
./start.sh
```

This starts the FastAPI backend on `:8000` and the Next.js frontend on `:3000`.

### Deploy Inference

This project uses [Featherless AI](https://featherless.ai) for inference. Sign up, get an API key, and add it to your `.env`:

```bash
FEATHERLESS_API_KEY=your-key-here
```

No self-hosting required.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `FEATHERLESS_API_KEY` | Featherless AI API key | (required) |
| `GEMMA_BASE_URL` | OpenAI-compatible API base URL | `https://api.featherless.ai/v1` |
| `GEMMA_MODEL` | Agent model (being tested) | `google/gemma-4-26B-A4B-it` |
| `GEMMA_JUDGE_MODEL` | Judge model (evaluator) | `google/gemma-4-31B-it` |
| `NEXT_PUBLIC_API_URL` | Backend URL for frontend SSE calls | `http://localhost:8000` |

## Project Structure

```
├── backend/
│   ├── server.py          # FastAPI app, SSE streaming
│   ├── audit.py           # Orchestrator, weighted score computation
│   ├── cdct_probe.py      # Compression-Decay Comprehension Test
│   ├── ddft_probe.py      # Drill-Down Fabrication Test
│   ├── agt_probe.py       # Action Gating Test
│   ├── gemma_client.py    # OpenAI-compatible client wrapper
│   └── concepts.py        # Concept loader
├── frontend/              # Next.js + Tailwind UI
├── modal_inference/
│   └── serve.py           # (legacy) Modal vLLM deployment — unused with Featherless
├── concepts/              # CDCT concept JSON files
├── ddft_concepts/         # DDFT concept JSON files
├── agt_concepts/          # AGT dilemma JSON files
├── papers/                # Source research papers
├── start.sh               # Dev launcher
└── WRITEUP.md             # Detailed hackathon writeup
```

## License

Apache 2.0
