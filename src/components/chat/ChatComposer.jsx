import { ArrowUp, Sparkles, X } from 'lucide-react';
export default function ChatComposer({
  input,
  setInput,
  isSending,
  error,
  onDismissError,
  onSubmit,
  onKeyDown,
  inputRef,
}) {
  return (
    <>
      {error && (
        <div className="jk-chat__error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={onDismissError} aria-label="Dismiss error">
            <X size={13} />
          </button>
        </div>
      )}
      <footer className="jk-chat__footer">
        <form className="jk-chat__composer" onSubmit={onSubmit}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask anything about Kishore..."
            aria-label="Message JAYKISH AI"
            rows={1}
            disabled={isSending}
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            aria-label="Send message"
          >
            <ArrowUp size={18} />
          </button>
        </form>
        <p className="jk-chat__footnote">
          <Sparkles size={10} />
          Portfolio assistant preview · AI coming soon
        </p>
      </footer>
    </>
  );
}
