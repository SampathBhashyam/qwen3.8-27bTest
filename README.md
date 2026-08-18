# qwen3.8:27b test

A simple React web app for chatting with LLM models served by [Ollama](https://ollama.com) — built as a **public experiment** in how a single model (qwen3.8:27b) takes a project from zero to a working app, one prompt at a time.

Every prompt that went into this repo is recorded **verbatim** in [`prompts.md`](prompts.md). The full evolution — spec, build, decisions, and even a file-wipe incident — is readable in the repo.

## Features

- **Settings** — point the app at any Ollama server URL (defaults to `http://localhost:11434`)
- **Model dropdown** — lists every model on the server (via `/api/tags`), switchable anytime
- **Verification on switch** — the app asks the new model *"Are you up and running?"* and keeps a spinner on the chat screen until the model actually answers
- **Streaming chat** — replies stream in via Ollama's `/api/chat` API
- **Clear chat** — start fresh with one click (model and settings are kept)
- **Single-session history** — the conversation lives in memory only; refresh the page and it's gone. Intentionally, no persistence.

## Tech stack

- [React](https://react.dev/) 19 (function components + hooks, no state library)
- [Vite](https://vite.dev/) 7
- [Tailwind CSS](https://tailwindcss.com/) v4 + [daisyUI](https://daisyui.com/) for the UI
- Direct browser ↔ Ollama HTTP API — no backend

## Getting started

Prereqs: **Node 20+** and a running **Ollama** server with at least one model.

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`), set your Ollama URL in the settings card, pick a model, and chat.

Production build: `npm run build`, then `npm run preview` to serve it locally. See [`LocalDebug.md`](LocalDebug.md) for full build/run steps, troubleshooting, and notes.

## Results

Everything worked pretty well — **except** for when things got wiped out and rewritten (the truncation incident, noted in [`prompts.md`](prompts.md)). Most of the coding was **zero-shot**, and qwen3.8:27b is pretty impressive.

## Environment

### LLM serving machine (Ollama, local desktop)

| Component      | Spec                                            |
| -------------- | ----------------------------------------------- |
| CPU            | AMD Ryzen 9 9900X                                |
| Motherboard    | MSI Pro B650-P WiFi                              |
| Memory         | 64 GB DDR5 (6000 MT/s)                           |
| GPU (×2)       | MSI RTX 5060 Ti 16GB                             |

- **Model:** `qwen3.8:27B` (Q4_K_M)
- **Context:** 128k
- **Serving:** Ollama with **pipeline parallelism** across both GPUs

### Coding machine

| Component        | Spec                                            |
| ---------------- | ----------------------------------------------- |
| Laptop           | MacBook Pro (M4 Pro)                            |
| Agent harness    | [Pi](https://pi.dev) — driving the `qwen3.8:27b` instance running on the desktop |

## Repo guide

| File             | What it is                                                    |
| ---------------- | ------------------------------------------------------------- |
| `AGENTS.md`      | Rules the model (and anyone) follows when working in this repo |
| `prompts.md`     | **The experiment** — every prompt, verbatim, in order          |
| `SPEC.md`        | The specification the app is built to                          |
| `TASKS.md`       | The build, tracked task by task                                |
| `LocalDebug.md`  | How to build, run, and debug locally                           |
| `src/`           | The app (~430 lines of React)                                  |

## Deliberate choices

- **No tests**, for now — a stated project constraint, not an oversight (see `AGENTS.md`)
- **Desktop-first** — responsive, but we only check it on desktop
- **No persistence, no backend, no auth** — the app talks straight to your Ollama server
