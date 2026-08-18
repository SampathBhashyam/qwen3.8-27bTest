# Task List

Working through the spec (`SPEC.md`) one piece at a time. After each task: verify it works before moving on; when in doubt, ask the user to check instead of plowing ahead.

Status legend: `[ ]` todo · `[~]` in progress · `[x]` done · `[?]` needs user verification

## 1. Scaffold & dependencies
- [x] Vite + React project structure (`package.json`, `vite.config.js`, `index.html`, `src/`)
- [x] Dependencies installed: `react`, `react-dom`, `tailwindcss`, `@tailwindcss/vite`, `daisyUI` (v5), Vite dev plugins
- [x] `npm run dev` starts cleanly; `npm run build` succeeds (verified — colon-in-path quirk worked around, see `LocalDebug.md`)
- [x] `LocalDebug.md` instructions actually work as written (dev/build/preview all verified)
- [x] App renders a simple "Hi" page (verified on dev server via curl)
- [x] **User verified:** Hi page looks right in the browser

## 2. Settings + model list
- [x] Settings section with Ollama URL input (default `http://localhost:11434`), held in state
- [x] Fetch models from `GET {url}/api/tags` on settings change
- [x] Model dropdown (daisyUI select) populated with available models
- [x] Clear error display when the server is unreachable / no models
- [x] **User verified** (models listed from `http://192.168.86.155:11434`, selection sticks, error state shown)

## 3. Chat UI (core)
- [x] Message thread rendered with daisyUI chat bubbles (user + assistant, in order)
- [x] Multi-line input (textarea) + send control; Enter sends, Shift+Enter newlines
- [x] Send via `POST {url}/api/chat` with `stream: true`; render assistant reply as it streams in
- [x] Disable input while a reply is in flight (busy state on textarea + send button)
- [x] History is in-memory only (`useState` in `useChat`) — nothing persisted
- [x] **User verified**

## 4. Model switch with verification
- [x] Changing the dropdown disables input (textarea + send) and shows a daisyUI spinner on the chat screen
- [x] Verification call: `verifyModel.js` sends `"Are you up and running?"`; spinner stays until a successful response **from the model** (HTTP errors, empty response, 180s timeout count as not-ready)
- [x] On failure/timeout: spinner dismissed, input re-enabled, error shown in settings
- [x] Verification message does not appear in the chat history (separate non-streaming call)
- [x] **User verified**

## 5. Clear chat
- [x] "Clear chat" button empties the in-memory history and resets conversation state
- [x] Selected model and settings unchanged after clearing
- [x] **User verified**

## 6. Polish & final pass
- [x] Empty state + new: "Select a model in settings" hint when no model available
- [x] Consistent error handling across fetch calls (model fetch, chat, verification); stale switch errors cleared on success
- [x] Per-message assistant model label (switching models no longer relabels old bubbles)
- [x] Code cleanup pass against `AGENTS.md` (dropped unused dark theme; no dead code)
- [x] `SPEC.md` re-checked against implemented behavior; `LocalDebug.md` re-checked
- [x] **User verified (final)** — incl. desktop window-resize check

---

**All tasks complete. App fully working and user sign-off given (2025-08-17).**
