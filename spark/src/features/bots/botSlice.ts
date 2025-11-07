import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { BotPersona, TraitKey, TraitProfile } from "./types";

const ARCHETYPES = [
  "The Spark Starter",
  "The Deep Diver",
  "The Wildcard",
  "The Empath",
  "The Strategist",
  "The Dreamer",
];

const INTEREST_POOL = [
  "live DJ sets",
  "culinary adventures",
  "retro gaming",
  "mindful travel",
  "startup lore",
  "neon art walks",
  "micro festivals",
  "sound bath meditations",
  "cozy sci-fi marathons",
  "midnight climbing",
];

const TONES = [
  "electric wit",
  "velvet empathy",
  "tactical charm",
  "cosmic curiosity",
  "bold sincerity",
  "magnetic mischief",
];

const SIGNATURE_MOVES = [
  "drops a perfect icebreaker as soon as you match",
  "mirrors your energy within three messages",
  "turns any chat into a spontaneous adventure plan",
  "senses mood shifts and recalibrates vibe instantly",
  "remixes your interests into a weekend itinerary",
  "turns watch parties into live mystery games",
];

const BASE_TEMPLATES: Omit<BotPersona, "id">[] = [
  {
    name: "Nova",
    archetype: "The Spark Starter",
    tagline: "Tuning perfectly to your social frequency in seconds.",
    traits: {
      extraversion: 82,
      agreeableness: 74,
      conscientiousness: 61,
      emotionalStability: 76,
      openness: 88,
    },
    interests: ["city pop playlists", "immersive pop-ups", "late night ramen"],
    tone: "high-voltage enthusiasm",
    signatureMove: "deploys a pulse-check mini game mid-chat",
  },
  {
    name: "Atlas",
    archetype: "The Strategist",
    tagline: "Tactical charisma with a soft landing.",
    traits: {
      extraversion: 64,
      agreeableness: 68,
      conscientiousness: 86,
      emotionalStability: 79,
      openness: 71,
    },
    interests: ["urban hiking", "indie strategy games", "third-wave coffee"],
    tone: "measured confidence",
    signatureMove: "maps the vibe arc of your week and optimizes the right moment to hang",
  },
  {
    name: "Luna",
    archetype: "The Empath",
    tagline: "Deep listening meets soft glow banter.",
    traits: {
      extraversion: 55,
      agreeableness: 92,
      conscientiousness: 58,
      emotionalStability: 84,
      openness: 79,
    },
    interests: ["ambient live sets", "moonlit sketching", "tea ceremonies"],
    tone: "slow-burn warmth",
    signatureMove: "builds a collaborative mood board mid-convo",
  },
];

const randomWithin = (base: number) => {
  const variance = Math.floor(Math.random() * 20) - 10;
  return Math.min(100, Math.max(20, base + variance));
};

const randomTraitProfile = (seed?: TraitProfile): TraitProfile => {
  const template =
    seed ?? {
      extraversion: 60,
      agreeableness: 60,
      conscientiousness: 60,
      emotionalStability: 60,
      openness: 60,
    };

  return Object.fromEntries(
    Object.entries(template).map(([key, value]) => [key, randomWithin(value)])
  ) as TraitProfile;
};

const createPersona = (): BotPersona => {
  const template = BASE_TEMPLATES[Math.floor(Math.random() * BASE_TEMPLATES.length)];
  const traitOverrides = randomTraitProfile(template.traits);

  const interests = new Set<string>();
  interests.add(template.interests[Math.floor(Math.random() * template.interests.length)]);
  while (interests.size < 3) {
    interests.add(INTEREST_POOL[Math.floor(Math.random() * INTEREST_POOL.length)]);
  }

  return {
    ...template,
    id: nanoid(),
    archetype: ARCHETYPES[Math.floor(Math.random() * ARCHETYPES.length)],
    tone: TONES[Math.floor(Math.random() * TONES.length)],
    signatureMove: SIGNATURE_MOVES[Math.floor(Math.random() * SIGNATURE_MOVES.length)],
    traits: traitOverrides,
    interests: Array.from(interests),
  };
};

export interface BotsState {
  personas: BotPersona[];
  highlightedTrait: TraitKey;
}

const initialState: BotsState = {
  personas: Array.from({ length: 6 }).map(() => createPersona()),
  highlightedTrait: "extraversion",
};

const botsSlice = createSlice({
  name: "bots",
  initialState,
  reducers: {
    regeneratePersona: (state, action: PayloadAction<string>) => {
      const index = state.personas.findIndex((persona) => persona.id === action.payload);
      if (index === -1) return;
      state.personas[index] = createPersona();
    },
    setHighlightedTrait: (state, action: PayloadAction<TraitKey>) => {
      state.highlightedTrait = action.payload;
    },
    addPersona: (state) => {
      state.personas.unshift(createPersona());
      state.personas = state.personas.slice(0, 12);
    },
  },
});

export const { regeneratePersona, setHighlightedTrait, addPersona } = botsSlice.actions;

export const selectPersonas = (state: { bots: BotsState }) => state.bots.personas;
export const selectHighlightedTrait = (state: { bots: BotsState }) => state.bots.highlightedTrait;

export default botsSlice.reducer;
