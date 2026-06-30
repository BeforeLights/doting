import { useEffect, useRef, useState } from "react";
import type { CSSProperties, Dispatch, PointerEvent, ReactNode, SetStateAction } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eraser,
  Gavel,
  Heart,
  Image,
  Mail,
  Mic,
  MousePointer2,
  Palette,
  Play,
  Plus,
  RefreshCcw,
  Share2,
  Sparkles,
  Timer,
  Trophy,
  User,
  Video
} from "lucide-react";
import photoGrid from "./assets/photobooth-couple-grid.png";
import {
  activities,
  activityMeta,
  courtCases,
  dateTemplates,
  debatePacks,
  drawPrompts,
  faqItems,
  quizPacks
} from "./data";
import type { ActivityKind, DateSlide } from "./data";

type Route =
  | "/"
  | "/activity"
  | "/photobooth"
  | "/debate"
  | "/quiz"
  | "/draw"
  | "/court"
  | "/date";

type Player = {
  name: string;
  color: "pink" | "blue";
};

const routeSet = new Set<Route>(["/", "/activity", "/photobooth", "/debate", "/quiz", "/draw", "/court", "/date"]);
type Navigate = (to: Route, options?: { hash?: string }) => void;

function normalizeRoute(pathname: string): Route {
  return routeSet.has(pathname as Route) ? (pathname as Route) : "/";
}

function makeCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
}

function readRoomParam() {
  return new URLSearchParams(window.location.search).get("room")?.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5) ?? "";
}

function cloneSlides(slides: DateSlide[]) {
  return slides.map((slide) => ({ ...slide }));
}

function App() {
  const [route, setRoute] = useState<Route>(() => normalizeRoute(window.location.pathname));

  useEffect(() => {
    const onPop = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate: Navigate = (to, options) => {
    const target = `${to}${options?.hash ? `#${options.hash}` : ""}`;
    window.history.pushState(null, "", target);
    setRoute(to);
    if (options?.hash) {
      window.setTimeout(() => document.getElementById(options.hash!)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <TopBar navigate={navigate} />
      {route === "/" && <HomePage navigate={navigate} />}
      {route === "/activity" && <ActivityPage navigate={navigate} />}
      {route === "/photobooth" && <ExperiencePage kind="photobooth" navigate={navigate} />}
      {route === "/debate" && <ExperiencePage kind="debate" navigate={navigate} />}
      {route === "/quiz" && <ExperiencePage kind="quiz" navigate={navigate} />}
      {route === "/draw" && <ExperiencePage kind="draw" navigate={navigate} />}
      {route === "/court" && <ExperiencePage kind="court" navigate={navigate} />}
      {route === "/date" && <DateCreator navigate={navigate} />}
      <SiteFooter />
    </>
  );
}

function TopBar({ navigate }: { navigate: Navigate }) {
  return (
    <header className="bar">
      <div className="wrap nav-wrap">
        <button className="brand link-reset" onClick={() => navigate("/")}>
          angie
          <span className="brand-dots">
            <i className="dot-pink" />
            <i className="dot-blue" />
          </span>
        </button>
        <nav>
          <button onClick={() => navigate("/activity")}>Activities</button>
          <a href="/#how" onClick={(event) => { event.preventDefault(); navigate("/", { hash: "how" }); }}>
            How it works
          </a>
          <a href="/#faq" onClick={(event) => { event.preventDefault(); navigate("/", { hash: "faq" }); }}>
            FAQ
          </a>
          <button className="btn btn-primary nav-cta" onClick={() => navigate("/activity")}>
            Browse activities <ArrowRight size={15} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function HomePage({ navigate }: { navigate: Navigate }) {
  return (
    <main>
      <section className="hero" id="top">
        <PresenceCursors />
        <div className="wrap hero-grid">
          <motion.div className="hero-copy" initial={false} animate={{ opacity: 1, y: 0 }}>
            <span className="eyebrow">
              made for two · <b>Insaengnekeot & more</b>
            </span>
            <h1>
              Fun Dates for
              <br />
              <span className="pink">Long</span> <span className="blue">Distance</span>
              <br />
              Relationships
            </h1>
            <p className="lede">
              This was made for my LDR girlfriend, Angie. This is our little hub of dates and
              activities that kept us together through the distance this past 2 years. I hope
              you'll enjoy them too!
            </p>
            <div className="cta-row">
              <button className="btn btn-primary" onClick={() => navigate("/photobooth")}>
                Open the photobooth <ArrowRight size={16} />
              </button>
              <button className="btn btn-ghost" onClick={() => navigate("/activity")}>
                Browse activities
              </button>
              <button className="btn btn-ghost" onClick={() => navigate("/date")}>
                Create a date <ArrowRight size={16} />
              </button>
            </div>
            <p className="assure">
              <span>● you</span> + <span>● me</span>
            </p>
          </motion.div>
          <PhotoStripStage animated />
        </div>
      </section>

      <section className="section" id="activities">
        <div className="wrap">
          <SectionHead
            kicker="Activities to do together, apart"
            title="One hub of activities for long distance couples."
            body='Distance makes "doing something together" hard - most apps just let you message in parallel. Angie is for memories you make together, online.'
          />
          <div className="section-actions">
            <button className="btn btn-ghost" onClick={() => navigate("/activity")}>
              Browse activities <ArrowRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => navigate("/date")}>
              Create a date <ArrowRight size={16} />
            </button>
          </div>
          <ActivityGrid navigate={navigate} />
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <SectionHead
            kicker="How it works"
            title="Same beat, two screens."
            body="Open a room, share the code, pick a game, and move through the date together with mirrored selected states and a shared final artifact."
          />
          <div className="steps">
            <InfoStep n="01" icon={Copy} title="Share a code" body="Rooms use a short 5-character code and a one-tap invite link." />
            <InfoStep n="02" icon={MousePointer2} title="Choose together" body="Selections show pink, blue, or split borders so both people feel present." />
            <InfoStep n="03" icon={Sparkles} title="Keep the memory" body="Photo strips, verdicts, scores, drawings, and dates become little artifacts." />
          </div>
        </div>
      </section>

      <FAQSection />

      <section className="section closer">
        <div className="wrap">
          <h2>Get in the booth.</h2>
          <p>Open a room and send the code. They'll be there in a tap.</p>
          <div className="cta-row center">
            <button className="btn btn-primary" onClick={() => navigate("/photobooth")}>
              Open the photobooth <ArrowRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => navigate("/photobooth")}>
              Join with a code
            </button>
          </div>
          <CodeCells code="KX7RM" label="have a code?" />
        </div>
      </section>
    </main>
  );
}

function ActivityPage({ navigate }: { navigate: Navigate }) {
  return (
    <main className="page">
      <div className="wrap">
        <button className="back-link" onClick={() => navigate("/")}>
          <ArrowLeft size={16} /> Back to home
        </button>
        <SectionHead
          kicker="Activities to do together, apart"
          title="Pick an activity to do together."
          body="Every Angie activity is a realtime thing you do at the same second - not messaging in parallel. The photobooth, debate, quiz, drawing, court, and date creator are live in this local build."
        />
        <button className="date-feature" onClick={() => navigate("/date")}>
          <span className="date-star">★</span>
          <span>
            <strong>Create a date</strong>
            <small>Build your own date - string activities together into a storyboard you play together.</small>
          </span>
          <ArrowRight size={18} />
        </button>
        <ActivityGrid navigate={navigate} listMode />
      </div>
    </main>
  );
}

function ActivityGrid({ navigate, listMode = false }: { navigate: Navigate; listMode?: boolean }) {
  return (
    <div className={listMode ? "activity-list" : "acts"}>
      {activities.map((activity) => {
        const Icon = activity.icon;
        const live = activity.status === "Live now";
        const content = (
          <>
            <span className="seamline" />
            <div className="activity-number">{activity.number}</div>
            <div className="activity-icon">
              <Icon size={34} />
            </div>
            <div className="activity-copy">
              <h3>
                {activity.title} <span className={live ? "badge on" : "badge"}>{activity.status}</span>
              </h3>
              <p>{activity.description}</p>
              {activity.cta && <span className="go">{activity.cta} <ArrowRight size={14} /></span>}
            </div>
            {activity.id === "photobooth" && <MiniStrip />}
          </>
        );
        return activity.href ? (
          <button key={activity.id} className={`act ${activity.id === "photobooth" ? "live" : ""}`} onClick={() => navigate(activity.href as Route)}>
            {content}
          </button>
        ) : (
          <div key={activity.id} className="act soon">
            {content}
          </div>
        );
      })}
    </div>
  );
}

function ExperiencePage({ kind, navigate }: { kind: ActivityKind; navigate: Navigate }) {
  const meta = activityMeta[kind];
  const initialRoomCode = readRoomParam();
  const [stage, setStage] = useState<"start" | "room" | "profile" | "play">(() => initialRoomCode ? "room" : "start");
  const [code, setCode] = useState(() => initialRoomCode || makeCode());
  const [joinCode, setJoinCode] = useState(initialRoomCode);
  const [player, setPlayer] = useState<Player>({ name: "Me", color: "blue" });
  const partner: Player = { name: "You", color: "pink" };
  const Icon = meta.icon;

  const createRoom = () => {
    setCode(makeCode());
    setStage("room");
  };

  const joinRoom = () => {
    setCode((joinCode || "KX7RM").toUpperCase().slice(0, 5));
    setStage("room");
  };

  return (
    <main className="page app-page">
      <div className="wrap">
        <button className="back-link" onClick={() => navigate("/activity")}>
          <ArrowLeft size={16} /> activities
        </button>
        {stage === "start" && (
          <StartExperience
            title={meta.label}
            icon={Icon}
            kind={kind}
            joinCode={joinCode}
            setJoinCode={setJoinCode}
            onCreate={createRoom}
            onJoin={joinRoom}
          />
        )}
        {stage === "room" && (
          <RoomLobby code={code} title={meta.label} onNext={() => setStage("profile")} onCopy={() => navigator.clipboard?.writeText(`${location.origin}/${kind}?room=${code}`)} />
        )}
        {stage === "profile" && (
          <ProfileStep player={player} setPlayer={setPlayer} partner={partner} onNext={() => setStage("play")} />
        )}
        {stage === "play" && (
          <>
            {kind === "photobooth" && <PhotoboothFlow player={player} partner={partner} roomCode={code} />}
            {kind === "debate" && <DebateFlow player={player} partner={partner} roomCode={code} />}
            {kind === "quiz" && <QuizFlow player={player} partner={partner} roomCode={code} />}
            {kind === "draw" && <DrawFlow player={player} partner={partner} roomCode={code} />}
            {kind === "court" && <CourtFlow player={player} partner={partner} roomCode={code} />}
          </>
        )}
      </div>
    </main>
  );
}

function StartExperience({
  title,
  icon: Icon,
  kind,
  joinCode,
  setJoinCode,
  onCreate,
  onJoin
}: {
  title: string;
  icon: typeof Camera;
  kind: ActivityKind;
  joinCode: string;
  setJoinCode: (value: string) => void;
  onCreate: () => void;
  onJoin: () => void;
}) {
  const copy: Record<ActivityKind, string> = {
    photobooth: "Take a four-cut strip in sync.",
    debate: "Argue lovingly, then let the judge score it.",
    quiz: "Answer privately, reveal together.",
    draw: "Draw the same prompt from two rooms.",
    court: "Settle the tiny case with exhibits."
  };
  return (
    <section className="start-card">
      <div className="start-mark">
        <Icon size={30} />
      </div>
      <p className="kicker">{kind === "court" ? "now in session" : "for two"}</p>
      <h1>{title}</h1>
      <p>{copy[kind]} Create a room or join with a code.</p>
      <div className="start-actions">
        <button className="big-choice" onClick={onCreate}>
          <Plus size={24} />
          <span>create a room</span>
          <ArrowRight size={16} />
        </button>
        <div className="join-panel">
          <label htmlFor="join-code">join with a code</label>
          <div className="join-row">
            <input
              id="join-code"
              value={joinCode}
              maxLength={5}
              placeholder="KX7RM"
              onChange={(event) => setJoinCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
            />
            <button className="btn btn-primary" onClick={onJoin}>
              join <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoomLobby({ code, title, onNext, onCopy }: { code: string; title: string; onNext: () => void; onCopy: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <section className="room-card">
      <p className="kicker">room ready</p>
      <h1>{title}</h1>
      <CodeCells code={code} label="send this code" />
      <div className="room-actions">
        <button
          className="btn btn-ghost"
          onClick={() => {
            onCopy();
            setCopied(true);
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy invite"}
        </button>
        <button className="btn btn-primary" onClick={onNext}>
          partner joined <ArrowRight size={16} />
        </button>
      </div>
      <div className="presence-row">
        <PresencePill name="Me" color="blue" status="host" />
        <PresencePill name="You" color="pink" status="joined" />
      </div>
    </section>
  );
}

function ProfileStep({
  player,
  partner,
  setPlayer,
  onNext
}: {
  player: Player;
  partner: Player;
  setPlayer: (player: Player) => void;
  onNext: () => void;
}) {
  return (
    <section className="profile-step">
      <SectionHead kicker="profile" title="Pick your name and color." body="The live app uses these pink/blue presence cues through every shared choice." />
      <div className="profile-grid">
        <div className="profile-panel active-blue">
          <User size={28} />
          <label htmlFor="player-name">Your name</label>
          <input id="player-name" value={player.name} onChange={(event) => setPlayer({ ...player, name: event.target.value.slice(0, 18) || "Me" })} />
          <div className="segmented">
            <button className={player.color === "blue" ? "selected" : ""} onClick={() => setPlayer({ ...player, color: "blue" })}>
              Blue
            </button>
            <button className={player.color === "pink" ? "selected pink-choice" : ""} onClick={() => setPlayer({ ...player, color: "pink" })}>
              Pink
            </button>
          </div>
        </div>
        <div className="profile-panel active-pink">
          <Heart size={28} />
          <span>Partner</span>
          <strong>{partner.name}</strong>
          <small>Simulated as already present for local play.</small>
        </div>
      </div>
      <button className="btn btn-primary" onClick={onNext}>
        start setup <ArrowRight size={16} />
      </button>
    </section>
  );
}

function PhotoboothFlow({ player, partner, roomCode }: FlowProps) {
  const [step, setStep] = useState(0);
  const [layout, setLayout] = useState("Classic strip");
  const [theme, setTheme] = useState("Pink + blue");
  const [filter, setFilter] = useState("Clean");
  const [captured, setCaptured] = useState(0);
  const [caption, setCaption] = useState("two rooms, one strip");
  const frames = [0, 2, 4, 6];
  const applySticker = (sticker: string) => {
    setCaption((current) => `${current} ${sticker}`.trim().slice(0, 36));
  };

  const downloadStrip = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 940;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#17181c";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("angie", 34, 46);
    ctx.font = "13px monospace";
    ctx.fillText(roomCode, 324, 44);
    frames.forEach((_, index) => {
      const y = 70 + index * 200;
      const gradient = ctx.createLinearGradient(22, y, 398, y + 172);
      gradient.addColorStop(0, index % 2 ? "#ffe0ea" : "#dcebff");
      gradient.addColorStop(1, index % 2 ? "#dcebff" : "#ffe0ea");
      ctx.fillStyle = gradient;
      ctx.fillRect(22, y, 376, 172);
      ctx.fillStyle = "#17181c";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(`Frame 0${index + 1}`, 42, y + 44);
      ctx.font = "14px sans-serif";
      ctx.fillText(`${player.name} + ${partner.name}`, 42, y + 76);
    });
    ctx.font = "13px monospace";
    ctx.fillStyle = "#5b5e68";
    ctx.fillText(caption, 92, 900);
    const link = document.createElement("a");
    link.download = `angie-${roomCode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <FlowShell roomCode={roomCode} label="Online Photobooth" step={step} steps={["Layout", "Theme", "Booth", "Edit", "Filter", "Download"]}>
      {step === 0 && (
        <ChoiceStep
          title="Choose a layout"
          options={["Classic strip", "Wide strip", "Square keepsake"]}
          selected={layout}
          onSelect={setLayout}
          nextLabel="next"
          onNext={() => setStep(1)}
        />
      )}
      {step === 1 && (
        <ChoiceStep
          title="Choose a booth theme"
          options={["Pink + blue", "Paper white", "Night call", "Cherry date"]}
          selected={theme}
          onSelect={setTheme}
          nextLabel="enter booth"
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <section className="booth-stage">
          <div>
            <p className="kicker">{layout} · {theme}</p>
            <h2>Shared countdown, same second.</h2>
            <p>Tap capture to develop each frame. The live app fires both cameras together; this demo develops the strip locally.</p>
            <div className="cta-row">
              <button className="btn btn-primary" onClick={() => setCaptured(Math.min(4, captured + 1))}>
                <Camera size={16} /> Capture frame
              </button>
              <button className="btn btn-ghost" onClick={() => setCaptured(4)}>
                Auto shoot
              </button>
              {captured === 4 && (
                <button className="btn btn-primary" onClick={() => setStep(3)}>
                  edit strip <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
          <PhotoStrip framesLit={captured} showCounter />
        </section>
      )}
      {step === 3 && (
        <section className="edit-grid">
          <PhotoStrip framesLit={4} />
          <div className="tool-panel">
            <h2>Edit the keepsake</h2>
            <label htmlFor="caption">Caption</label>
            <input id="caption" value={caption} onChange={(event) => setCaption(event.target.value.slice(0, 36))} />
            <div className="sticker-row">
              {["♡", "date night", roomCode, "miss you"].map((item) => (
                <button key={item} type="button" onClick={() => applySticker(item)}>{item}</button>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => setStep(4)}>
              choose filter <ArrowRight size={16} />
            </button>
          </div>
        </section>
      )}
      {step === 4 && (
        <ChoiceStep
          title="Pick a filter"
          options={["Clean", "Soft flash", "Warm booth", "Mono date"]}
          selected={filter}
          onSelect={setFilter}
          nextLabel="download"
          onNext={() => setStep(5)}
        />
      )}
      {step === 5 && (
        <section className="download-step">
          <PhotoStrip framesLit={4} filter={filter} />
          <div>
            <p className="kicker">ready</p>
            <h2>Your strip is developed.</h2>
            <p>{caption}</p>
            <div className="cta-row">
              <button className="btn btn-primary" onClick={downloadStrip}>
                <Download size={16} /> Download PNG
              </button>
              <button className="btn btn-ghost" type="button" disabled title="Clip export is not available in this local demo">
                <Video size={16} /> Export clip
              </button>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>
                <RefreshCcw size={16} /> Shoot again
              </button>
            </div>
          </div>
        </section>
      )}
    </FlowShell>
  );
}

function DebateFlow({ player, partner, roomCode }: FlowProps) {
  const [step, setStep] = useState(0);
  const [pack, setPack] = useState(debatePacks[0].key);
  const [rounds, setRounds] = useState(3);
  const [minutes, setMinutes] = useState(1);
  const selected = debatePacks.find((item) => item.key === pack) ?? debatePacks[0];
  const topic = selected.topics[0];
  const scores = [
    { player, role: "For", score: 86, feedback: "Clear structure, strong closing line." },
    { player: partner, role: "Against", score: 79, feedback: "Funnier examples, slightly weaker rebuttal." }
  ];

  return (
    <FlowShell roomCode={roomCode} label="Couples Debate" step={step} steps={["Pack", "Match", "Debate", "Scoring", "Result"]}>
      {step === 0 && (
        <PackGrid
          title="Pick a topic pack"
          items={debatePacks}
          selected={pack}
          onSelect={setPack}
          onNext={() => setStep(1)}
        />
      )}
      {step === 1 && (
        <SettingsStep
          title="Set the match"
          groups={[
            { label: "rounds (best of)", values: [3, 5, 7], value: rounds, set: setRounds },
            { label: "minutes per debate", values: [1, 2, 3], value: minutes, set: setMinutes, suffix: " min" }
          ]}
          onNext={() => setStep(2)}
          nextLabel="start debating"
        />
      )}
      {step === 2 && (
        <LiveStage
          label={`Round 1 of ${rounds}`}
          title={topic}
          timer={`${minutes}:00`}
          primary="start debate"
          onPrimary={() => setStep(3)}
          player={player}
          partner={partner}
          leftTag="FOR"
          rightTag="AGAINST"
        />
      )}
      {step === 3 && (
        <ScoreStep title="Round 1 verdict" topic={topic} scores={scores} onNext={() => setStep(4)} nextLabel="see final result" />
      )}
      {step === 4 && (
        <ResultStep title={`${player.name} wins!`} subtitle="Judge Angie awarded the cleaner argument." onAgain={() => setStep(0)} rows={scores.map((score) => `${score.player.name}: ${score.score} pts`)} />
      )}
    </FlowShell>
  );
}

function QuizFlow({ player, partner, roomCode }: FlowProps) {
  const [step, setStep] = useState(0);
  const [pack, setPack] = useState(quizPacks[0].key);
  const [length, setLength] = useState(5);
  const [selected, setSelected] = useState("The snack drawer");
  const [confirmedAdult, setConfirmedAdult] = useState(false);
  const chosen = quizPacks.find((item) => item.key === pack) ?? quizPacks[0];

  return (
    <FlowShell roomCode={roomCode} label="How Well Do You Know Me" step={step} steps={["Pack", "Question", "Reveal", "Result"]}>
      {step === 0 && (
        <>
          <PackGrid
            title="Pick a question pack"
            items={quizPacks}
            selected={pack}
            onSelect={(next) => {
              const target = quizPacks.find((item) => item.key === next);
              if (target?.adult && !confirmedAdult) return;
              setPack(next);
            }}
            onNext={() => setStep(1)}
            extra={
              <>
                <SettingsStep
                  compact
                  title="Rounds"
                  groups={[{ label: "length", values: [5, 10, 15], value: length, set: setLength }]}
                  onNext={() => setStep(1)}
                  nextLabel="start"
                />
                {!confirmedAdult && (
                  <div className="adult-gate">
                    <strong>Spicy pack</strong>
                    <span>18+ questions require both people to confirm.</span>
                    <button className="btn btn-ghost" onClick={() => setConfirmedAdult(true)}>
                      both adults
                    </button>
                  </div>
                )}
              </>
            }
          />
        </>
      )}
      {step === 1 && (
        <section className="question-step">
          <p className="kicker">round 1 of {length}</p>
          <h2>{chosen.questions[0]}</h2>
          <div className="role-badge">Guess {partner.name}'s answer</div>
          <div className="option-grid">
            {["The snack drawer", "A hoodie", "A voice note", "A surprise visit"].map((option) => (
              <button className={selected === option ? "selected-card" : ""} key={option} onClick={() => setSelected(option)}>
                {option}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setStep(2)}>
            lock in <ArrowRight size={16} />
          </button>
        </section>
      )}
      {step === 2 && (
        <section className="reveal-step">
          <p className="kicker">answers revealed together</p>
          <h2>Matched.</h2>
          <div className="answer-cards">
            <AnswerCard label={`${partner.name}'s answer`} value="The snack drawer" color="pink" />
            <AnswerCard label={`${player.name}'s guess`} value={selected} color="blue" />
          </div>
          <button className="btn btn-primary" onClick={() => setStep(3)}>
            see score <ArrowRight size={16} />
          </button>
        </section>
      )}
      {step === 3 && <ResultStep title="Compatibility: 92%" subtitle={`${player.name} and ${partner.name} are dangerously in sync.`} rows={["Cute pack: 4/5", "Deep pack unlocked", "One answer became a new inside joke"]} onAgain={() => setStep(0)} />}
    </FlowShell>
  );
}

function DrawFlow({ player, partner, roomCode }: FlowProps) {
  const [step, setStep] = useState(0);
  const drawPackOptions = ["Visits", "Food", "Future home", "Tiny emotions"];
  const [drawPack, setDrawPack] = useState(drawPackOptions[0]);
  const [promptIndex, setPromptIndex] = useState(0);
  const [rounds, setRounds] = useState(3);
  const [seconds, setSeconds] = useState(45);
  const [paths, setPaths] = useState<Stroke[]>([]);
  const prompt = drawPrompts[promptIndex];

  return (
    <FlowShell roomCode={roomCode} label="Draw Together" step={step} steps={["Pack", "Match", "Draw", "Reveal", "Gallery"]}>
      {step === 0 && (
        <ChoiceStep
          title="Choose a prompt pack"
          options={drawPackOptions}
          selected={drawPack}
          onSelect={(value) => {
            setDrawPack(value);
            setPromptIndex(drawPackOptions.indexOf(value) % drawPrompts.length);
          }}
          onNext={() => setStep(1)}
          nextLabel="next"
        />
      )}
      {step === 1 && (
        <SettingsStep
          title="Set the match"
          groups={[
            { label: "rounds", values: [3, 5, 7], value: rounds, set: setRounds },
            { label: "seconds per drawing", values: [30, 45, 60], value: seconds, set: setSeconds, suffix: "s" }
          ]}
          onNext={() => setStep(2)}
          nextLabel="start drawing"
        />
      )}
      {step === 2 && (
        <section className="draw-step">
          <div className="draw-header">
            <span>Round 1 of {rounds}</span>
            <strong>Draw: {prompt}</strong>
            <span>{seconds}s</span>
          </div>
          <DrawingBoard paths={paths} setPaths={setPaths} />
          <button className="btn btn-primary" onClick={() => setStep(3)}>
            reveal drawings <ArrowRight size={16} />
          </button>
        </section>
      )}
      {step === 3 && (
        <section className="gallery-reveal">
          <p className="kicker">Round 1 of {rounds}</p>
          <h2>Draw: {prompt}</h2>
          <div className="drawing-pair">
            <DrawingPreview name={player.name} color="blue" paths={paths} />
            <DrawingPreview name={partner.name} color="pink" partner />
          </div>
          <button className="btn btn-primary" onClick={() => setStep(4)}>
            see the gallery <ArrowRight size={16} />
          </button>
        </section>
      )}
      {step === 4 && <ResultStep title="Your gallery" subtitle="Everything you drew together, no scoring needed." rows={[prompt, "Partner sketch saved", "Local sketch saved"]} onAgain={() => { setPaths([]); setStep(0); }} />}
    </FlowShell>
  );
}

function CourtFlow({ player, partner, roomCode }: FlowProps) {
  const [step, setStep] = useState(0);
  const [pack, setPack] = useState(courtCases[0].key);
  const [customCase, setCustomCase] = useState("Who ate the last slice?");
  const [rounds, setRounds] = useState(1);
  const [minutes, setMinutes] = useState(2);
  const [evidence, setEvidence] = useState(0);
  const selected = courtCases.find((item) => item.key === pack) ?? courtCases[0];
  const charge = pack === "custom" ? customCase : selected.cases[0];

  return (
    <FlowShell roomCode={roomCode} label="Couples Court" step={step} steps={["Case", "Docket", "Testimony", "Verdict", "Ruling"]}>
      {step === 0 && (
        <PackGrid
          title="Pick a case file"
          items={courtCases}
          selected={pack}
          onSelect={setPack}
          onNext={() => setStep(1)}
          extra={
            pack === "custom" ? (
              <div className="custom-case">
                <label htmlFor="charge">Your dispute</label>
                <input id="charge" value={customCase} onChange={(event) => setCustomCase(event.target.value.slice(0, 80))} />
              </div>
            ) : null
          }
        />
      )}
      {step === 1 && (
        <SettingsStep
          title="Set the docket"
          groups={[
            { label: "number of cases", values: [1, 3, 5], value: rounds, set: setRounds },
            { label: "minutes per testimony", values: [1, 2, 3], value: minutes, set: setMinutes, suffix: " min" }
          ]}
          onNext={() => setStep(2)}
          nextLabel="convene the court"
        />
      )}
      {step === 2 && (
        <LiveStage
          label={`Case 1 of ${rounds}`}
          title={`The case of: ${charge}`}
          timer={`${minutes}:00`}
          primary="start testimony"
          onPrimary={() => setStep(3)}
          player={player}
          partner={partner}
          leftTag="PLAINTIFF"
          rightTag="DEFENDANT"
          footer={
            <div className="evidence-row">
              <button className="btn btn-ghost" onClick={() => setEvidence(Math.min(3, evidence + 1))}>
                <Camera size={16} /> snap exhibit ({evidence}/3)
              </button>
              <span>{Array.from({ length: evidence }, (_, i) => <i key={i} />)}</span>
            </div>
          }
        />
      )}
      {step === 3 && (
        <section className="verdict-card">
          <p>IN THE COURT OF ANGIE</p>
          <h2>The verdict</h2>
          <h3>{charge}</h3>
          <div className="score-cards">
            <AnswerCard label={player.name} value="82% in the right" color="blue" />
            <AnswerCard label={partner.name} value="68% in the right" color="pink" />
          </div>
          <p className="sentence">Sentence: the loser must plan the next snack call.</p>
          <button className="btn btn-primary" onClick={() => setStep(4)}>
            final ruling <ArrowRight size={16} />
          </button>
        </section>
      )}
      {step === 4 && <ResultStep title={`${player.name} wins the case!`} subtitle="The court finds the argument persuasive and the exhibits adorable." rows={[charge, `${evidence} exhibits submitted`, "Sentence delivered"]} onAgain={() => { setEvidence(0); setStep(0); }} />}
    </FlowShell>
  );
}

type FlowProps = {
  player: Player;
  partner: Player;
  roomCode: string;
};

function DateCreator({ navigate }: { navigate: Navigate }) {
  const [signedIn, setSignedIn] = useState(false);
  const [view, setView] = useState<"library" | "editor" | "player" | "over">("library");
  const [title, setTitle] = useState("Friday Distance Date");
  const [slides, setSlides] = useState<DateSlide[]>(() => cloneSlides(dateTemplates[0].slides));
  const [active, setActive] = useState(0);
  const [roomCode, setRoomCode] = useState(makeCode());
  const [shareStatus, setShareStatus] = useState<"idle" | "done">("idle");

  if (!signedIn) {
    return (
      <main className="page date-page">
        <div className="wrap">
          <button className="back-link" onClick={() => navigate("/activity")}>
            <ArrowLeft size={16} /> activities
          </button>
          <section className="login-card">
            <div className="start-mark">
              <Heart size={30} />
            </div>
            <p className="kicker">sign in to save and share your dates</p>
            <h1>Create a date</h1>
            <p>Build a slideshow of notes, photos, and live activities - then play it together.</p>
            <button className="btn btn-primary" onClick={() => setSignedIn(true)}>
              <User size={16} /> Continue as guest
            </button>
            <button className="btn btn-ghost" onClick={() => setSignedIn(true)}>
              <Mail size={16} /> Email me a link
            </button>
          </section>
        </div>
      </main>
    );
  }

  const addSlide = (type: DateSlide["type"], activity?: ActivityKind) => {
    const next: DateSlide = type === "activity"
      ? { type, title: activityMeta[activity ?? "photobooth"].label, activity }
      : type === "photo"
        ? { type, title: "Photo memory", body: "Drop a photo here in the live editor." }
        : { type, title: "New note", body: "Write a small prompt for both of you." };
    setSlides([...slides, next]);
    setActive(slides.length);
  };

  const shareDate = async () => {
    const url = `${window.location.origin}/date`;
    const text = `Angie date: ${title} (${slides.length} slides, room ${roomCode})`;
    const nav = navigator as Navigator & {
      share?: (data: { title?: string; text?: string; url?: string }) => Promise<void>;
    };

    try {
      if (typeof nav.share === "function") {
        await nav.share({ title, text, url });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${text}\n${url}`);
      }
    } finally {
      setShareStatus("done");
    }
  };

  const current = slides[active] ?? slides[0];

  return (
    <main className="page date-page">
      <div className="wrap">
        {view === "library" && (
          <section className="date-library">
            <button className="back-link" onClick={() => navigate("/activity")}>
              <ArrowLeft size={16} /> activities
            </button>
            <div className="date-head">
              <div>
                <p className="kicker">Date Creator</p>
                <h1>Your dates</h1>
                <p>Build a date once, play it together any time.</p>
              </div>
              <div className="cta-row">
                <button className="btn btn-primary" onClick={() => { setActive(0); setView("editor"); }}>
                  <Plus size={16} /> New date
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setTitle(dateTemplates[1].title);
                    setSlides(cloneSlides(dateTemplates[1].slides));
                    setActive(0);
                    setView("editor");
                  }}
                >
                  <Sparkles size={16} /> Start from a template
                </button>
              </div>
            </div>
            <div className="template-grid">
              {dateTemplates.map((date) => (
                <button
                  key={date.title}
                  className="template-card"
                  onClick={() => {
                    setTitle(date.title);
                    setSlides(cloneSlides(date.slides));
                    setActive(0);
                    setView("editor");
                  }}
                >
                  <strong>{date.title}</strong>
                  <span>{date.slides.length} slides</span>
                </button>
              ))}
            </div>
          </section>
        )}
        {view === "editor" && (
          <section className="date-editor">
            <div className="editor-top">
              <button className="icon-btn" title="My dates" onClick={() => setView("library")}>
                <ArrowLeft size={18} />
              </button>
              <input value={title} onChange={(event) => setTitle(event.target.value.slice(0, 80))} />
              <span className="save-tag">saved</span>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setRoomCode(makeCode());
                  setActive(0);
                  setView("player");
                }}
              >
                <Play size={16} /> Play together
              </button>
            </div>
            <div className="editor-shell">
              <aside className="editor-tools">
                <button onClick={() => addSlide("note")}>
                  <Plus size={16} /> Note
                </button>
                <button onClick={() => addSlide("photo")}>
                  <Image size={16} /> Photo
                </button>
                {(["photobooth", "quiz", "draw", "court", "debate"] as ActivityKind[]).map((kind) => {
                  const Icon = activityMeta[kind].icon;
                  return (
                    <button key={kind} onClick={() => addSlide("activity", kind)}>
                      <Icon size={16} /> {activityMeta[kind].label}
                    </button>
                  );
                })}
              </aside>
              <div className="date-surface">
                <SlideCanvas slide={current} title={title} onChange={(patch) => {
                  setSlides(slides.map((slide, index) => index === active ? { ...slide, ...patch } : slide));
                }} />
              </div>
              <aside className="pages">
                {slides.map((slide, index) => (
                  <button className={index === active ? "selected" : ""} key={`${slide.title}-${index}`} onClick={() => setActive(index)}>
                    <span>{index + 1}</span>
                    {slide.title}
                  </button>
                ))}
              </aside>
            </div>
          </section>
        )}
        {view === "player" && (
          <section className="date-player">
            <div className="player-top">
              <CodeCells code={roomCode} label="date room" />
              <button className="btn btn-ghost" onClick={() => setView("editor")}>
                edit date
              </button>
            </div>
            <div className="date-play-card">
              <SlidePresentation slide={current} index={active} total={slides.length} onLaunchActivity={(activity) => navigate(`/${activity}` as Route)} />
            </div>
            <div className="player-controls">
              <button className="icon-btn" aria-label="Previous slide" disabled={active === 0} onClick={() => setActive(Math.max(0, active - 1))}>
                <ChevronLeft size={22} />
              </button>
              <span>{active + 1} / {slides.length}</span>
              {active >= slides.length - 1 ? (
                <button className="btn btn-primary" onClick={() => setView("over")}>
                  finish date <ArrowRight size={16} />
                </button>
              ) : (
                <button className="icon-btn" aria-label="Next slide" onClick={() => setActive(Math.min(slides.length - 1, active + 1))}>
                  <ChevronRight size={22} />
                </button>
              )}
            </div>
          </section>
        )}
        {view === "over" && (
          <section className="date-over">
            <Heart size={38} />
            <h1>That's a wrap</h1>
            <p>You finished "{title}" together.</p>
            <div className="cta-row center">
              <button className="btn btn-primary" onClick={shareDate}>
                <Share2 size={16} /> {shareStatus === "done" ? "Shared" : "Share"}
              </button>
              <button className="btn btn-ghost" onClick={() => { setActive(0); setView("player"); }}>
                <RefreshCcw size={16} /> Replay
              </button>
              <button className="btn btn-ghost" onClick={() => setView("library")}>
                make another date
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function FlowShell({
  roomCode,
  label,
  step,
  steps,
  children
}: {
  roomCode: string;
  label: string;
  step: number;
  steps: string[];
  children: ReactNode;
}) {
  return (
    <section className="flow-shell">
      <div className="flow-top">
        <div>
          <p className="kicker">{label}</p>
          <h1>{steps[step]}</h1>
        </div>
        <CodeCells code={roomCode} label="room" compact />
      </div>
      <div className="progress-rail">
        {steps.map((item, index) => (
          <span key={item} className={index === step ? "current" : index < step ? "done" : ""}>
            {item}
          </span>
        ))}
      </div>
      <motion.div key={`${label}-${step}`} initial={false} animate={{ opacity: 1, y: 0 }} className="flow-body">
        {children}
      </motion.div>
    </section>
  );
}

function ChoiceStep({
  title,
  options,
  selected,
  onSelect,
  onNext,
  nextLabel
}: {
  title: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  onNext: () => void;
  nextLabel: string;
}) {
  return (
    <section className="choice-step">
      <h2>{title}</h2>
      <div className="choice-grid">
        {options.map((option) => (
          <button className={selected === option ? "selected-card" : ""} key={option} onClick={() => onSelect(option)}>
            <Palette size={22} />
            <strong>{option}</strong>
            <span>chosen by you</span>
          </button>
        ))}
      </div>
      <button className="btn btn-primary" onClick={onNext}>
        {nextLabel} <ArrowRight size={16} />
      </button>
    </section>
  );
}

type PackItem = { key: string; emoji: string; title: string; blurb: string; topics?: string[]; questions?: string[]; cases?: string[]; adult?: boolean };

function PackGrid({
  title,
  items,
  selected,
  onSelect,
  onNext,
  extra
}: {
  title: string;
  items: PackItem[];
  selected: string;
  onSelect: (value: string) => void;
  onNext: () => void;
  extra?: React.ReactNode;
}) {
  return (
    <section className="pack-step">
      <h2>{title}</h2>
      <div className="choice-grid">
        {items.map((item) => (
          <button className={selected === item.key ? "selected-card" : ""} key={item.key} onClick={() => onSelect(item.key)}>
            <span className="pack-emoji">{item.emoji}</span>
            <strong>{item.title}</strong>
            <span>{item.blurb}</span>
            <small>{item.adult ? "18+ · tap to unlock" : `${item.topics?.length ?? item.questions?.length ?? item.cases?.length ?? 1} prompts`}</small>
          </button>
        ))}
      </div>
      {extra}
      <button className="btn btn-primary" onClick={onNext}>
        next <ArrowRight size={16} />
      </button>
    </section>
  );
}

function SettingsStep({
  title,
  groups,
  onNext,
  nextLabel,
  compact = false
}: {
  title: string;
  groups: Array<{ label: string; values: number[]; value: number; set: (value: number) => void; suffix?: string }>;
  onNext: () => void;
  nextLabel: string;
  compact?: boolean;
}) {
  return (
    <section className={compact ? "settings-step compact" : "settings-step"}>
      <h2>{title}</h2>
      {groups.map((group) => (
        <div className="setting-group" key={group.label}>
          <label>{group.label}</label>
          <div className="segmented large">
            {group.values.map((value) => (
              <button className={group.value === value ? "selected" : ""} key={value} onClick={() => group.set(value)}>
                {value}{group.suffix ?? ""}
              </button>
            ))}
          </div>
        </div>
      ))}
      {!compact && (
        <button className="btn btn-primary" onClick={onNext}>
          {nextLabel} <ArrowRight size={16} />
        </button>
      )}
    </section>
  );
}

function LiveStage({
  label,
  title,
  timer,
  primary,
  onPrimary,
  player,
  partner,
  leftTag,
  rightTag,
  footer
}: {
  label: string;
  title: string;
  timer: string;
  primary: string;
  onPrimary: () => void;
  player: Player;
  partner: Player;
  leftTag: string;
  rightTag: string;
  footer?: React.ReactNode;
}) {
  return (
    <section className="live-stage">
      <div className="live-header">
        <span>{label}</span>
        <strong>{title}</strong>
        <span className="timer"><Timer size={15} /> {timer}</span>
      </div>
      <MockVideoFeeds player={player} partner={partner} leftTag={leftTag} rightTag={rightTag} />
      {footer}
      <div className="live-controls">
        <button className="btn btn-primary" onClick={onPrimary}>
          <Mic size={16} /> {primary}
        </button>
        <span className="recording-dot">recording locally</span>
      </div>
    </section>
  );
}

function ScoreStep({
  title,
  topic,
  scores,
  onNext,
  nextLabel
}: {
  title: string;
  topic: string;
  scores: Array<{ player: Player; role: string; score: number; feedback: string }>;
  onNext: () => void;
  nextLabel: string;
}) {
  return (
    <section className="score-step">
      <p className="kicker">{title}</p>
      <h2>{topic}</h2>
      <div className="score-cards">
        {scores.map((item) => (
          <div className={`score-card ${item.player.color}`} key={item.player.name}>
            <span>{item.player.name} · {item.role}</span>
            <strong>{item.score}</strong>
            <i style={{ width: `${item.score}%` }} />
            <p>{item.feedback}</p>
          </div>
        ))}
      </div>
      <button className="btn btn-primary" onClick={onNext}>
        {nextLabel} <ArrowRight size={16} />
      </button>
    </section>
  );
}

function ResultStep({ title, subtitle, rows, onAgain }: { title: string; subtitle: string; rows: string[]; onAgain: () => void }) {
  return (
    <section className="result-step">
      <Trophy size={44} />
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="result-list">
        {rows.map((row, index) => (
          <span key={row}>
            <b>{String(index + 1).padStart(2, "0")}</b>
            {row}
          </span>
        ))}
      </div>
      <button className="btn btn-primary" onClick={onAgain}>
        play again <RefreshCcw size={16} />
      </button>
    </section>
  );
}

function MockVideoFeeds({ player, partner, leftTag, rightTag }: { player: Player; partner: Player; leftTag: string; rightTag: string }) {
  return (
    <div className="feeds">
      <div className="feed blue-feed">
        <PhotoFrame index={1} />
        <span className="feed-role">{leftTag}</span>
        <b>{player.name}</b>
      </div>
      <div className="feed pink-feed">
        <PhotoFrame index={2} />
        <span className="feed-role">{rightTag}</span>
        <b>{partner.name}</b>
      </div>
    </div>
  );
}

type Stroke = {
  color: string;
  size: number;
  points: Array<{ x: number; y: number }>;
};

function DrawingBoard({ paths, setPaths }: { paths: Stroke[]; setPaths: Dispatch<SetStateAction<Stroke[]>> }) {
  const [brush, setBrush] = useState({ color: "#17181c", size: 7 });
  const drawing = useRef(false);

  const point = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 600,
      y: ((event.clientY - rect.top) / rect.height) * 360
    };
  };

  const start = (event: PointerEvent<SVGSVGElement>) => {
    drawing.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    const firstPoint = point(event);
    setPaths((prev) => [...prev, { ...brush, points: [firstPoint] }]);
  };

  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawing.current) return;
    const nextPoint = point(event);
    setPaths((prev) => prev.map((path, index) => index === prev.length - 1 ? { ...path, points: [...path.points, nextPoint] } : path));
  };

  return (
    <div className="draw-board">
      <div className="draw-tools">
        {["#17181c", "#ff7ba3", "#5fa0ff", "#f8c14a"].map((color) => (
          <button className={brush.color === color ? "selected" : ""} key={color} style={{ "--swatch": color } as CSSProperties} onClick={() => setBrush({ ...brush, color })} aria-label={`Color ${color}`} />
        ))}
        {[4, 7, 12].map((size) => (
          <button className={brush.size === size ? "selected size-btn" : "size-btn"} key={size} onClick={() => setBrush({ ...brush, size })}>
            <i style={{ width: size + 5, height: size + 5 }} />
          </button>
        ))}
        <button className="clear-btn" onClick={() => setPaths([])}>
          <Eraser size={16} /> clear
        </button>
      </div>
      <svg viewBox="0 0 600 360" onPointerDown={start} onPointerMove={move} onPointerUp={() => (drawing.current = false)} onPointerLeave={() => (drawing.current = false)}>
        <rect width="600" height="360" fill="#fff" />
        {paths.map((path, index) => (
          <polyline key={index} points={path.points.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={path.color} strokeWidth={path.size} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
    </div>
  );
}

function DrawingPreview({ name, color, paths, partner = false }: { name: string; color: "pink" | "blue"; paths?: Stroke[]; partner?: boolean }) {
  return (
    <figure className={`drawing-preview ${color}`}>
      <svg viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#fff" />
        {partner ? (
          <>
            <path d="M140 210 C180 110 260 120 300 210 C340 120 420 110 462 210" fill="none" stroke="#ff7ba3" strokeWidth="18" strokeLinecap="round" />
            <circle cx="300" cy="150" r="36" fill="#5fa0ff" opacity=".8" />
          </>
        ) : (
          paths?.map((path, index) => (
            <polyline key={index} points={path.points.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={path.color} strokeWidth={path.size} strokeLinecap="round" strokeLinejoin="round" />
          ))
        )}
      </svg>
      <figcaption>{name}</figcaption>
    </figure>
  );
}

function AnswerCard({ label, value, color }: { label: string; value: string; color: "pink" | "blue" }) {
  return (
    <div className={`answer-card ${color}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SlideCanvas({ slide, title, onChange }: { slide: DateSlide; title: string; onChange: (patch: Partial<DateSlide>) => void }) {
  return (
    <div className={`slide-canvas ${slide.type}`}>
      <p>{title}</p>
      <input value={slide.title} onChange={(event) => onChange({ title: event.target.value })} />
      {slide.type === "note" && <textarea value={slide.body ?? ""} onChange={(event) => onChange({ body: event.target.value })} />}
      {slide.type === "photo" && (
        <div className="photo-drop">
          <Image size={38} />
          <span>Drop photo</span>
        </div>
      )}
      {slide.type === "activity" && slide.activity && (
        <div className="embedded-activity">
          {(() => {
            const Icon = activityMeta[slide.activity].icon;
            return <Icon size={44} />;
          })()}
          <strong>{activityMeta[slide.activity].label}</strong>
          <span>Full flow will launch during the date.</span>
        </div>
      )}
    </div>
  );
}

function SlidePresentation({ slide, index, total, onLaunchActivity }: { slide: DateSlide; index: number; total: number; onLaunchActivity: (activity: ActivityKind) => void }) {
  return (
    <div className={`presentation-slide ${slide.type}`}>
      <span>{index + 1} / {total}</span>
      <h1>{slide.title}</h1>
      {slide.type === "note" && <p>{slide.body}</p>}
      {slide.type === "photo" && <PhotoStrip framesLit={4} />}
      {slide.type === "activity" && slide.activity && (
        <div className="activity-launch">
          {(() => {
            const Icon = activityMeta[slide.activity].icon;
            return <Icon size={48} />;
          })()}
          <p>{activityMeta[slide.activity].label}</p>
          <button className="btn btn-primary" onClick={() => onLaunchActivity(slide.activity!)}>
            Start <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function PhotoStripStage({ animated = false }: { animated?: boolean }) {
  return (
    <motion.div className="stage" initial={false} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ delay: 0.15 }}>
      <PhotoStrip framesLit={animated ? 4 : 4} showCounter />
      <div className="strip back-strip">
        {[1, 3, 5, 7].map((index) => <PhotoFrame key={index} index={index} lit />)}
        <div className="serial">angie · <b>7K2QF</b></div>
      </div>
    </motion.div>
  );
}

function PhotoStrip({ framesLit = 4, showCounter = false, filter = "Clean" }: { framesLit?: number; showCounter?: boolean; filter?: string }) {
  return (
    <div className={`strip ${filter.toLowerCase().replace(/\s+/g, "-")}`}>
      {showCounter && <div className="shotcount">shot {framesLit} / 4</div>}
      {[0, 2, 4, 6].map((index, i) => <PhotoFrame key={index} index={index} lit={i < framesLit} number={i + 1} />)}
      <div className="serial">angie · <b>KX7RM</b></div>
    </div>
  );
}

function PhotoFrame({ index, lit = true, number }: { index: number; lit?: boolean; number?: number }) {
  const col = index % 4;
  const row = Math.floor(index / 4);
  return (
    <div className={`frame ${lit ? "lit" : ""}`}>
      {number && <span className="frame-num">{String(number).padStart(2, "0")}</span>}
      <div
        className="frame-photo"
        style={{
          backgroundImage: `url(${photoGrid})`,
          backgroundSize: "400% 200%",
          backgroundPosition: `${col * 33.333}% ${row * 100}%`
        }}
      />
    </div>
  );
}

function MiniStrip() {
  return (
    <div className="mini-strip" aria-hidden="true">
      <PhotoFrame index={0} />
      <PhotoFrame index={2} />
    </div>
  );
}

function PresenceCursors() {
  return (
    <div className="cursor-layer" aria-hidden="true">
      <motion.div className="cursor blue-cursor" animate={{ x: [860, 760, 900, 830], y: [110, 350, 480, 170] }} transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}>
        <MousePointer2 size={31} fill="#5FA0FF" />
        <span>Me</span>
      </motion.div>
      <motion.div className="cursor pink-cursor" animate={{ x: [1110, 980, 1180, 1040], y: [180, 420, 640, 260] }} transition={{ duration: 9, repeat: Infinity, repeatType: "mirror" }}>
        <MousePointer2 size={31} fill="#FF7BA3" />
        <span>You</span>
      </motion.div>
    </div>
  );
}

function SectionHead({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="section-head">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function InfoStep({ n, icon: Icon, title, body }: { n: string; icon: typeof Copy; title: string; body: string }) {
  return (
    <div className="step">
      <span className="seamline" />
      <span className="idx">{n}</span>
      <Icon size={34} />
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

function FAQSection() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <SectionHead kicker="Good to know" title="Questions long distance couples ask." body="The practical bits before you open a room." />
        <div className="faq">
          {faqItems.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}<span>+</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeCells({ code, label, compact = false }: { code: string; label: string; compact?: boolean }) {
  return (
    <div className={compact ? "joincode compact" : "joincode"}>
      <span>{label}</span>
      <span className="cells">
        {code.split("").map((char, index) => <i key={`${char}-${index}`}>{char}</i>)}
      </span>
    </div>
  );
}

function PresencePill({ name, color, status }: { name: string; color: "pink" | "blue"; status: string }) {
  return (
    <div className={`presence-pill ${color}`}>
      <span />
      <strong>{name}</strong>
      <small>{status}</small>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="wrap footer-wrap">
        <span className="brand">
          angie
          <span className="brand-dots">
            <i className="dot-pink" />
            <i className="dot-blue" />
          </span>
        </span>
        <span className="meta">Insaengnekeot · fun dates for long distance</span>
      </div>
    </footer>
  );
}

export default App;
