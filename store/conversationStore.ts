import { create } from 'zustand';

export interface Turn {
  who: 'me' | 'them';
  text: string;
  ts: number;
}

interface ConversationState {
  isRecording: boolean;
  transcript: Turn[];
  suggestions: string[];
  startedAt: number | null;

  startRecording: () => void;
  stopRecording: () => void;
  addTurn: (turn: Turn) => void;
  setSuggestions: (s: string[]) => void;
  reset: () => void;
}

export const useConversation = create<ConversationState>((set) => ({
  isRecording: false,
  transcript: [],
  suggestions: [],
  startedAt: null,

  startRecording: () => set({ isRecording: true, startedAt: Date.now(), transcript: [], suggestions: [] }),
  stopRecording: () => set({ isRecording: false }),
  addTurn: (turn) => set(s => ({ transcript: [...s.transcript, turn] })),
  setSuggestions: (suggestions) => set({ suggestions }),
  reset: () => set({ isRecording: false, transcript: [], suggestions: [], startedAt: null }),
}));
