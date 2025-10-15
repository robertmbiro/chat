// types/chat.ts

export interface ApiResponse {
  answer: string;
  sources: string[]; // API still returns this, but the UI won't use it
}

export interface ChatEntry {
  id: number;
  role: 'user' | 'ai';
  content: string;
  // sources?: string[]; <-- REMOVED from ChatEntry
  isLoading?: boolean; 
}