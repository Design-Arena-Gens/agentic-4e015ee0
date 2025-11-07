export type TraitKey =
  | "extraversion"
  | "agreeableness"
  | "conscientiousness"
  | "emotionalStability"
  | "openness";

export type TraitProfile = Record<TraitKey, number>;

export interface BotPersona {
  id: string;
  name: string;
  archetype: string;
  tagline: string;
  traits: TraitProfile;
  interests: string[];
  tone: string;
  signatureMove: string;
}

export interface ConversationSample {
  user: string;
  bot: string;
  mood: string;
}
