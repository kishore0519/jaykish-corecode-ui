import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { useChatAssistant } from './useChatAssistant.js';
import ChatHeader from './ChatHeader.jsx';
import ChatWelcome from './ChatWelcome.jsx';
import ChatMessages from './ChatMessages.jsx';
import ChatComposer from './ChatComposer.jsx';
import ChatLauncher from './ChatLauncher.jsx';
import './ChatWidget.css';

export default function ChatWidget() {
  const { theme } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const chat = useChatAssistant();
  useEffect(() => {
    if (!isOpen) return undefined;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);
  async function copyMessage(content, index) {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessage(index);
      window.setTimeout(() => setCopiedMessage(null), 1400);
    } catch {
      chat.setError('Could not copy this response in your browser.');
    }
  }
  function closeChat() {
    setIsOpen(false);
    launcherRef.current?.focus();
  }
  function handleSubmit(event) {
    event.preventDefault();
    chat.sendMessage();
  }
  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      chat.sendMessage();
    }
  }
  return (
    <div className="jk-chat" data-theme={theme}>
      {isOpen && (
        <section
          id="jk-chat-panel"
          className="jk-chat__panel"
          role="dialog"
          aria-labelledby="jk-chat-title"
          aria-modal="false"
        >
          <ChatHeader
            isSending={chat.isSending}
            onNewConversation={chat.startNewConversation}
            onClose={closeChat}
          />
          <div className="jk-chat__body">
            {chat.messages.length === 0 ? (
              <ChatWelcome isSending={chat.isSending} onSelect={chat.sendMessage} />
            ) : (
              <ChatMessages
                messages={chat.messages}
                isSending={chat.isSending}
                messagesEndRef={chat.messagesEndRef}
                copiedMessage={copiedMessage}
                onCopy={copyMessage}
                sessionId={chat.sessionId}
              />
            )}
          </div>
          <ChatComposer
            input={chat.input}
            setInput={chat.setInput}
            isSending={chat.isSending}
            error={chat.error}
            onDismissError={() => chat.setError('')}
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
            inputRef={inputRef}
          />
        </section>
      )}
      <ChatLauncher
        ref={launcherRef}
        isOpen={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      />
    </div>
  );
}
