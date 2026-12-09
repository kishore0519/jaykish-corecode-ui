import { useEffect, useRef, useState } from 'react';
import { aiAssistantService } from '../../services/aiAssistantService.js';

function createSessionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `portfolio-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useChatAssistant() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [sessionId, setSessionId] = useState(createSessionId);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages, isSending]);

  async function sendMessage(value = input) {
    const message = value.trim();
    if (!message || isSending) return;

    setInput('');
    setError('');
    setMessages((current) => [...current, { role: 'user', content: message }]);
    setIsSending(true);

    try {
      const response = await aiAssistantService.sendMessage({ message, sessionId });
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: response.reply },
      ]);
    } catch {
      setError('The assistant is temporarily unavailable. Please explore the portfolio sections.');
    } finally {
      setIsSending(false);
    }
  }

  function startNewConversation() {
    if (isSending) return;
    setMessages([]);
    setInput('');
    setError('');
    setSessionId(createSessionId());
  }

  return {
    input,
    setInput,
    messages,
    sessionId,
    isSending,
    error,
    setError,
    messagesEndRef,
    sendMessage,
    startNewConversation,
  };
}
