import React, { useEffect, useRef, useState } from 'react';
import { STARTER_PROMPTS, sendChatMessage } from '../services/geminiChat';

export default function ChatWidget({
  isOpen,
  onToggle,
  messages,
  onAddMessage,
  onClearChat,
  activeViewLabel,
}) {
  const [inputValue, setInputValue] = useState('');
  const [isWaiting, setIsWaiting] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const hasUserMessages = messages.some((msg) => msg.role === 'user');

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isWaiting]);

  useEffect(() => {
    if (!isOpen) return undefined;
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onToggle(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  useEffect(() => {
    const el = inputRef.current;
    if (!isOpen || !el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 56), 112)}px`;
  }, [inputValue, isOpen]);

  const submitPrompt = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isWaiting) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    onAddMessage(userMsg);
    setInputValue('');
    setIsWaiting(true);

    try {
      const replyText = await sendChatMessage({
        userMessage: trimmed,
        history: [...messages, userMsg],
        activeViewLabel,
      });

      onAddMessage({
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: replyText,
      });
    } finally {
      setIsWaiting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitPrompt(inputValue);
  };

  const handleTextareaKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitPrompt(inputValue);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        className="chat-fab"
        onClick={() => onToggle(true)}
        aria-label="Open Curiosity Corner chat helper"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="chat-fab-icon"
        >
          <path
            d="M21 11.5C21 16.1944 16.9706 20 12 20C10.5067 20 9.09792 19.6556 7.8569 19.0462L3.5 20L4.72588 16.2127C3.63587 14.8732 3 13.2528 3 11.5C3 6.80558 7.02944 3 12 3C16.9706 3 21 6.80558 21 11.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Curiosity Corner</span>
      </button>
    );
  }

  return (
    <section
      className="chat-window"
      role="dialog"
      aria-label="Curiosity Corner chat helper"
      aria-modal="false"
    >
      <header className="chat-header">
        <div>
          <h2 className="chat-header-title">Curiosity Corner</h2>
          <p className="chat-header-sub">AgentleSpace101 Buddy • Private to this session</p>
        </div>
        <div className="chat-header-actions">
          <button
            type="button"
            className="chat-clear-btn"
            onClick={onClearChat}
            aria-label="Clear chat messages"
          >
            Clear chat
          </button>
          <button
            type="button"
            className="chat-close-btn"
            onClick={() => onToggle(false)}
            aria-label="Close chat window"
          >
            ✕
          </button>
        </div>
      </header>

      <div className="chat-messages" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${
              msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-assistant'
            }`}
          >
            {msg.text}
          </div>
        ))}

        {!hasUserMessages && (
          <div className="chat-starters" aria-label="Suggested starter questions">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chat-starter-chip"
                onClick={() => submitPrompt(prompt)}
                disabled={isWaiting}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {isWaiting && (
          <div className="chat-bubble chat-bubble-assistant" aria-label="Helper is typing">
            <span className="typing-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <label htmlFor="chat-question-input" className="sr-only">
          Wonder aloud by dropping a question here
        </label>
        <textarea
          id="chat-question-input"
          ref={inputRef}
          rows={2}
          className="chat-input"
          placeholder="Wonder aloud by dropping a question here..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleTextareaKeyDown}
          disabled={isWaiting}
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={!inputValue.trim() || isWaiting}
        >
          Send
        </button>
      </form>
    </section>
  );
}
