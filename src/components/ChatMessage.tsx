// components/ChatMessage.tsx

import { Card } from '@/components/ui/card';
import { Bot, User } from 'lucide-react';
// import { Separator } from '@/components/ui/separator'; // Separator is no longer needed

interface ChatMessageProps {
  role: 'user' | 'ai';
  content: string;
  // sources?: string[]; <-- REMOVED
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content }) => {
  const isUser = role === 'user';
  
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <Card 
        // Use Tailwind classes for styling based on role
        className={`max-w-xl p-4 transition-colors text-sm shadow-md ${
          isUser 
            ? 'bg-primary text-primary-foreground border-primary-foreground/30 rounded-br-none' 
            : 'bg-secondary text-secondary-foreground border-secondary rounded-tl-none'
        }`}
      >
        <div className="flex items-center space-x-2 mb-1">
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          <span className="font-semibold text-base">{isUser ? 'Jan H.' : 'Guestboarding AI Assistent'}</span>
        </div>
        
        <p className="whitespace-pre-wrap leading-relaxed">{content}</p>

        {/* The section for displaying sources is completely REMOVED */}
      </Card>
    </div>
  );
};