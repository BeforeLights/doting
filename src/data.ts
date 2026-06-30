import {
  Brush,
  Camera,
  Clapperboard,
  Gavel,
  Heart,
  HelpCircle,
  MessageSquareQuote,
  Scale,
  Sparkles,
  Trophy,
  Video
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ActivityStatus = "Live now" | "Soon";
export type ActivityKind = "photobooth" | "debate" | "quiz" | "draw" | "court";

export type Activity = {
  id: ActivityKind | "watch" | "canvas" | "ideas";
  number: string;
  title: string;
  status: ActivityStatus;
  href?: string;
  cta?: string;
  description: string;
  icon: LucideIcon;
};

export type DateSlide = {
  type: "note" | "activity" | "photo";
  title: string;
  body?: string;
  activity?: ActivityKind;
};

export type DateTemplate = {
  title: string;
  slides: DateSlide[];
};

export type DebatePack = {
  key: string;
  emoji: string;
  title: string;
  blurb: string;
  topics: string[];
};

export type QuizPack = {
  key: string;
  emoji: string;
  title: string;
  blurb: string;
  adult: boolean;
  questions: string[];
};

export type CourtCasePack = {
  key: string;
  emoji: string;
  title: string;
  blurb: string;
  cases: string[];
};

export const activities: Activity[] = [
  {
    id: "photobooth",
    number: "01",
    title: "Online Photobooth",
    status: "Live now",
    href: "/photobooth",
    cta: "Open the photobooth",
    icon: Camera,
    description:
      "A realtime Insaengnekeot-style booth for two. A shared countdown fires the shot on both screens at once, so every frame of the strip holds both of you."
  },
  {
    id: "debate",
    number: "02",
    title: "Couples Debate",
    status: "Live now",
    href: "/debate",
    cta: "Start a debate",
    icon: MessageSquareQuote,
    description:
      "Pick a topic pack, get randomly assigned for or against, then debate on camera. A judge scores each round 0-100 and crowns a winner."
  },
  {
    id: "quiz",
    number: "03",
    title: "How Well Do You Know Me",
    status: "Live now",
    href: "/quiz",
    cta: "Start the quiz",
    icon: HelpCircle,
    description:
      "Both lock in your answers privately, reveal at the exact same second, and keep a compatibility score at the end."
  },
  {
    id: "draw",
    number: "04",
    title: "Draw Together",
    status: "Live now",
    href: "/draw",
    cta: "Start drawing",
    icon: Brush,
    description:
      "Get the same prompt, draw on your own half of a split canvas, and watch the reveal when the timer is up."
  },
  {
    id: "court",
    number: "05",
    title: "Couples Court",
    status: "Live now",
    href: "/court",
    cta: "Hold court",
    icon: Scale,
    description:
      "Bring a low-stakes dispute, plead your case on camera, submit photo exhibits, and receive a verdict with a playful sentence."
  },
  {
    id: "watch",
    number: "06",
    title: "Synced watch-alongs",
    status: "Soon",
    icon: Clapperboard,
    description:
      "Press play at the exact same second and react together - a movie night that actually feels shared."
  },
  {
    id: "canvas",
    number: "07",
    title: "Shared canvas",
    status: "Soon",
    icon: Sparkles,
    description:
      "One drawing board, two live cursors - doodle a note, a map, or tonight's plan together."
  },
  {
    id: "ideas",
    number: "08",
    title: "More activity ideas",
    status: "Soon",
    icon: Heart,
    description:
      "Little realtime activities built for two screens in two places. Keep adding ideas for your next date."
  }
];

export const faqItems = [
  {
    q: "Is the online photobooth free?",
    a: "Yes. Open a room, share the 5-letter code, and shoot together for free. The demo here includes the full download flow locally."
  },
  {
    q: "How does it work for a long distance couple?",
    a: "One person opens a room and sends the code. The other joins from anywhere. A shared countdown, reveal, score, verdict, or gallery keeps both people on the same beat."
  },
  {
    q: "Do we need to install an app?",
    a: "No. Everything runs in the browser. This local build simulates rooms and live partner presence without a backend."
  },
  {
    q: "What else can we do on Angie?",
    a: "The photobooth, Couples Debate, How Well Do You Know Me, Draw Together, Couples Court, and Date Creator are implemented as interactive local flows."
  }
];

export const debatePacks: DebatePack[] = [
  {
    key: "silly",
    emoji: "!",
    title: "Tiny hills to die on",
    blurb: "Low-stakes, ridiculous, perfect for warming up.",
    topics: ["Pineapple belongs on pizza", "Dogs understand more than cats", "Texting back fast is romantic"]
  },
  {
    key: "deep",
    emoji: "?",
    title: "Actually deep",
    blurb: "Sweet disagreements that reveal what you value.",
    topics: ["Love is mostly a choice", "Distance makes couples stronger", "Surprises beat careful planning"]
  },
  {
    key: "chaos",
    emoji: "*",
    title: "Chaos mode",
    blurb: "Absurd prompts with judge energy turned up.",
    topics: ["One shared hoodie should have legal custody", "The last fry is a relationship test", "Voice notes are better than calls"]
  }
];

export const quizPacks: QuizPack[] = [
  {
    key: "cute",
    emoji: "C",
    title: "Cute",
    blurb: "Warm, easy questions for everyday closeness.",
    adult: false,
    questions: [
      "What snack would I pick for a midnight call?",
      "Which compliment makes me melt fastest?",
      "What small habit do I secretly love?"
    ]
  },
  {
    key: "deep",
    emoji: "D",
    title: "Deep",
    blurb: "For conversations that linger after the call.",
    adult: false,
    questions: [
      "What fear do I hide behind jokes?",
      "What does home feel like to me?",
      "When do I feel most understood?"
    ]
  },
  {
    key: "distance",
    emoji: "L",
    title: "Long-distance",
    blurb: "Questions about time zones, visits, rituals, and missing each other.",
    adult: false,
    questions: [
      "What part of distance is hardest for me?",
      "What visit memory do I replay most?",
      "What call ritual should we never lose?"
    ]
  },
  {
    key: "spicy",
    emoji: "18+",
    title: "Spicy",
    blurb: "A private adult pack with a confirmation gate.",
    adult: true,
    questions: [
      "What private compliment would I want tonight?",
      "What should we save for the next visit?",
      "What kind of teasing works on me?"
    ]
  }
];

export const drawPrompts = [
  "Draw our first airport hug",
  "Draw the snack we would split right now",
  "Draw a tiny map from my room to yours",
  "Draw our future kitchen",
  "Draw what missing you feels like"
];

export const courtCases: CourtCasePack[] = [
  {
    key: "household",
    emoji: "H",
    title: "Domestic crimes",
    blurb: "Remote relationship chaos with household stakes.",
    cases: ["Who should choose the next movie?", "Who is guiltier of falling asleep on calls?", "Who gets custody of the shared playlist?"]
  },
  {
    key: "romance",
    emoji: "R",
    title: "Romance offenses",
    blurb: "Cute disputes with dramatic verdicts.",
    cases: ["Who says I miss you first more often?", "Who is more likely to steal the hoodie?", "Who owes the next surprise date?"]
  },
  {
    key: "custom",
    emoji: "+",
    title: "Bring your own",
    blurb: "Type the real dispute.",
    cases: []
  }
];

export const dateTemplates: DateTemplate[] = [
  {
    title: "Friday Distance Date",
    slides: [
      { type: "note", title: "Open this together", body: "First: say the best part of your week out loud." },
      { type: "activity", activity: "quiz", title: "How well do you know me?" },
      { type: "note", title: "Tiny promise", body: "Write one thing you want to do next time you're in the same city." },
      { type: "activity", activity: "photobooth", title: "End with a photo strip" }
    ]
  },
  {
    title: "Make Up After A Silly Fight",
    slides: [
      { type: "note", title: "No lawyers yet", body: "Each person gets one honest sentence and one ridiculous apology." },
      { type: "activity", activity: "court", title: "Couples Court" },
      { type: "activity", activity: "draw", title: "Draw the truce treaty" }
    ]
  }
];

export const activityMeta: Record<ActivityKind, { label: string; icon: LucideIcon; accent: string }> = {
  photobooth: { label: "Online Photobooth", icon: Camera, accent: "pink" },
  debate: { label: "Couples Debate", icon: Trophy, accent: "blue" },
  quiz: { label: "How Well Do You Know Me", icon: HelpCircle, accent: "pink" },
  draw: { label: "Draw Together", icon: Brush, accent: "blue" },
  court: { label: "Couples Court", icon: Gavel, accent: "pink" }
};
