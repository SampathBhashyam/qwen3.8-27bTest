import { useEffect, useRef, useState } from 'react';

export function ChatCard({ messages, busy, error, verifying, verifyingModel, modelName, canSend, onSend, onClear }) {
  const canClear = messages.length > 0 && !busy && !verifying;
  const [draft, setDraft] = useState('');
  const threadRef = useRef(null);

  // Keep the thread pinned to the bottom as messages stream in.
  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  const canSubmit = canSend && !busy && !verifying && draft.trim().length > 0;

  const submit = () => {
    const text = draft.trim();
    if (!canSubmit) return;
    setDraft('');
    onSend(text);
  };

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body p-0">
        <div className="flex items-center justify-between border-b border-base-300 px-4 py-2">
          <h2 className="text-sm font-semibold opacity-70">Chat</h2>
          <button
            className="btn btn-ghost btn-sm"
            onClick={onClear}
            disabled={!canClear}
            title="Clear the chat and start fresh (model and settings are kept)"
          >
            Clear chat
          </button>
        </div>
        {!canSend && (
          <div className="mx-4 mt-3">
            <div className="alert alert-warning text-sm">
              Select a model in settings to start chatting.
            </div>
          </div>
        )}
        <div ref={threadRef} className="h-[42rem] overflow-y-auto p-4">
          {verifying ? (
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <span className="loading loading-spinner w-10" />
              <p className="text-sm opacity-70">Loading {verifyingModel ?? 'model'}…</p>
              <p className="max-w-xs text-center text-sm opacity-50">
                Verifying the model is up and running before you can chat.
              </p>
            </div>
          ) : messages.length === 0 ? (
            <p className="text-center opacity-60 py-12">
              No messages yet — say hi to <span className="font-mono">{modelName || 'the model'}</span>.
            </p>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`chat ${message.role === 'user' ? 'chat-end' : 'chat-start'}`}
                >
                  <div className="chat-header text-xs opacity-60">
                    {message.role === 'user' ? 'You' : message.model || modelName}
                  </div>
                  <div className="chat-bubble whitespace-pre-wrap break-words">
                    {message.content || (busy ? '…' : '')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && <p className="px-4 pb-2 text-sm text-error">{error}</p>}

        <div className="flex items-end gap-3 border-t border-base-300 p-4">
          <textarea
            className="textarea textarea-bordered w-full"
            rows={2}
            placeholder="Type a message… (Enter to send, Shift+Enter for a new line)"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            disabled={busy || verifying}
          />
          <button
            className="btn btn-primary"
            onClick={submit}
            disabled={!canSubmit}
          >
            {busy || verifying ? (
              <span className="loading loading-spinner h-4 w-4" />
            ) : (
              'Send'
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
