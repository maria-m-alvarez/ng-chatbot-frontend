// chatbot-api-request-models.ts
// Data structure models sent to FastAPI endpoints
import type { ChatMode } from './chat.types';

export interface ChatOptionsRequest {
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface ChatSessionRequest {
  session_id: number | string;
  get_messages?: boolean;
  mark_as_latest?: boolean;
  state?: string[];
}

export interface ChatMessageRequest {
  role: string; // 'user' | 'assistant' | 'system'
  content: string;
  message_id: number;
}

export interface ChatRequest {
  session_id?: number;
  provider: string;
  provider_model: string;
  messages: ChatMessageRequest[];
  options?: ChatOptionsRequest | null;
  mode?: ChatMode; // 'rag' | 'online'
}

export interface PromptResultFeedbackRequest {
  prompt_result_id: number;
  rating: number; // 1-5 stars
  comments?: string | null;
}
