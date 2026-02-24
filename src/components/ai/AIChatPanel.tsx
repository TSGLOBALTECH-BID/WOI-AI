'use client';

import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m your AI design assistant. Ask me anything about interior design, furniture placement, color schemes, or room layout suggestions!',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    // Simulate AI response (in production, this would call an API)
    setTimeout(() => {
      const response = getAIResponse(input.trim());
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  return (
    <div className="flex flex-col h-[400px]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 p-2">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-3 rounded-lg ${
              message.role === 'user'
                ? 'bg-blue-500 text-white ml-8'
                : 'bg-gray-100 text-gray-800 mr-8'
            }`}
          >
            <p className="text-sm">{message.content}</p>
            <p className={`text-xs mt-1 ${
              message.role === 'user' ? 'text-blue-200' : 'text-gray-400'
            }`}>
              {message.timestamp.toLocaleTimeString()}
            </p>
          </div>
        ))}
        {isLoading && (
          <div className="bg-gray-100 text-gray-600 p-3 rounded-lg mr-8">
            <p className="text-sm">Thinking...</p>
          </div>
        )}
      </div>
      
      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a design question..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>
    </div>
  );
}

// Simple AI response generator (placeholder for real AI)
function getAIResponse(question: string): string {
  const q = question.toLowerCase();
  
  if (q.includes('color') || q.includes('paint')) {
    return 'For a modern look, consider neutral colors like beige, gray, or white. If you want more personality, accent walls with bold colors like navy blue or emerald green work great!';
  }
  
  if (q.includes('furniture') || q.includes('place')) {
    return 'When arranging furniture, start with the focal point (usually a TV or fireplace). Leave clear walking paths of at least 3 feet. Group seating areas for conversation.';
  }
  
  if (q.includes('small') || q.includes('tiny')) {
    return 'For small spaces, use multi-functional furniture, choose light colors, add mirrors to create the illusion of space, and maximize vertical storage.';
  }
  
  if (q.includes('lighting')) {
    return 'Layer your lighting with ambient (ceiling), task (desk lamps), and accent (floor lamps) lights. Natural light is best - use sheer curtains to maintain privacy while letting light in.';
  }
  
  return 'That\'s a great design question! I can help you with furniture placement, color schemes, lighting recommendations, and general interior design advice. What specific aspect would you like to explore?';
}
