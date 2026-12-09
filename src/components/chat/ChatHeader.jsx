import { Plus, X } from 'lucide-react';
import AiBrandMark from './AiBrandMark.jsx';

export default function ChatHeader({ isSending, onNewConversation, onClose }) {
  return (
    <header className="jk-chat__header">
      <div className="jk-chat__identity">
        <AiBrandMark />
        <span className="jk-chat__identity-copy">
          <strong id="jk-chat-title">JAYKISH AI</strong>
          <small>Portfolio assistant</small>
        </span>
      </div>
      <div className="jk-chat__header-actions">
        <button
          type="button"
          onClick={onNewConversation}
          disabled={isSending}
          aria-label="Start a new conversation"
          title="New conversation"
        >
          <Plus size={17} />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI assistant"
          title="Close"
        >
          <X size={18} />
        </button>
      </div>
    </header>
  );
}
