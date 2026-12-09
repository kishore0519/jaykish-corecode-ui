import { Check, Copy, Sparkles } from 'lucide-react';
export default function ChatMessages({
  messages,
  isSending,
  messagesEndRef,
  copiedMessage,
  onCopy,
  sessionId,
}) {
  return (
    <div
      className="jk-chat__conversation"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
    >
      <div className="jk-chat__conversation-label">THIS CONVERSATION</div>
      {messages.map((message, index) => (
        <article
          className={`jk-chat__message jk-chat__message--${message.role}`}
          key={`${sessionId}-${index}`}
        >
          {message.role === 'assistant' && (
            <span className="jk-chat__message-mark">
              <Sparkles size={13} />
            </span>
          )}
          <div className="jk-chat__message-main">
            <p>{message.content}</p>
            {message.role === 'assistant' && (
              <button
                className="jk-chat__copy"
                type="button"
                onClick={() => onCopy(message.content, index)}
                aria-label="Copy AI response"
              >
                {copiedMessage === index ? <Check size={12} /> : <Copy size={12} />}
                {copiedMessage === index ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>
        </article>
      ))}
      {isSending && (
        <div className="jk-chat__message jk-chat__message--assistant">
          <span className="jk-chat__message-mark">
            <Sparkles size={13} />
          </span>
          <div className="jk-chat__typing" aria-label="AI is thinking">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
