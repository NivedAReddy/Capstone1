'use client';

import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MessageSquare, Send, X, Minus } from 'lucide-react';

export interface ChatBoxProps extends React.HTMLAttributes<HTMLDivElement> {}

const ChatBox = React.forwardRef<HTMLDivElement, ChatBoxProps>(
  ({ className, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<{ text: string; sender: 'user' | 'ai' }[]>([]);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    // Auto-scroll on message update
    useEffect(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, [messages]);

    const handleSendMessage = async () => {
      if (!message.trim()) return;

      const userMsg = { text: message, sender: 'user' as const };
      setMessages((prev) => [...prev, userMsg]);
      setMessage('');

      const aiMsgIndex = messages.length + 1;
      setMessages((prev) => [...prev, { text: '', sender: 'ai' }]);

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/deepseek/stream`, {
		  method: 'POST',
		  headers: { 'Content-Type': 'application/json' },
		  body: JSON.stringify({ message }),
		});

        const reader = res.body?.getReader();
        const decoder = new TextDecoder('utf-8');

        while (true) {
          const { done, value } = await reader!.read();
          if (done) break;

          const chunk = decoder.decode(value);
          setMessages((prev) =>
            prev.map((msg, i) =>
              i === aiMsgIndex ? { ...msg, text: msg.text + chunk } : msg
            )
          );
        }
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          { text: 'Failed to stream response.', sender: 'ai' },
        ]);
      }
    };

    return (
      <div
        ref={ref}
        className="fixed z-50 bottom-0 sm:bottom-4 right-0 sm:right-4 w-full sm:w-auto"
        {...props}
      >
        {/* Minimized Launcher */}
        {isMinimized && (
          <div
            className="bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-600 shadow-lg"
            onClick={() => setIsMinimized(false)}
          >
            <MessageSquare className="h-6 w-6" />
          </div>
        )}

        {/* Full Chat Interface */}
        {isOpen && !isMinimized && (
          <div className="bg-white border shadow-xl flex flex-col w-full h-[70vh] sm:max-w-md sm:h-[60vh] rounded-t-lg sm:rounded-lg">
            {/* Header */}
            <div className="bg-blue-500 text-white p-4 flex justify-between items-center rounded-t-lg sm:rounded-t-lg">
              <h3 className="font-semibold">Chat Assistant</h3>
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-blue-600"
                  onClick={() => setIsMinimized(true)}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-blue-600"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] p-3 rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-black'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 sm:p-4 border-t flex space-x-2 bg-white">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Type a message..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Launcher */}
        {!isOpen && !isMinimized && (
          <div
            className="bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-600 shadow-lg"
            onClick={() => setIsOpen(true)}
          >
            <MessageSquare className="h-6 w-6" />
          </div>
        )}
      </div>
    );
  }
);

ChatBox.displayName = 'ChatBox';
export { ChatBox };
