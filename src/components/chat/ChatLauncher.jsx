import { forwardRef } from 'react';
import { X } from 'lucide-react';
import AiBrandMark from './AiBrandMark.jsx';

const ChatLauncher = forwardRef(function ChatLauncher({ isOpen, onClick }, ref) {
  return (
    <button
      ref={ref}
      className={`jk-chat__launcher ${isOpen ? 'is-active' : ''}`}
      aria-expanded={isOpen}
      aria-controls={isOpen ? 'jk-chat-panel' : undefined}
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Close JAYKISH AI' : 'Open JAYKISH AI'}
      title="Ask JAYKISH AI"
    >
      {isOpen ? <X size={18} /> : <AiBrandMark size="launcher" />}
      {!isOpen && <span>Ask AI</span>}
    </button>
  );
});

export default ChatLauncher;
