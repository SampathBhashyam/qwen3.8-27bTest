import { useState } from 'react';
import { useOllamaModels } from './useOllamaModels.js';
import { useChat } from './useChat.js';
import { verifyModel } from './verifyModel.js';
import { ChatCard } from './ChatCard.jsx';

const DEFAULT_OLLAMA_URL = 'http://localhost:11434';

export default function App() {
  const [ollamaUrl, setOllamaUrl] = useState(DEFAULT_OLLAMA_URL);
  const [selectedModel, setSelectedModel] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [switchError, setSwitchError] = useState(null);
  const { models, loading, error } = useOllamaModels(ollamaUrl);

  // Keep the selection valid even if the model list changes underneath it.
  const effectiveModel = models.includes(selectedModel)
    ? selectedModel
    : models[0] ?? '';

  const { messages, busy, error: chatError, send, clear } = useChat(ollamaUrl, effectiveModel);

  const handleModelChange = async (event) => {
    const nextModel = event.target.value;
    if (verifying || nextModel === effectiveModel) return;

    setSelectedModel(nextModel);
    setSwitchError(null);
    setVerifying(true);

    try {
      await verifyModel(ollamaUrl, nextModel);
      setSwitchError(null);
    } catch (err) {
      setSwitchError(err.message);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto max-w-3xl px-6 py-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">qwen3.8:27b test</h1>
          <p className="text-sm opacity-60">Chat with a local LLM served by Ollama.</p>
        </header>

        <section className="card bg-base-100 shadow-sm mb-4">
          <div className="card-body gap-3 p-4">
            <h2 className="card-title text-base">Settings</h2>
            <div className="flex flex-wrap gap-4 items-end">
              <label className="form-control">
                <span className="label-text mb-1">Ollama URL</span>
                <input
                  type="url"
                  className="input input-bordered w-72"
                  value={ollamaUrl}
                  onChange={(e) => setOllamaUrl(e.target.value)}
                  placeholder={DEFAULT_OLLAMA_URL}
                />
              </label>

              <label className="form-control">
                <span className="label-text mb-1">Model</span>
                <select
                  className="select select-bordered"
                  disabled={models.length === 0 || verifying || busy}
                  value={effectiveModel}
                  onChange={handleModelChange}
                >
                  {models.length > 0 ? (
                    models.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))
                  ) : (
                    <option value="">No models available</option>
                  )}
                </select>
              </label>
            </div>

            {loading && <p className="text-sm opacity-60">Fetching models…</p>}
            {error && <p className="text-sm text-error">{error}</p>}
            {switchError && <p className="text-sm text-error">{switchError}</p>}
            {!loading && !error && !switchError && models.length === 0 && (
              <p className="text-sm opacity-60">No models found on this server.</p>
            )}
          </div>
        </section>

        <ChatCard
          messages={messages}
          busy={busy}
          error={chatError}
          verifying={verifying}
          verifyingModel={selectedModel}
          modelName={effectiveModel}
          canSend={Boolean(effectiveModel)}
          onSend={send}
          onClear={clear}
        />
      </div>
    </div>
  );
}
