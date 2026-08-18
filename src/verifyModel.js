const stripUrl = (url) => url.trim().replace(/\/+$/, '');

const VERIFY_PROMPT = 'Are you up and running?';

/**
 * Verifies that `model` is actually up and running on the Ollama server at
 * `baseUrl`, by sending a simple prompt and waiting for a successful
 * response *from the model*. Transport errors, HTTP errors, and empty
 * responses all count as not-ready and throw.
 *
 * Throws after `timeoutMs` if the model has not responded.
 */
export async function verifyModel(baseUrl, model, timeoutMs = 180000) {
  const url = stripUrl(baseUrl);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${url}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: VERIFY_PROMPT }],
        stream: false,
      }),
      signal: controller.signal,
    });

    if (!res.ok) throw new Error(`Ollama responded with HTTP ${res.status}`);

    const data = await res.json();
    const content = data.message?.content?.trim();
    if (!content) throw new Error('Ollama returned no response from the model');
    return content;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(
        `Timed out waiting for model "${model}" to respond (${timeoutMs / 1000}s)`,
      );
    }
    if (err instanceof TypeError) {
      throw new Error(`Can't reach Ollama at ${url}`);
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
