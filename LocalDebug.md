# LocalDebug.md

How to build and run this app locally.

## Prerequisites

- **Node.js** 20+ and npm (check with `node -v`).
- **Ollama** running locally and serving at least one model:
  - Install: `brew install ollama` (macOS) — or see https://ollama.com/download
  - Start the server: `ollama serve` (defaults to `http://localhost:11434`)
  - Pull a model: `ollama pull qwen3.8:27b`

## Install dependencies

```bash
npm install
```

## Run in development mode

```bash
npm run dev
```

Vite starts a dev server and prints a local URL (default `http://localhost:5173`). Open it in a browser. During development the server supports hot module reload.

## App configuration

- In the UI settings section, set the **Ollama URL** to where your server runs. Default is `http://localhost:11434`.
- Confirm the model shows up in the dropdown — it is fetched live from `GET {ollamaUrl}/api/tags`.

### Troubleshooting

- **No models show up in the dropdown:**
  - Check the Ollama server is running (`curl http://localhost:11434/api/tags` should return JSON with a `models` array).
  - Check the URL entered in settings (including the port).
  - If a non-default browser origin is blocked, set `OLLAMA_ORIGINS` on the Ollama server before starting it, e.g.:
    `OLLAMA_ORIGINS="*" ollama serve`
- **Model switch hangs on the spinner:** the model is being loaded into memory by Ollama — larger models take longer the first time. Ollama keeps recently used models resident, so subsequent switches are usually fast.

## Build for production

```bash
npm run build
```

Outputs a static bundle to `dist/`.

## Preview the production build locally

```bash
npm run preview
```

Serves the built `dist/` output locally so you can sanity-check the production build.

## Scripts

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the Vite dev server (HMR)       |
| `npm run build`     | Build the production bundle to `dist/`|
| `npm run preview`   | Serve the production build locally    |

### Note: project path contains a colon

The project directory name (`qwen3.8:27bTest`) contains a colon, which breaks two things if you hit them:

- `npm run` scripts that call `vite` as a bare command fail with `vite: command not found` — that's why the scripts in `package.json` invoke Vite via `node ./node_modules/vite/bin/vite.js` instead. If you ever run Vite directly, use that form too (or `./node_modules/.bin/vite`).
- Vite's fs allow-list rejects requests with `403 Restricted` — this is already worked around in `vite.config.js` via `server.fs.strict: false`. If you copy that config elsewhere, keep this workaround if the path still contains a colon.
