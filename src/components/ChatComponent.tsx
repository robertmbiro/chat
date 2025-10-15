// components/ChatComponent.tsx

'use client'; 

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardFooter } from '@/components/ui/card';
import { Loader2, Send } from 'lucide-react';
import { ChatMessage } from '@/components/ChatMessage'; 
import { ChatEntry, ApiResponse } from '@/types/chat'; 
import { ACCOMMODATION_ID, API_BASE_URL } from '@/components/AccommodationId';

export default function ChatComponent() {
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic remains the same
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userQuestion = input.trim();
    if (!userQuestion || isLoading) return;

    // 1. Create user message
    const newUserMessage: ChatEntry = { 
        id: Date.now(), 
        role: 'user', 
        content: userQuestion 
    };

    // 2. Create and append a placeholder AI message for loading state
    const loadingMessageId = Date.now() + 1;
    const loadingMessage: ChatEntry = {
        id: loadingMessageId, 
        role: 'ai', 
        content: 'Thinking...', 
        isLoading: true 
    };
    
    setChatHistory([...chatHistory, newUserMessage, loadingMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const url = `${API_BASE_URL}/${ACCOMMODATION_ID}`;
      
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userQuestion }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: ApiResponse = await res.json();

      // 3. Update the placeholder message with the actual response (IGNORING sources)
      setChatHistory((prevHistory) => 
        prevHistory.map((msg) =>
          msg.id === loadingMessageId
            ? {
                ...msg,
                content: data.answer,
                // sources: data.sources, <-- REMOVED
                isLoading: false,
              }
            : msg
        )
      );
    } catch (err) {
      console.error('API Call Error:', err);
      
      // 3. Update the placeholder message with an error
      setChatHistory((prevHistory) => 
        prevHistory.map((msg) =>
          msg.id === loadingMessageId
            ? {
                ...msg,
                content: 'Error: Failed to fetch response. Check console.',
                // sources: [], <-- REMOVED
                isLoading: false,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container max-w-3xl mx-auto p-4 flex flex-col h-[85vh] ">
      <Card className="flex-1 flex flex-col overflow-hidden shadow-xl">
        {/* Chat History Area */}
        <div 
          ref={scrollRef}
          className="p-6 space-y-4 overflow-y-auto flex-1 bg-gray-50 dark:bg-zinc-900"
        >
          {chatHistory.length === 0 && (
            <div className="text-center text-gray-400 pt-10">
              Start a conversation by typing your first question!
              <p className='text-xs mt-2'>Example: &quot;What can you tell me about the booking?&quot;</p>
            </div>
          )}
          {chatHistory.map((message) => (
            <div key={message.id}>
              {message.isLoading ? (
                // Display the simple loading message
                <div className="flex items-center space-x-2 justify-start text-sm text-gray-500 dark:text-gray-400">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span>{message.content}</span>
                </div>
              ) : (
                // Display the ChatMessage component
                <ChatMessage
                  role={message.role}
                  content={message.content}
                  // sources={message.sources} <-- REMOVED prop passing
                />
              )}
            </div>
          ))}
        </div>

        {/* Input Form */}
        <CardFooter className="p-4 border-t bg-white dark:bg-card">
          <form onSubmit={handleSubmit} className="flex w-full space-x-2">
            <Textarea
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              rows={1}
              disabled={isLoading}
              className="min-h-[40px] resize-none pt-2"
            />
            <Button 
              type="submit" 
              disabled={!input.trim() || isLoading} 
              size="icon"
              className='self-end h-10 w-10'
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}