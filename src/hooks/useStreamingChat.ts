import { useState, useCallback } from 'react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface UseStreamingChatReturn {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (question: string) => Promise<void>;
  addMessage: (message: Message) => void;
  updateMessage: (id: string, text: string) => void;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

export function useStreamingChat(): UseStreamingChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = useCallback((message: Message) => {
    setMessages(prev => [...prev, message]);
  }, []);

  const updateMessage = useCallback((id: string, text: string) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === id ? { ...msg, text } : msg
      )
    );
  }, []);

  const sendMessage = useCallback(async (question: string) => {
    if (!question.trim() || isLoading) return;

    const messageId = `user-${messages.length + 1}`;
    const userMessage: Message = {
      id: messageId,
      text: question.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Create bot message placeholder only when we start receiving data
      const botMessageId = `bot-${messages.length + 1}`;
      let botMessageCreated = false;
      let streamedText = '';
      
      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body reader available');
      }

      const decoder = new TextDecoder();
      
      try {
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) {
            // Stream completed successfully
            break;
          }
          
          const chunkStr = decoder.decode(value, { stream: true });
          
          // Parse SSE format: "event: chunk\ndata: {...}\n\n"
          const lines = chunkStr.split('\n');
          let currentEvent = '';
          let currentData = '';
          
          for (const line of lines) {
            if (line.startsWith('event: ')) {
              currentEvent = line.substring(7);
            } else if (line.startsWith('data: ')) {
              currentData = line.substring(6);
            } else if (line === '' && currentEvent && currentData) {
              // End of SSE message, process it
              try {
                const parsedData = JSON.parse(currentData);
                
                if (currentEvent === 'chunk' && parsedData.chunk) {
                  // Create bot message on first chunk if not created yet
                  if (!botMessageCreated) {
                    const botMessage: Message = {
                      id: botMessageId,
                      text: '',
                      isUser: false,
                      timestamp: new Date()
                    };
                    setMessages(prev => [...prev, botMessage]);
                    botMessageCreated = true;
                  }
                  
                  // Accumulate text chunks
                  streamedText += parsedData.chunk;
                  
                  // Update the bot message with accumulated text
                  updateMessage(botMessageId, streamedText);
                } else if (currentEvent === 'complete') {
                  // Stream completed
                  break;
                } else if (currentEvent === 'error') {
                  // Create bot message for error if not created yet
                  if (!botMessageCreated) {
                    const botMessage: Message = {
                      id: botMessageId,
                      text: '',
                      isUser: false,
                      timestamp: new Date()
                    };
                    setMessages(prev => [...prev, botMessage]);
                    botMessageCreated = true;
                  }
                  
                  // Handle error
                  updateMessage(botMessageId, `Error: ${parsedData.error || 'Unknown error'}`);
                  break;
                }
                // Note: We ignore heartbeat, message-id, and other events
              } catch {
                // Skip malformed JSON objects
              }
              
              // Reset for next message
              currentEvent = '';
              currentData = '';
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch {
      // Create bot message for network error if not created yet
      const botMessageId = `bot-${messages.length + 1}`;
      const botMessage: Message = {
        id: botMessageId,
        text: "Sorry, I'm having trouble connecting. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages.length, isLoading, updateMessage]);

  return {
    messages,
    isLoading,
    sendMessage,
    addMessage,
    updateMessage,
    setMessages
  };
}
