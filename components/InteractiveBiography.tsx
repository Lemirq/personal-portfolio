"use client";

import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import styles from "./InteractiveBiography.module.css";

type SceneId =
  | "vihaan"
  | "uoft"
  | "fidaris"
  | "ai"
  | "ai-rabbit-holes"
  | "shopify"
  | "context"
  | "watchwave"
  | "freelance"
  | "hack49"
  | "tv"
  | "badminton"
  | "lifting"
  | "collaborate"
  | "say-hi";

type RevealState = {
  opened: Set<number>;
  previewScene: SceneId | null;
  showHint: boolean;
  setPreviewScene: (scene: SceneId | null) => void;
  toggle: (id: number, descendants: number[]) => void;
};

type RevealProps = {
  id: number;
  label: string;
  scene: SceneId;
  logo?: "fidaris" | "shopify" | "context" | "watchwave";
  descendants?: number[];
  children: ReactNode;
};

const RevealStateContext = createContext<RevealState | null>(null);
const RevealGateContext = createContext(true);

/** How long to wait for a first click before pointing out the pills. */
const HINT_DELAY_MS = 3000;
/** The first pill on the page. */
const HINT_REVEAL_ID = 1;

const AI_TERMS = [
  "loops",
  "harness engineering",
  "agents",
  "evals",
  "tool use",
  "context engineering",
  "RAG",
  "memory",
  "orchestration",
  "guardrails",
];

function Reveal({
  id,
  label,
  scene,
  logo,
  descendants = [],
  children,
}: RevealProps) {
  const state = useContext(RevealStateContext);
  const parentIsOpen = useContext(RevealGateContext);

  if (!state) return null;

  const isOpen = state.opened.has(id);
  const contentId = `reveal-${id}-content`;
  const isHinted = state.showHint && id === HINT_REVEAL_ID;

  return (
    <span className={styles.reveal}>
      <button
        type="button"
        className={styles.revealTrigger}
        data-state={isOpen ? "open" : "closed"}
        data-hint={isHinted || undefined}
        aria-expanded={isOpen}
        aria-controls={contentId}
        aria-label={`${isOpen ? "Hide" : "Reveal"}: ${label}`}
        disabled={!parentIsOpen}
        onClick={() => state.toggle(id, descendants)}
        onMouseEnter={() => parentIsOpen && state.setPreviewScene(scene)}
        onMouseLeave={() => state.setPreviewScene(null)}
        onFocus={() => parentIsOpen && state.setPreviewScene(scene)}
        onBlur={() => state.setPreviewScene(null)}
      >
        {logo ? (
          <span className={styles.pillLogo} data-brand={logo} aria-hidden="true">
            {/* Official monochrome brand assets. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${logo}.svg`} alt="" />
          </span>
        ) : null}
        {label}
        {isHinted ? (
          <span className={styles.clickHint} aria-hidden="true">
            click me
          </span>
        ) : null}
        {scene === "ai" && state.previewScene === "ai" ? (
          <span className={`${styles.popup} ${styles.aiPopup}`} aria-hidden="true">
            {AI_TERMS.map((term, index) => (
              <span key={term} style={{ "--term-index": index } as CSSProperties}>
                {term}
              </span>
            ))}
          </span>
        ) : null}
        {scene === "shopify" && state.previewScene === "shopify" ? (
          <span className={`${styles.popup} ${styles.tobiPopup}`} aria-hidden="true">
            {/* commons.wikimedia.org/wiki/File:NYC-Commerce-Tobi-Lütki-561.jpg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/NYC-Commerce-Tobi-L%C3%BCtki-561.jpg/500px-NYC-Commerce-Tobi-L%C3%BCtki-561.jpg"
              alt=""
              title="Tobi Lütke by Benjamin Forrest, CC BY-SA 4.0, via Wikimedia Commons"
              decoding="async"
            />
          </span>
        ) : null}
        {scene === "watchwave" && state.previewScene === "watchwave" ? (
          <span className={`${styles.popup} ${styles.watchwavePopup}`} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/projects/watchwave-1.webp" alt="" decoding="async" />
          </span>
        ) : null}
        {scene === "uoft" && state.previewScene === "uoft" ? (
          <span className={`${styles.popup} ${styles.uoftPopup}`} aria-hidden="true">
            {/* Official white University of Toronto signature. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.utoronto.ca/themes/custom/bootstrap_uoft/logo.svg"
              alt=""
              decoding="async"
            />
          </span>
        ) : null}
      </button>
      <span
        id={contentId}
        className={styles.revealContent}
        data-state={isOpen && parentIsOpen ? "open" : "closed"}
        aria-hidden={!isOpen || !parentIsOpen}
        inert={!isOpen || !parentIsOpen}
      >
        <RevealGateContext.Provider value={isOpen && parentIsOpen}>
          {children}
        </RevealGateContext.Provider>
      </span>
    </span>
  );
}

export default function InteractiveBiography({
  profileImage,
}: {
  profileImage?: string | null;
}) {
  const [opened, setOpened] = useState<Set<number>>(() => new Set());
  const [previewScene, setPreviewScene] = useState<SceneId | null>(null);

  const [hasClicked, setHasClicked] = useState(false);
  const [hintDue, setHintDue] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHintDue(true), HINT_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const showHint = hintDue && !hasClicked;

  const toggle = useCallback((id: number, descendants: number[]) => {
    setHasClicked(true);
    setOpened((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
        descendants.forEach((descendant) => next.delete(descendant));
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const revealState = useMemo<RevealState>(
    () => ({ opened, previewScene, showHint, setPreviewScene, toggle }),
    [opened, previewScene, showHint, toggle],
  );

  return (
    <RevealStateContext.Provider value={revealState}>
      <div className={styles.siteShell}>
        <header className={styles.siteHeader}>
          <nav className={styles.siteNav} aria-label="Primary navigation">
            <a href="#about" data-active="true" aria-current="page">Home</a>
            <a href="/projects">Projects</a>
            <a href="mailto:sharmavihaan190@gmail.com">Contact</a>
          </nav>
          <a className={styles.brandLogo} href="/" aria-label="Vihaan Sharma — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/logo-white.svg" alt="" />
          </a>
          <div className={styles.headerFade} />
        </header>

        <main className={styles.storySurface}>
          {profileImage ? (
            <div className={styles.profilePortrait}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profileImage} alt="Vihaan Sharma" decoding="async" />
            </div>
          ) : null}

          <div className={styles.story} id="about">
            <p className={styles.storyBlock} style={{ "--bio-delay": 0 } as CSSProperties}>
              Yo, I’m{" "}
              <Reveal id={1} label="Vihaan" scene="vihaan" descendants={[2, 3]}>
                . I used to study{" "}
                <Reveal id={2} label="computer science at U of T" scene="uoft" descendants={[3]}>
                  , but now I’m co-founder and CTO at{" "}
                  <Reveal id={3} label="FIDARIS.AI" logo="fidaris" scene="fidaris">
                    , where we’re trying to transform health benefits brokerages.
                  </Reveal>
                </Reveal>
              </Reveal>
            </p>

            <p className={styles.storyBlock} style={{ "--bio-delay": 1 } as CSSProperties}>
              These days I’m focused on{" "}
              <Reveal id={8} label="AI engineering" scene="ai" descendants={[9, 10, 11, 12, 13]}>
                . Previously, I worked at{" "}
                <Reveal id={9} label="Shopify" logo="shopify" scene="shopify" descendants={[10, 11, 12, 13]}>
                  {" "}and{" "}
                  <Reveal id={10} label="Context.ai" logo="context" scene="context" descendants={[11, 12, 13]}>
                    . You probably use my website{" "}
                    <Reveal id={11} label="WatchWave" logo="watchwave" scene="watchwave" descendants={[12, 13]}>
                      {" "}to pirate movies, which I built to 100,000+ users. I also generated{" "}
                      <Reveal id={12} label="$10K+ freelancing" scene="freelance" descendants={[13]}>
                        {" "}and co-founded{" "}
                        <Reveal id={13} label="Hack49" scene="hack49">
                          , a hackathon we ran back in 2024.
                        </Reveal>
                      </Reveal>
                    </Reveal>
                  </Reveal>
                </Reveal>
              </Reveal>
            </p>

            <p className={styles.storyBlock} style={{ "--bio-delay": 2 } as CSSProperties}>
              Away from the editor:{" "}
              <Reveal id={16} label="TV & anime" scene="tv" descendants={[17, 18, 19, 14, 15]}>
                ,{" "}
                <Reveal id={17} label="badminton" scene="badminton" descendants={[18, 19, 14, 15]}>
                  ,{" "}
                  <Reveal id={18} label="lifting" scene="lifting" descendants={[19, 14, 15]}>
                    , and{" "}
                    <Reveal id={19} label="AI rabbit holes" scene="ai-rabbit-holes" descendants={[14, 15]}>
                      . I’m{" "}
                      <Reveal id={14} label="open to collaborations" scene="collaborate" descendants={[15]}>
                        —for the longer version,{" "}
                        <Reveal id={15} label="say hi" scene="say-hi">
                          . My inbox is open.
                        </Reveal>
                      </Reveal>
                    </Reveal>
                  </Reveal>
                </Reveal>
              </Reveal>
              {" "}
              <span className={styles.storyLinks} aria-label="Contact and profile links">
                <a href="mailto:sharmavihaan190@gmail.com">Email</a>
                <a href="https://github.com/Lemirq" target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/vs190" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://x.com/vhaanca" target="_blank" rel="noreferrer">X</a>
              </span>
            </p>

          </div>
        </main>

        <div className={styles.texture} aria-hidden="true" />
      </div>
    </RevealStateContext.Provider>
  );
}
