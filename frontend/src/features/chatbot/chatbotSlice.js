// filepath: src/features/chatbot/chatbotSlice.js
import { createSlice } from '@reduxjs/toolkit';

const chatbotSlice = createSlice({
  name: 'chatbot',
  initialState: {
    messages: [],
    isOpen: false,
    loading: false,
  },
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { toggleChat, addMessage, clearMessages, setLoading } = chatbotSlice.actions;
export default chatbotSlice.reducer;