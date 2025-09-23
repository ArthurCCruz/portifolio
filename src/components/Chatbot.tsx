'use client';

import { useState, useRef, useEffect } from 'react';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useStreamingChat } from '@/hooks/useStreamingChat';
import { ChatHeader, ChatMessage, TypingIndicator, ChatInput } from './chatbot';


export default function Chatbot() {
  const { colors } = useThemeColors();
  const { messages, isLoading, sendMessage, addMessage } = useStreamingChat();
  const [isInitialized, setIsInitialized] = useState(false);
  const [inputValue, setInputValue] = useState('');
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
      addMessage({
        id: 'welcome-1',
        text: "Hi! I'm Arthur's AI assistant. Ask me anything about his experience, skills, or projects!",
        isUser: false,
        timestamp: new Date()
      });
      setIsInitialized(true);
    }
  }, [isInitialized, addMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const question = inputValue.trim();
    setInputValue('');
    await sendMessage(question);
  };

  const chatWindowStyle = {
    backgroundColor: colors.background.card,
    borderColor: colors.border.primary
  };

  return (
    <div 
      className="flex flex-col h-[32rem] rounded-lg border shadow-lg w-full overflow-x-hidden"
      style={chatWindowStyle}
    >
      <ChatHeader />

      {/* Messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {isLoading && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}
