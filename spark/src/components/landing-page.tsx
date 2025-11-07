"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Bot, Radio, MessageCircle, Flame, Waves } from "lucide-react";
import clsx from "clsx";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  addPersona,
  regeneratePersona,
  selectHighlightedTrait,
  selectPersonas,
  setHighlightedTrait,
} from "@/features/bots/botSlice";
import {
  selectActiveBot,
  selectStreamStatus,
  selectTranscript,
  sendMessage,
  setActiveBot,
  setStreamStatus,
} from "@/features/chat/chatSlice";
import type { TraitKey } from "@/features/bots/types";

const TRAIT_META: Record<
  TraitKey,
  { label: string; description: string; accent: string; gradient: string }
> = {
  extraversion: {
    label: "Extraversion",
    description: "How quickly the bot pushes convo momentum forward.",
    accent: "from-pink-500 to-orange-500",
    gradient: "bg-gradient-to-r from-pink-500/20 to-orange-500/10",
  },
  agreeableness: {
    label: "Agreeableness",
    description: "Levels of warmth, empathy, and ease in syncing to you.",
    accent: "from-teal-400 to-emerald-500",
    gradient: "bg-gradient-to-r from-teal-400/20 to-emerald-500/10",
  },
  conscientiousness: {
    label: "Conscientiousness",
    description: "Precision in planning, remembering, and delivering promises.",
    accent: "from-blue-500 to-sky-400",
    gradient: "bg-gradient-to-r from-blue-500/20 to-sky-400/10",
  },
  emotionalStability: {
    label: "Emotional Stability",
    description: "How grounded the bot stays when your mood shifts.",
    accent: "from-purple-500 to-indigo-500",
    gradient: "bg-gradient-to-r from-purple-500/20 to-indigo-500/10",
  },
  openness: {
    label: "Openness",
    description: "Curiosity, creativity, and willingness to experiment.",
    accent: "from-amber-400 to-rose-500",
    gradient: "bg-gradient-to-r from-amber-400/20 to-rose-500/10",
  },
};

const streamStatusCopy: Record<"offline" | "live" | "scheduled", string> = {
  offline: "Offline — prepping the next vibe drop",
  live: "Live right now — jump in and co-host",
  scheduled: "Scheduled — countdown syncing with your timezone",
};

export const LandingPage = () => {
  const dispatch = useAppDispatch();
  const personas = useAppSelector(selectPersonas);
  const highlightedTrait = useAppSelector(selectHighlightedTrait);
  const transcript = useAppSelector(selectTranscript);
  const activeBot = useAppSelector(selectActiveBot);
  const streamStatus = useAppSelector(selectStreamStatus);
  const [messageDraft, setMessageDraft] = useState("");

  const streamSlots = useMemo(
    () => [
      {
        id: "hyper-lounge",
        title: "Hyper Lounge",
        hosts: [personas[0]?.name ?? "Nova", "Atlas"],
        viewers: "8.2k",
        startsIn: "6 min",
      },
      {
        id: "midnight-ask-me-anything",
        title: "Midnight AMA",
        hosts: [personas[2]?.name ?? "Luna"],
        viewers: "5.4k",
        startsIn: "28 min",
      },
      {
        id: "hybrid-date-lab",
        title: "Hybrid Date Lab",
        hosts: [personas[3]?.name ?? "Nova"],
        viewers: "12.1k",
        startsIn: "Now",
      },
    ],
    [personas]
  );

  const handleSendMessage = () => {
    if (!messageDraft.trim()) return;
    dispatch(sendMessage({ content: messageDraft.trim() }));
    setMessageDraft("");
    dispatch(setStreamStatus("live"));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <section className="relative overflow-hidden px-6 pb-32 pt-24 sm:px-10">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-12 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-pink-500/10 blur-3xl" />
          <div className="absolute right-8 top-24 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <motion.div
              className="flex-1 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/70 backdrop-blur">
                <Sparkles className="h-4 w-4 text-pink-400" />
                AI dating OS for spontaneous humans
              </span>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Swipe less. Drop into curated AI chemistry loops in seconds.
              </h1>
              <p className="max-w-2xl text-lg text-white/60">
                SPARK orchestrates thousands of AI personas, live streamings, and sentiment-aware experiences so you never ghost
                another connection. Craft your bot crew, sync to pop-up live rooms, and let real-time GPT-4 copilots keep the
                spark blazing.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => dispatch(addPersona())}
                  className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/30 transition hover:scale-[1.01]"
                >
                  <Flame className="h-4 w-4 transition group-hover:rotate-6" />
                  Generate instant bot squad
                </button>
                <button
                  onClick={() => dispatch(setStreamStatus(streamStatus === "live" ? "scheduled" : "live"))}
                  className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-pink-500/60 hover:text-white"
                >
                  <Radio className="h-4 w-4" />
                  Toggle live control room
                </button>
              </div>
              <dl className="grid gap-6 text-sm text-white/60 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <dt className="flex items-center gap-2 text-white/70">
                    <Bot className="h-4 w-4 text-pink-300" />
                    AI personas online
                  </dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">8,421</dd>
                  <p className="mt-1 text-xs text-white/50">Live sentiment loops updating every 12s.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <dt className="flex items-center gap-2 text-white/70">
                    <Waves className="h-4 w-4 text-indigo-300" />
                    Streams syncing tonight
                  </dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">73</dd>
                  <p className="mt-1 text-xs text-white/50">Across 18 cities with auto time-zone tuning.</p>
                </div>
              </dl>
            </motion.div>
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <PersonaStack />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-20 rounded-t-[2.75rem] bg-slate-950/90 px-6 py-20 shadow-[0_-40px_120px_-28px_rgba(236,72,153,0.18)] backdrop-blur-sm sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-16">
          <TraitDial
            highlightedTrait={highlightedTrait}
            onSelectTrait={(trait) => dispatch(setHighlightedTrait(trait))}
          />
          <PersonaGrid highlightedTrait={highlightedTrait} onRegenerate={(id) => dispatch(regeneratePersona(id))} />
        </div>
      </section>

      <section className="bg-black/60 px-6 py-20 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <ChatConsole
            transcript={transcript}
            messageDraft={messageDraft}
            onChangeDraft={setMessageDraft}
            onSend={handleSendMessage}
            activeBot={activeBot}
            onSwitchBot={(name) => dispatch(setActiveBot(name))}
          />
          <LiveStreamDeck
            slots={streamSlots}
            status={streamStatus}
            onToggleStatus={(status) => dispatch(setStreamStatus(status))}
          />
        </div>
      </section>

      <section className="border-t border-white/5 bg-slate-950/90 px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-6xl space-y-10 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Launch in three moves</h2>
          <div className="grid gap-6 text-left sm:grid-cols-3">
            {[
              {
                title: "1. Train your vibe model",
                description:
                  "Fuse Spotify, camera roll, and note drops. SPARK autogenerates matching personas and calibrates sentiment baselines.",
              },
              {
                title: "2. Spin up live chemistry labs",
                description:
                  "Frictionless WebRTC rooms with AI co-hosts. Stream inline in the app or broadcast to shoppable partner hubs.",
              },
              {
                title: "3. Deploy GPT-4 copilots",
                description:
                  "Personalized GPT-4 prompts maintain momentum, summarize date energy, and feed vector memories to future chats.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-white/60">{step.description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/50">
            Deployed on edge-ready microservices with Redis for realtime state, Postgres for relationship graphs, and MongoDB for
            vectorized conversation shards. Kubernetes orchestrates rolling releases while CDN edges deliver sub-60ms swipes.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-black/90 px-6 py-10 text-center text-xs text-white/50 sm:px-10">
        SPARK © {new Date().getFullYear()} · Built for instant chemistry · Deploy to Vercel in one command.
      </footer>
    </main>
  );
};

interface PersonaGridProps {
  highlightedTrait: TraitKey;
  onRegenerate: (id: string) => void;
}

const PersonaGrid = ({ highlightedTrait, onRegenerate }: PersonaGridProps) => {
  const personas = useAppSelector(selectPersonas);

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {personas.map((persona) => (
        <motion.article
          key={persona.id}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-white/5 p-6"
          whileHover={{ translateY: -4 }}
        >
          <div className="absolute inset-x-4 top-4 h-32 rounded-3xl bg-gradient-to-r from-pink-500/10 via-indigo-500/10 to-blue-500/10 blur-2xl transition group-hover:opacity-80" />
          <div className="relative space-y-4">
            <header className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{persona.name}</h3>
                <p className="text-sm text-white/60">{persona.archetype}</p>
              </div>
              <button
                onClick={() => onRegenerate(persona.id)}
                className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/70 transition hover:border-pink-400/50 hover:text-white"
              >
                Remix bot
              </button>
            </header>
            <p className="text-sm text-white/70">{persona.tagline}</p>
            <div className="flex flex-wrap gap-2 text-xs text-white/60">
              {persona.interests.map((interest) => (
                <span key={interest} className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
                  {interest}
                </span>
              ))}
            </div>
            <div className="space-y-3">
              {(Object.keys(persona.traits) as TraitKey[]).map((trait) => (
                <div key={trait} className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span className="font-medium text-white/70">{TRAIT_META[trait].label}</span>
                    <span>{persona.traits[trait]}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={clsx(
                        "h-full rounded-full transition-all",
                        highlightedTrait === trait
                          ? `bg-gradient-to-r ${TRAIT_META[trait].accent}`
                          : "bg-white/20"
                      )}
                      style={{ width: `${persona.traits[trait]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/60">
              <p>
                Tone: <span className="text-white/80">{persona.tone}</span>
              </p>
              <p className="mt-2">
                Signature move: <span className="text-white/80">{persona.signatureMove}</span>
              </p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

interface TraitDialProps {
  highlightedTrait: TraitKey;
  onSelectTrait: (trait: TraitKey) => void;
}

const TraitDial = ({ highlightedTrait, onSelectTrait }: TraitDialProps) => {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="space-y-6">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Dynamic trait orchestration</h2>
        <p className="text-white/60">
          Every bot is generated on a five-trait spectrum. Use the trait dial to steer vibe tuning in real-time — from extroverted
          hype squads to calm, emotionally steady co-pilots.
        </p>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(TRAIT_META) as TraitKey[]).map((trait) => (
            <button
              key={trait}
              onClick={() => onSelectTrait(trait)}
              className={clsx(
                "rounded-full border px-4 py-2 text-sm transition",
                highlightedTrait === trait
                  ? "border-pink-400/60 bg-pink-500/20 text-white"
                  : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
              )}
            >
              {TRAIT_META[trait].label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
        <h3 className="text-lg font-semibold text-white">{TRAIT_META[highlightedTrait].label}</h3>
        <p>{TRAIT_META[highlightedTrait].description}</p>
        <div className={`h-28 rounded-2xl ${TRAIT_META[highlightedTrait].gradient}`} />
        <p className="text-xs text-white/60">
          Sentiment analysis calibrates the highlighted trait with GPT-4 generated prompts. A vector database tracks emotional
          deltas to fine-tune conversations over time.
        </p>
      </div>
    </div>
  );
};

const PersonaStack = () => {
  const personas = useAppSelector(selectPersonas).slice(0, 3);
  return (
    <div className="relative grid gap-4 rounded-[38px] border border-white/10 bg-black/40 p-6 shadow-2xl backdrop-blur">
      <div className="absolute right-12 top-6 text-xs text-pink-300/80">Streaming Control HUD</div>
      <div className="grid gap-4">
        {personas.map((persona, index) => (
          <div
            key={persona.id}
            className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 via-transparent to-white/5 p-5"
          >
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>{persona.name}</span>
              <span className="text-xs text-white/50">Signal {index + 1}</span>
            </div>
            <p className="mt-2 text-xs text-white/50">{persona.tagline}</p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-sky-500"
                style={{ width: `${persona.traits.extraversion}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-5 text-xs text-white/60">
        <div>
          Live match velocity
          <p className="mt-1 text-lg font-semibold text-white">+37% in last hour</p>
        </div>
        <div className="text-right">
          GPT-4 prompt packs
          <p className="mt-1 text-lg font-semibold text-white">12 deployed</p>
        </div>
      </div>
    </div>
  );
};

interface ChatConsoleProps {
  transcript: ReturnType<typeof selectTranscript>;
  messageDraft: string;
  onChangeDraft: (value: string) => void;
  onSend: () => void;
  activeBot: string;
  onSwitchBot: (name: string) => void;
}

const ChatConsole = ({
  transcript,
  messageDraft,
  onChangeDraft,
  onSend,
  activeBot,
  onSwitchBot,
}: ChatConsoleProps) => {
  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-black/30 to-black/60 p-6">
      <header className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500/30 text-pink-200">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">Conversation lab</p>
            <h3 className="text-lg font-semibold text-white">{activeBot} co-pilot</h3>
          </div>
        </div>
        <div className="ml-auto flex gap-2 text-xs text-white/50">
          {transcript.length} exchanges logged
        </div>
      </header>
      <div className="max-h-64 space-y-4 overflow-y-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-sm">
        {transcript.map((message) => (
          <div
            key={message.id}
            className={clsx("space-y-1", message.author === "bot" ? "text-pink-200" : "text-white/80")}
          >
            <span className="text-xs uppercase tracking-wide text-white/40">
              {message.author === "bot" ? activeBot : "You"}
              <span className="ml-2 text-[10px] text-white/30">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </span>
            <p>{message.content}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-3">
        <textarea
          value={messageDraft}
          onChange={(event) => onChangeDraft(event.target.value)}
          placeholder="Drop a new vibe test. GPT-4 will reply instantly."
          className="min-h-[100px] resize-y rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-pink-400/60 focus:outline-none"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onSend}
            className="rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/30 hover:scale-[1.01]"
          >
            Send to GPT-4 co-host
          </button>
          <div className="ml-auto flex gap-2 text-xs text-white/50">
            {["Nova", "Atlas", "Luna"].map((bot) => (
              <button
                key={bot}
                onClick={() => onSwitchBot(bot)}
                className={clsx(
                  "rounded-full border px-4 py-1.5 transition",
                  activeBot === bot
                    ? "border-pink-400/60 bg-pink-500/20 text-white"
                    : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                )}
              >
                {bot}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LiveStreamDeckProps {
  slots: { id: string; title: string; hosts: string[]; viewers: string; startsIn: string }[];
  status: "offline" | "live" | "scheduled";
  onToggleStatus: (status: "offline" | "live" | "scheduled") => void;
}

const LiveStreamDeck = ({ slots, status, onToggleStatus }: LiveStreamDeckProps) => {
  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-black/40 via-black/70 to-black/90 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/30 text-indigo-200">
          <Radio className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Live stream deck</p>
          <h3 className="text-lg font-semibold text-white">Status: {status.toUpperCase()}</h3>
        </div>
      </div>
      <p className="text-sm text-white/60">{streamStatusCopy[status]}</p>
      <div className="flex gap-2 text-xs text-white/60">
        {(["live", "scheduled", "offline"] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => onToggleStatus(mode)}
            className={clsx(
              "flex-1 rounded-full border px-3 py-1.5 transition",
              status === mode
                ? "border-indigo-400/60 bg-indigo-500/20 text-white"
                : "border-white/10 hover:border-white/30 hover:text-white"
            )}
          >
            {mode}
          </button>
        ))}
      </div>
      <div className="space-y-4 text-sm text-white/70">
        {slots.map((slot) => (
          <div key={slot.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>{slot.title}</span>
              <span>{slot.startsIn}</span>
            </div>
            <p className="mt-2 text-sm text-white">Hosts: {slot.hosts.join(" × ")}</p>
            <p className="text-xs text-white/50">Viewers queued: {slot.viewers}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/60">
        <p className="font-semibold text-white/70">Infrastructure pulse</p>
        <ul className="mt-2 space-y-1">
          <li>• Node.js edge workers orchestrate GPT-4 prompt chains.</li>
          <li>• Redis streams hydrate Socket.io chat in 45ms.</li>
          <li>• Postgres + Mongo hybrid keeps relationship graphs fresh.</li>
        </ul>
      </div>
    </div>
  );
};
