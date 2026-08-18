import { useCallback, useState } from 'react';

const stripUrl = (url) => url.trim().replace(/\/+$/, '');

/**
 * In-memory chat conversation with an Ollama model.
 * Sends messages via POST {url}/api/chat with streaming enabled,
 * appending the assistant's reply token-by-token into state.
 */
export function useChat(baseUrl, model) {
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const send = useCallback(
    async (content) => {
      const url = stripUrl(baseUrl);
      if (!url || !model || busy) return;

      const userMessage = { role: 'user', content };
      setBusy(true);
      setError(null);
      setMessages((prev) => [...prev, userMessage, { role: 'assistant', content: '', model }]);

      const history = [...messages, userMessage];

      try {
        const res = await fetch(`${url}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, messages: history, stream: true }),
        });
        if (!res.ok) throw new Error(`Ollama responded with HTTP ${res.status}`);

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let draft = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            if (!line.trim()) continue;
            try {
              const json = JSON.parse(line);
              if (json.message?.content) draft += json.message.content;
            } catch {
              // Skip lines that didn't parse (partial/keep-alive data).
            }
          }

          if (draft) {
            const snapshot = draft;
            setMessages((prev) => {
              const next = [...prev];
              next[next.length - 1] = { ...next[next.length - 1], content: snapshot };
              return next;
            });
          }
        }
      } catch (err) {
        // Drop the empty assistant placeholder so the failed turn is clean.
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last && last.role === 'assistant' && !last.content) next.pop();
          return next;
        });
        setError(
          err instanceof TypeError
            ? `Can't reach Ollama at ${url}`
            : err.message,
        );
      } finally {
        setBusy(false);
      }
    },
    [baseUrl, model, messages, busy],
  );

  // Resets the in-memory conversation. Blocked while a reply is streaming
  // so the in-flight fetch doesn't keep writing into a cleared thread.
  const clear = useCallback(() => {
    if (busy) return;
    setMessages([]);
    setError(null);
  }, [busy]);

  return { messages, busy, error, send, clear };
}
