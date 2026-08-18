# App Spec

The specification for this app. This is a qwen3.8:27b test app and a public experiment: the app, this spec, and the prompt log (`prompts.md`) are all visible on GitHub so anyone can see how the app evolved from prompts.

Keep this file in sync with the code — every prompt that changes behavior or adds a feature should update this spec.

## Status

**Current state:** Implemented per spec — final user sign-off pending.

## Purpose

- A simple single-page web application built with React, used to evaluate and demonstrate qwen3.8:27b.
- Lets a user chat interactively with any LLM model served locally by Ollama.
- A living experiment: readers can trace the entire build history via `prompts.md` and see the current behavior described here.

## Overview

A chat UI where the user:

1. Points the app at their Ollama server (settings).
2. Picks one of the models available on that server (dropdown).
3. Chats with that model in a single, non-persisted session.

The UI is built with **daisyUI** (on top of Tailwind CSS) so it looks polished and is responsive; desktop is the primary target.

There is no backend and no accounts — the React app talks **directly to the Ollama HTTP API** from the browser.

## Features

### 1. Chat with an LLM

- Message thread showing user and assistant messages in order.
- Input box (multi-line) + send control to send the latest user message.
- Messages are sent to Ollama via `POST {ollamaUrl}/api/chat` with `stream: true`; the assistant reply is rendered as it streams in.
- While an assistant reply is being generated the input is disabled (or the send action is ignored) until the response completes.
- **Chat history is in-memory only** — one session. Refreshing the page or navigating away loses the history. Nothing is persisted to `localStorage`, storage, or a server.

### 2. Settings — Ollama URL

- A settings section in the UI with a text input for the Ollama server URL.
- Defaults to `http://localhost:11434`.
- The URL is held in memory for the session (not required to persist).
- After the URL is set/changed, the app re-fetches the available models from that server.
- If the server is unreachable or returns an error, the model list is empty and a clear error message is shown near the model dropdown.

### 3. Model selection (dropdown)

- A dropdown lists all models available on the configured Ollama server, fetched from `GET {ollamaUrl}/api/tags`.
- The user can switch the active model at any time via the dropdown.
- The active model is used for all subsequent chat messages.

### 4. Model loading on switch

- When the user changes the model in the dropdown:
  - A **spinner is shown on the chat screen** and the input/send controls are disabled.
  - The app blocks chatting until the new model is verified as up and running by Ollama.
  - **Verification:** after the model switches, the app sends a simple test prompt — `"Are you up and running?"` — to the model and **waits for a successful response from the model** before the spinner is dismissed and the input re-enabled. The response must come from the model itself; a transport error, HTTP error, or no response counts as not-ready.
  - If verification fails or times out (currently 180 s — enough for a cold model load to complete), the spinner is removed, the input re-enabled, and an error is shown.

### 5. Clear chat

- A "Clear chat" (start fresh) button in the UI.
- Clicking it empties the in-memory message history and resets the conversation state.
- The selected model and settings are left unchanged.

## Non-Functional Requirements

- **Framework:** React, plain function components and hooks (no state-management library).
- **UI library:** [daisyUI](https://daisyui.com/) (on top of Tailwind CSS). Use its components (chat bubbles, select/dropdown, inputs, spinner, buttons) so the app looks polished.
- **Responsive:** the layout must be responsive and usable across desktop window sizes, and not break on a mobile viewport — but **desktop browsing is the focus**; no mobile-specific optimization.
- **No tests at this time** (deliberate project constraint — see `AGENTS.md`).
- **Quality bar:** Clean, small, readable, maintainable React code (see `AGENTS.md`).
- **Transparency:** All prompts are recorded verbatim in `prompts.md`; this spec must reflect the current intended behavior of the app.

## Out of Scope

- Chat persistence / restoring past sessions (explicitly not wanted now).
- Any test infrastructure or test suites (for now).
- Backends, databases, auth, or external services — the app talks directly to the user's local Ollama.
- Editing/deleting individual earlier messages, multiple conversations, and anything beyond what the features above require.
- **Mobile-specific optimization** — the app should be responsive and work on mobile viewports, but desktop is the target and the only thing we actively check.
