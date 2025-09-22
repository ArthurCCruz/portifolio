'use client';

import { useState, useRef, useEffect } from 'react';
import { useThemeColors } from '@/hooks/useThemeColors';
import { ChatHeader, ChatMessage, TypingIndicator, ChatInput } from './chatbot';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatResponse {
  answer: string;
  success: boolean;
  messageId: string;
  error?: string;
}

export default function Chatbot() {
  const { colors } = useThemeColors();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    // Initialize welcome message only on client side
    if (!isInitialized) {
      setMessages([
        {
          id: 'welcome-1',
          text: "Hi! I'm Arthur's AI assistant. Ask me anything about his experience, skills, or projects!",
          isUser: false,
          timestamp: new Date()
        }
      ]);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const messageId = `user-${messages.length + 1}`;
    const userMessage: Message = {
      id: messageId,
      text: inputValue.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: inputValue.trim() }),
      });

      const data: ChatResponse = await response.json();

      const botMessage: Message = {
        id: data.messageId || `bot-${messages.length + 1}`,
        text: data.success ? data.answer : (data.error || 'Sorry, I encountered an error. Please try again.'),
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: `error-${messages.length + 1}`,
        text: "Sorry, I'm having trouble connecting. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const chatWindowStyle = {
    backgroundColor: colors.background.card,
    borderColor: colors.border.primary
  };

  return (
    <div 
      className="flex flex-col h-96 rounded-lg border shadow-lg"
      style={chatWindowStyle}
    >
      <ChatHeader />

      {/* Messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {isLoading && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={sendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}
