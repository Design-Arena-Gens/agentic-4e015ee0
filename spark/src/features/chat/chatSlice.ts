import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export interface ChatMessage {
  id: string;
  author: "user" | "bot";
  content: string;
  timestamp: number;
  sentiment: "positive" | "neutral" | "negative";
}

export interface ChatState {
  transcript: ChatMessage[];
  activeBotName: string;
  streamStatus: "offline" | "live" | "scheduled";
}

const SEED_TRANSCRIPT: ChatMessage[] = [
  {
    id: nanoid(),
    author: "bot",
    content:
      "Kicking off the vibe scan — tell me the highlight of your week and I will remix it into a stream plan.",
    timestamp: Date.now() - 1000 * 60 * 3,
    sentiment: "positive",
  },
  {
    id: nanoid(),
    author: "user",
    content: "Booked a spontaneous train to the coast.",
    timestamp: Date.now() - 1000 * 60 * 2,
    sentiment: "positive",
  },
  {
    id: nanoid(),
    author: "bot",
    content:
      "Injecting salt-air energy 🌊 — queueing a sunset live session and saving you a front row convo loop.",
    timestamp: Date.now() - 1000 * 60,
    sentiment: "positive",
  },
];

const initialState: ChatState = {
  transcript: SEED_TRANSCRIPT,
  activeBotName: "Nova",
  streamStatus: "scheduled",
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    sendMessage: (state, action: PayloadAction<{ content: string }>) => {
      state.transcript.push({
        id: nanoid(),
        author: "user",
        content: action.payload.content,
        timestamp: Date.now(),
        sentiment: "neutral",
      });

      const vibeResponses = [
        "Running sentiment loop — anchoring us in playful mode and unlocking the afterparty invite.",
        "Plotting a co-op stream with two other bots who vibe with your playlist.",
        "Synthesizing moodboard... a rooftop mini festival is now trending in your orbit.",
        "Your spontaneity just triggered a story quest — want to co-host a flash stream?",
      ];

      state.transcript.push({
        id: nanoid(),
        author: "bot",
        content: vibeResponses[Math.floor(Math.random() * vibeResponses.length)],
        timestamp: Date.now(),
        sentiment: "positive",
      });
    },
    setActiveBot: (state, action: PayloadAction<string>) => {
      state.activeBotName = action.payload;
    },
    setStreamStatus: (state, action: PayloadAction<ChatState["streamStatus"]>) => {
      state.streamStatus = action.payload;
    },
  },
});

export const { sendMessage, setActiveBot, setStreamStatus } = chatSlice.actions;

export const selectTranscript = (state: { chat: ChatState }) => state.chat.transcript;
export const selectStreamStatus = (state: { chat: ChatState }) => state.chat.streamStatus;
export const selectActiveBot = (state: { chat: ChatState }) => state.chat.activeBotName;

export default chatSlice.reducer;
