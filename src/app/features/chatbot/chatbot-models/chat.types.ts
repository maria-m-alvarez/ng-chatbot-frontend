// src/app/features/chatbot/chatbot-models/chat.types.ts

// 0 = RAG, 1 = ONLINE
export type ChatMode = 0 | 1;

export const CHAT_MODES = {
  RAG: 0 as ChatMode,
  ONLINE: 1 as ChatMode,
} as const;
