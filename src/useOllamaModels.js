import { useEffect, useState } from 'react';

/**
 * Fetches the list of models from an Ollama server at `baseUrl`.
 * Debounces slightly and aborts stale requests so typing a URL
 * doesn't fire off a storm of requests.
 */
export function useOllamaModels(baseUrl) {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const trimmed = baseUrl.trim().replace(/\/+$/, '');
    if (!trimmed) {
      setModels([]);
      setLoading(false);
      setError('Enter an Ollama URL in settings.');
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${trimmed}/api/tags`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Ollama responded with HTTP ${res.status}`);
        const data = await res.json();
        setModels((data.models ?? []).map((m) => m.name));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setModels([]);
          setError(
            err instanceof TypeError
              ? `Can't reach Ollama at ${trimmed}`
              : err.message,
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [baseUrl]);

  return { models, loading, error };
}
