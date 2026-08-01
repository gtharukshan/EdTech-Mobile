import { create } from 'zustand';
import { AIProblemSolution, SubjectId } from '../types';
import { api } from '../services/api';

export interface ChatMessageItem {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  solution?: AIProblemSolution;
  timestamp: string;
}

interface AIState {
  messages: ChatMessageItem[];
  isThinking: boolean;
  savedSolutions: AIProblemSolution[];
  sendMessage: (text: string, subjectId?: SubjectId) => Promise<void>;
  clearHistory: () => void;
  bookmarkSolution: (sol: AIProblemSolution) => void;
}

export const useAIStore = create<AIState>((set, get) => ({
  messages: [
    {
      id: 'm-0',
      sender: 'ai',
      text: 'Ayubowan! I am your SciEnce AI Learning Assistant. Ask me any A/L Combined Maths, Physics, Chemistry, or Biology problem!',
      timestamp: 'Just now',
    },
  ],
  isThinking: false,
  savedSolutions: [],

  sendMessage: async (text: string, subjectId: SubjectId = 'combined-maths') => {
    const userMsg: ChatMessageItem = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set((state) => ({
      messages: [...state.messages, userMsg],
      isThinking: true,
    }));

    try {
      const sol = await api.solveAIQuestion(text, subjectId);
      const aiMsg: ChatMessageItem = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `Here is the step-by-step solution for your A/L question:`,
        solution: sol,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      set((state) => ({
        messages: [...state.messages, aiMsg],
        isThinking: false,
      }));
    } catch (err) {
      set({ isThinking: false });
    }
  },

  clearHistory: () => {
    set({
      messages: [
        {
          id: 'm-0',
          sender: 'ai',
          text: 'Chat history cleared. How can I assist you with your studies today?',
          timestamp: 'Just now',
        },
      ],
    });
  },

  bookmarkSolution: (sol: AIProblemSolution) => {
    set((state) => ({
      savedSolutions: [...state.savedSolutions.filter((s) => s.id !== sol.id), sol],
    }));
  },
}));
