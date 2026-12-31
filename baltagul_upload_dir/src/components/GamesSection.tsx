import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { GameSubId } from '../types';

const STORAGE_BEST_HERD = 'baltagul_game_best_herd';
const STORAGE_BEST_MEMORY = 'baltagul_game_best_memory';
const STORAGE_BEST_WORDS = 'baltagul_game_best_words';

function readBestScore(key: string): number | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

function writeBestScore(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
}

function playTone(
  enabled: boolean,
  frequency: number,
  duration = 0.11,
  type: OscillatorType = 'sine',
  volume = 0.08
) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, Math.ceil(duration * 1000) + 60);
  } catch {
    // Ignore Web Audio errors
  }
}

/* ============================================================================
   JOC 1: STRÂNGE TURMA PE PLAI (Joc arcade vesel, 35 secunde)
   ============================================================================ */

type MeadowSlotKind = 'empty' | 'white-sheep' | 'black-sheep' | 'lamb' | 'wolf';

interface MeadowSlot {
  kind: MeadowSlotKind;
  token: number;
}

const MEADOW_SLOTS_COUNT = 12;
const HERD_ROUND_SECONDS = 35;

const MeadowEntitySvg: React.FC<{ kind: MeadowSlotKind }> = ({ kind }) => {
  if (kind === 'white-sheep' || kind === 'black-sheep') {
    const isBlack = kind === 'black-sheep';
    return (
      <svg viewBox="0 0 64 46" className="w-12 h-9 sm:w-14 sm:h-10 mx-auto" aria-hidden="true">
        <line x1="22" y1="32" x2="21" y2="42" stroke={isBlack ? '#111827' : '#3F372E'} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="28" y1="33" x2="28" y2="42" stroke={isBlack ? '#111827' : '#3F372E'} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="38" y1="33" x2="38" y2="42" stroke={isBlack ? '#111827' : '#3F372E'} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="44" y1="32" x2="45" y2="42" stroke={isBlack ? '#111827' : '#3F372E'} strokeWidth="2.4" strokeLinecap="round" />
        <g
          fill={isBlack ? '#1F2937' : '#FFFDF8'}
          stroke={isBlack ? '#F3ECE0' : '#44403C'}
          strokeWidth="1.5"
        >
          <circle cx="24" cy="23" r="8" />
          <circle cx="33" cy="20" r="9.5" />
          <circle cx="42" cy="23" r="8" />
          <circle cx="33" cy="27" r="8" />
        </g>
        <ellipse cx="50" cy="22" rx="6.5" ry="5.5" fill={isBlack ? '#111827' : '#2E2A26'} stroke="#D4A853" strokeWidth="1" />
        <ellipse cx="47" cy="17" rx="2.5" ry="1.4" transform="rotate(-24 47 17)" fill={isBlack ? '#1F2937' : '#3F372E'} />
        <circle cx="52" cy="21" r="1.2" fill="#FFFDF8" />
      </svg>
    );
  }

  if (kind === 'lamb') {
    return (
      <svg viewBox="0 0 64 46" className="w-11 h-9 sm:w-12 sm:h-10 mx-auto" aria-hidden="true">
        <line x1="25" y1="32" x2="25" y2="41" stroke="#44403C" strokeWidth="2" strokeLinecap="round" />
        <line x1="39" y1="32" x2="39" y2="41" stroke="#44403C" strokeWidth="2" strokeLinecap="round" />
        <g fill="#FEF9EC" stroke="#D4A853" strokeWidth="1.6">
          <circle cx="28" cy="25" r="6.5" />
          <circle cx="35" cy="24" r="7" />
          <circle cx="31" cy="28" r="6" />
        </g>
        <circle cx="43" cy="22" r="4.8" fill="#57534E" stroke="#D4A853" strokeWidth="1" />
        <circle cx="44.5" cy="21" r="1.1" fill="#FFFDF8" />
        <path d="M16 14 L20 14 M18 12 L18 16" stroke="#D4A853" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'wolf') {
    return (
      <svg viewBox="0 0 64 46" className="w-12 h-9 sm:w-14 sm:h-10 mx-auto" aria-hidden="true">
        <path d="M18 35 L23 16 L31 21 L39 21 L47 16 L51 35 Z" fill="#4B5563" stroke="#FCA5A5" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="24,18 27,9 31,19" fill="#374151" stroke="#FCA5A5" strokeWidth="1.2" />
        <polygon points="40,19 44,9 46,18" fill="#374151" stroke="#FCA5A5" strokeWidth="1.2" />
        <circle cx="30" cy="25" r="1.8" fill="#FDE047" />
        <circle cx="40" cy="25" r="1.8" fill="#FDE047" />
        <polygon points="35,34 32,29 38,29" fill="#111827" />
      </svg>
    );
  }

  return null;
};

const HerdCollectorGame: React.FC<{ soundOn: boolean }> = ({ soundOn }) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY'>('TITLE_MENU');
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [timeLeft, setTimeLeft] = useState<number>(HERD_ROUND_SECONDS);
  const [bestScore, setBestScore] = useState<number | null>(() => readBestScore(STORAGE_BEST_HERD));
  const [feedback, setFeedback] = useState<string>('Apasă pe oițele care apar pe pășune și ferește lupul!');
  const [slots, setSlots] = useState<MeadowSlot[]>(() =>
    Array.from({ length: MEADOW_SLOTS_COUNT }, () => ({ kind: 'empty', token: 0 }))
  );

  const tokenRef = useRef<number>(1);
  const scoreRef = useRef<number>(0);

  const resetMeadow = useCallback(() => {
    setSlots(Array.from({ length: MEADOW_SLOTS_COUNT }, () => ({ kind: 'empty', token: 0 })));
  }, []);

  const finishRound = useCallback(
    (finalScore: number) => {
      setPhase('ROUND_SUMMARY');
      resetMeadow();
      setBestScore((prev) => {
        if (prev === null || finalScore > prev) {
          writeBestScore(STORAGE_BEST_HERD, finalScore);
          return finalScore;
        }
        return prev;
      });
      playTone(soundOn, 523.25, 0.16, 'triangle', 0.09);
    },
    [resetMeadow, soundOn]
  );

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setLives(3);
    setTimeLeft(HERD_ROUND_SECONDS);
    setFeedback('Adună cât mai multe oițe pe plai!');
    resetMeadow();
    setPhase('PLAYING');
    playTone(soundOn, 440, 0.12, 'triangle', 0.08);
  };

  // Countdown timer
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishRound(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, finishRound]);

  // Spawner loop
  useEffect(() => {
    if (phase !== 'PLAYING') return;

    const spawnTick = () => {
      setSlots((prev) => {
        const next = prev.map((s) => ({ ...s }));
        // Clear ~45% of existing slots randomly to keep pace lively
        for (let i = 0; i < next.length; i++) {
          if (next[i].kind !== 'empty' && Math.random() < 0.45) {
            next[i] = { kind: 'empty', token: 0 };
          }
        }
        const emptyIndices = next
          .map((s, idx) => (s.kind === 'empty' ? idx : -1))
          .filter((idx) => idx >= 0);

        const spawnCount = Math.min(emptyIndices.length, Math.random() < 0.45 ? 2 : 1);
        for (let k = 0; k < spawnCount; k++) {
          const pickIdx = Math.floor(Math.random() * emptyIndices.length);
          const slotIndex = emptyIndices.splice(pickIdx, 1)[0];
          const roll = Math.random();
          let kind: MeadowSlotKind = 'white-sheep';
          if (roll < 0.16) kind = 'wolf';
          else if (roll < 0.30) kind = 'lamb';
          else if (roll < 0.52) kind = 'black-sheep';
          next[slotIndex] = { kind, token: tokenRef.current++ };
        }
        return next;
      });
    };

    spawnTick();
    const interval = window.setInterval(spawnTick, 820);
    return () => window.clearInterval(interval);
  }, [phase]);

  const handleSlotClick = (idx: number) => {
    if (phase !== 'PLAYING') return;
    const target = slots[idx];
    if (target.kind === 'empty') return;

    setSlots((prev) => prev.map((s, i) => (i === idx ? { kind: 'empty', token: 0 } : s)));

    if (target.kind === 'white-sheep') {
      const nextScore = scoreRef.current + 10;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+10 puncte · Oiță albă adunată la stână!');
      playTone(soundOn, 587.33, 0.09, 'sine', 0.08);
    } else if (target.kind === 'black-sheep') {
      const nextScore = scoreRef.current + 20;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+20 puncte · Oiță oacheșă prinsă!');
      playTone(soundOn, 659.25, 0.1, 'sine', 0.09);
    } else if (target.kind === 'lamb') {
      const nextScore = scoreRef.current + 25;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+25 puncte · Mielușel sprinten recuperat!');
      playTone(soundOn, 783.99, 0.12, 'triangle', 0.09);
    } else if (target.kind === 'wolf') {
      playTone(soundOn, 180, 0.2, 'sawtooth', 0.07);
      setLives((prev) => {
        const nextLives = prev - 1;
        if (nextLives <= 0) {
          setFeedback('Lupul a speriat turma! Runda s-a încheiat.');
          finishRound(scoreRef.current);
          return 0;
        }
        setFeedback('Ai atins un lup! Mai ai ' + nextLives + ' vieți.');
        return nextLives;
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1C1917]/10 dark:border-white/10">
        <div>
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            Strânge turma pe plai
          </h2>
          <p className="text-base leading-[1.7] text-[#57534E] dark:text-[#B6B0A4] text-justify mt-1">
            Ajut-o pe Vitoria să adune oile rătăcite pe pășunile din Tarcău: oița albă aduce 10 puncte, cea neagră 20, mielușelul 25, dar ferește-te de lup!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums">
          <span className="text-[#8C5E1A] dark:text-[#E5C17A]">
            Scor: {score}
          </span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Timp: {timeLeft}s
          </span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">
            Vieți: {lives}/3
          </span>
          <span className="text-[#57534E] dark:text-[#A9B0BE]">
            Recordul tău: {bestScore !== null ? `${bestScore} pct` : '—'}
          </span>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#0F131C]/90 border border-[#1C1917]/12 dark:border-white/10 p-6 sm:p-8 text-center space-y-5">
          <div className="flex justify-center items-center gap-6">
            <div className="text-center">
              <MeadowEntitySvg kind="white-sheep" />
              <p className="text-xs font-semibold text-[#44403C] dark:text-[#CFC8BA] mt-1">+10 pct</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="black-sheep" />
              <p className="text-xs font-semibold text-[#44403C] dark:text-[#CFC8BA] mt-1">+20 pct</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="lamb" />
              <p className="text-xs font-semibold text-[#8C5E1A] dark:text-[#E5C17A] mt-1">+25 pct</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="wolf" />
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] mt-1">-1 viață</p>
            </div>
          </div>

          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E0B96A] dark:text-[#0B0D12] font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
          >
            Începe jocul
          </button>
        </div>
      )}

      {phase === 'PLAYING' && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#44403C] dark:text-[#DDD6C8] text-center">
            {feedback}
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {slots.map((slot, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSlotClick(idx)}
                aria-label={
                  slot.kind === 'empty'
                    ? 'Loc liber pe pășune'
                    : slot.kind === 'wolf'
                      ? 'Lup - ferește-te'
                      : 'Oiță pe pășune - apasă'
                }
                className={`h-24 sm:h-28 rounded-xl border transition-transform duration-150 active:scale-95 flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                  slot.kind === 'empty'
                    ? 'bg-[#2E5D38]/25 border-[#2E5D38]/30 dark:bg-[#1B3A24]/55 dark:border-[#3A7D4C]/35'
                    : slot.kind === 'wolf'
                      ? 'bg-[#FEE2E2]/80 border-[#DC2626]/55 dark:bg-[#3A171B]/90 dark:border-[#F87171]/60 shadow-sm hover:scale-[1.02]'
                      : 'bg-[#2D6A4F]/25 border-[#2D6A4F]/45 dark:bg-[#234E31]/80 dark:border-[#D4A853]/45 shadow-sm hover:scale-[1.02]'
                }`}
              >
                {slot.kind !== 'empty' ? (
                  <MeadowEntitySvg kind={slot.kind} />
                ) : (
                  <span className="text-xs text-[#2D6A4F]/55 dark:text-[#6EE7B7]/35 select-none">
                    ···
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'ROUND_SUMMARY' && (
        <div className="rounded-xl bg-[#F3EDE0]/90 dark:bg-[#0F131C]/90 border border-[#8C5E1A]/35 dark:border-[#D4A853]/35 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#8C5E1A] dark:text-[#D4A853] mx-auto" />
          <h3 className="text-xl font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            Runda s-a încheiat!
          </h3>
          <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8]">
            Ai adunat <strong className="text-[#8C5E1A] dark:text-[#E5C17A] tabular-nums">{score} puncte</strong> pe plaiurile din Tarcău
            {bestScore !== null ? ` (record personal: ${bestScore} puncte).` : '.'}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E0B96A] dark:text-[#0B0D12] font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Joacă din nou</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   JOC 2: PERECHI DIN BALTAGUL (Joc de memorie cu motive din roman)
   ============================================================================ */

interface MemoryCardItem {
  uid: number;
  pairId: string;
  label: string;
  note: string;
}

const MEMORY_PAIRS: { pairId: string; label: string; note: string }[] = [
  { pairId: 'baltag', label: 'Baltagul', note: 'Arma dreptății și simbolul inițierii' },
  { pairId: 'lupu', label: 'Câinele Lupu', note: 'Călăuza credincioasă până la râpă' },
  { pairId: 'turma', label: 'Turma de oi', note: 'Rostul statornic al muntenilor' },
  { pairId: 'tarcau', label: 'Munții Tarcău', note: 'Satul Măgura și casa Lipanilor' },
  { pairId: 'han', label: 'Hanul de la drum', note: 'Locul veștilor și al cercetărilor' },
  { pairId: 'crucea', label: 'Crucea Talienilor', note: 'Reperul de pe Stânișoara, aproape de râpa lui Nechifor' },
];

function createShuffledDeck(): MemoryCardItem[] {
  const doubled = [...MEMORY_PAIRS, ...MEMORY_PAIRS].map((item, idx) => ({
    uid: idx + 1,
    pairId: item.pairId,
    label: item.label,
    note: item.note,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

const MemoryCardIcon: React.FC<{ pairId: string }> = ({ pairId }) => {
  switch (pairId) {
    case 'baltag':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <line x1="16" y1="40" x2="31" y2="10" stroke="#8C5E1A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M26 11 L39 14 L35 23 L24 19 Z" fill="#D4A853" stroke="#1C1917" strokeWidth="1.2" />
        </svg>
      );
    case 'lupu':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <polygon points="15,18 19,8 23,16" fill="#78716C" />
          <polygon points="33,18 29,8 25,16" fill="#78716C" />
          <circle cx="24" cy="24" r="10" fill="#A8A29E" stroke="#44403C" strokeWidth="1.3" />
          <circle cx="20.5" cy="22" r="1.4" fill="#1C1917" />
          <circle cx="27.5" cy="22" r="1.4" fill="#1C1917" />
          <polygon points="24,29 21.5,25.5 26.5,25.5" fill="#1C1917" />
        </svg>
      );
    case 'turma':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <g fill="#FFFDF8" stroke="#44403C" strokeWidth="1.4">
            <circle cx="19" cy="25" r="6" />
            <circle cx="25" cy="22" r="7" />
            <circle cx="31" cy="25" r="6" />
          </g>
          <circle cx="35" cy="24" r="4" fill="#292524" />
        </svg>
      );
    case 'tarcau':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <polygon points="6,37 19,13 31,37" fill="#475569" />
          <polygon points="21,37 33,17 44,37" fill="#334155" />
          <polygon points="19,13 15,21 23,21" fill="#F8FAFC" />
        </svg>
      );
    case 'han':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <polygon points="8,22 24,10 40,22" fill="#9A3412" />
          <rect x="12" y="22" width="24" height="16" rx="1.5" fill="#FDE68A" stroke="#78350F" strokeWidth="1.3" />
          <rect x="21" y="28" width="6" height="10" fill="#78350F" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 mx-auto" aria-hidden="true">
          <path d="M8 40 L24 27 L40 40 Z" fill="#64748B" />
          <line x1="24" y1="8" x2="24" y2="33" stroke="#8C5E1A" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="16" y1="16" x2="32" y2="16" stroke="#8C5E1A" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
  }
};

const BaltagPairsGame: React.FC<{ soundOn: boolean }> = ({ soundOn }) => {
  const [deck, setDeck] = useState<MemoryCardItem[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [mismatchIndices, setMismatchIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [bestMoves, setBestMoves] = useState<number | null>(() => readBestScore(STORAGE_BEST_MEMORY));
  const [locked, setLocked] = useState<boolean>(false);
  const [pairFeedback, setPairFeedback] = useState<{
    tone: 'neutral' | 'match' | 'mismatch' | 'win';
    text: string;
  }>({
    tone: 'neutral',
    text: 'Pasul 1: apasă pe un cartonaș ca să îl întorci, apoi alege încă unul pentru a-i găsi perechea.',
  });

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDeck(createShuffledDeck());
    setFlippedIndices([]);
    setMismatchIndices([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
    setPairFeedback({
      tone: 'neutral',
      text: 'Cartonașele au fost amestecate. Întoarce două cartonașe pe rând ca să potrivești perechile!',
    });
    playTone(soundOn, 440, 0.1, 'triangle', 0.07);
  };

  const handleCardClick = (idx: number) => {
    if (locked) return;
    if (flippedIndices.includes(idx)) return;
    const card = deck[idx];
    if (matchedPairs.includes(card.pairId)) return;

    playTone(soundOn, 520, 0.07, 'sine', 0.06);
    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 1) {
      setPairFeedback({
        tone: 'neutral',
        text: `Ai întors „${card.label}”. Acum alege al doilea cartonaș ca să-i găsești perechea!`,
      });
      return;
    }

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = deck[firstIdx];
      const secondCard = deck[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairs, firstCard.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIndices([]);
        playTone(soundOn, 740, 0.14, 'triangle', 0.09);

        if (nextMatched.length === MEMORY_PAIRS.length) {
          setPairFeedback({
            tone: 'win',
            text: `Felicitări! Ai potrivit toate cele 6 perechi din „Baltagul” în ${nextMoves} mutări!`,
          });
          setBestMoves((prev) => {
            if (prev === null || nextMoves < prev) {
              writeBestScore(STORAGE_BEST_MEMORY, nextMoves);
              return nextMoves;
            }
            return prev;
          });
        } else {
          setPairFeedback({
            tone: 'match',
            text: `Pereche potrivită: „${firstCard.label}” — ${firstCard.note}. Rămân descoperite!`,
          });
        }
      } else {
        setLocked(true);
        setMismatchIndices([firstIdx, secondIdx]);
        setPairFeedback({
          tone: 'mismatch',
          text: `Nu se potrivesc („${firstCard.label}” și „${secondCard.label}”). Reține unde sunt — se întorc la loc într-o clipă!`,
        });
        timerRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setMismatchIndices([]);
          setLocked(false);
          setPairFeedback({
            tone: 'neutral',
            text: 'Alege alte două cartonașe pe rând pentru a găsi o pereche identică.',
          });
        }, 1400);
      }
    }
  };

  const allFound = matchedPairs.length === MEMORY_PAIRS.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#1C1917]/10 dark:border-white/10">
        <div className="space-y-1 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            Perechi din Baltagul (Joc de memorie)
          </h2>
          <p className="text-base leading-[1.7] text-[#57534E] dark:text-[#B6B0A4] text-justify">
            Ai 12 cartonașe ascunse (6 perechi de simboluri din roman). Apasă pe două cartonașe pe rând: dacă sunt identice, rămân descoperite; dacă nu se potrivesc, se întorc înapoi ca să le ții minte locul. Câștigi când găsești toate cele 6 perechi din cât mai puține mutări!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#8C5E1A] dark:text-[#E5C17A]">
            Perechi: {matchedPairs.length}/{MEMORY_PAIRS.length}
          </span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Mutări: {moves}
          </span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">
            Recordul tău: {bestMoves !== null ? `${bestMoves} mutări` : '—'}
          </span>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-xs font-semibold text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#F6F1E7] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Amestecă</span>
          </button>
        </div>
      </div>

      {/* Live status feedback */}
      <div
        role="status"
        className={`rounded-lg px-4 py-2.5 text-base leading-[1.7] font-medium border text-justify transition-colors ${
          pairFeedback.tone === 'match' || pairFeedback.tone === 'win'
            ? 'bg-[#DCFCE7]/70 border-[#16A34A]/40 text-[#14532D] dark:bg-[#132C1E]/85 dark:border-[#34D399]/40 dark:text-[#A7F3D0]'
            : pairFeedback.tone === 'mismatch'
              ? 'bg-[#FEF3C7]/85 border-[#D97706]/50 text-[#78350F] dark:bg-[#2B1F11]/85 dark:border-[#F59E0B]/45 dark:text-[#FDE68A]'
              : 'bg-[#F3EDE0] border-[#1C1917]/10 text-[#292524] dark:bg-[#0F131C] dark:border-white/10 dark:text-[#DDD6C8]'
        }`}
      >
        {pairFeedback.text}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {deck.map((card, idx) => {
          const isMatched = matchedPairs.includes(card.pairId);
          const isMismatch = mismatchIndices.includes(idx);
          const isRevealed = isMatched || flippedIndices.includes(idx);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              disabled={isRevealed}
              className={`min-h-[112px] rounded-xl p-3 border text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                isMatched
                  ? 'bg-[#DCFCE7]/75 border-[#16A34A]/50 dark:bg-[#132C1E]/85 dark:border-[#34D399]/50'
                  : isMismatch
                    ? 'bg-[#FEF3C7] border-[#D97706] dark:bg-[#2E2111] dark:border-[#F59E0B] shadow-sm'
                    : isRevealed
                      ? 'bg-white border-[#8C5E1A]/70 dark:bg-[#1B2030] dark:border-[#D4A853]/70 shadow-sm'
                      : 'bg-[#EFE8DA]/90 hover:bg-[#E7DEC9] border-[#1C1917]/15 dark:bg-[#151924] dark:hover:bg-[#1C2130] dark:border-[#D4A853]/25 cursor-pointer'
              }`}
            >
              {isRevealed ? (
                <>
                  <MemoryCardIcon pairId={card.pairId} />
                  <span className="text-sm font-bold text-[#1C1917] dark:text-[#F6F1E7] leading-tight">
                    {card.label}
                  </span>
                </>
              ) : (
                <div className="space-y-1">
                  <span className="block text-xl font-display italic text-[#8C5E1A] dark:text-[#D4A853]">
                    ?
                  </span>
                  <span className="block text-xs font-medium text-[#57534E] dark:text-[#9CA3B0]">
                    Întoarce
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {allFound && (
        <div className="rounded-xl bg-[#DCFCE7]/70 dark:bg-[#132C1E]/80 border border-[#16A34A]/45 dark:border-[#34D399]/40 p-5 text-center space-y-3">
          <p className="text-base font-bold text-[#14532D] dark:text-[#A7F3D0]">
            Bravo! Ai descoperit toate cele 6 perechi din „Baltagul” în {moves} mutări!
          </p>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E0B96A] dark:text-[#0B0D12] text-sm font-bold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Joacă din nou</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   JOC 3: CUVÂNTUL TAINIC AL MUNȚILOR (Ghicește cuvântul din roman)
   ============================================================================ */

interface WordPuzzleEntry {
  word: string;
  clue: string;
}

const WORD_PUZZLES: WordPuzzleEntry[] = [
  { word: 'BALTAG', clue: 'Unealta cu două tăișuri care dă titlul romanului și devine instrumentul dreptății.' },
  { word: 'LUPU', clue: 'Câinele credincios care nu-și părăsește stăpânul și o conduce pe Vitoria în râpă.' },
  { word: 'TARCĂU', clue: 'Munții unde se află satul Măgura, locul de plecare al Vitoriei și al lui Gheorghiță.' },
  { word: 'DORNA', clue: 'Ținutul spre care a pornit Nechifor Lipan în toamnă ca să cumpere trei sute de oi.' },
  { word: 'SABASA', clue: 'Satul de pe celălalt versant unde Vitoria îl găsește pe câinele Lupu la un gospodar.' },
  { word: 'VITORIA', clue: 'Munteanca hotărâtă și ageră care pornește pe urmele soțului dispărut.' },
  { word: 'MINODORA', clue: 'Fiica Lipanilor, trimisă de mamă la Mănăstirea Văratec înaintea drumului.' },
  { word: 'BORCA', clue: 'Localitate de pe valea Bistriței unde munteanca ia parte la un botez în drumul ei.' },
  { word: 'CRUCEA', clue: 'Satul unde Vitoria întâlnește o nuntă cu lăutari și urează mirilor belșug.' },
  { word: 'CALISTRAT', clue: 'Numele celui dintâi dintre cei doi tovarăși care l-au trădat pe Nechifor Lipan.' },
];

const RO_ALPHABET = [
  'A', 'Ă', 'Â', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Î', 'J',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'U', 'V', 'Z',
];

const MAX_WORD_MISTAKES = 6;

const SecretWordGame: React.FC<{ soundOn: boolean }> = ({ soundOn }) => {
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number | null>(() => readBestScore(STORAGE_BEST_WORDS));

  const current = WORD_PUZZLES[wordIndex];
  const letters = Array.from(current.word);

  const wrongGuesses = guessedLetters.filter((l) => !letters.includes(l));
  const mistakes = wrongGuesses.length;
  const isLost = mistakes >= MAX_WORD_MISTAKES;
  const isWon = letters.every((ch) => guessedLetters.includes(ch));

  const handleLetterPick = (letter: string) => {
    if (isWon || isLost || guessedLetters.includes(letter)) return;
    const nextGuessed = [...guessedLetters, letter];
    setGuessedLetters(nextGuessed);

    if (letters.includes(letter)) {
      playTone(soundOn, 620, 0.09, 'sine', 0.08);
      const completedNow = letters.every((ch) => nextGuessed.includes(ch));
      if (completedNow) {
        playTone(soundOn, 784, 0.16, 'triangle', 0.09);
        setStreak((prev) => {
          const nextStreak = prev + 1;
          setBestStreak((bestPrev) => {
            if (bestPrev === null || nextStreak > bestPrev) {
              writeBestScore(STORAGE_BEST_WORDS, nextStreak);
              return nextStreak;
            }
            return bestPrev;
          });
          return nextStreak;
        });
      }
    } else {
      playTone(soundOn, 230, 0.14, 'sawtooth', 0.06);
      if (mistakes + 1 >= MAX_WORD_MISTAKES) {
        setStreak(0);
      }
    }
  };

  const nextWord = () => {
    setWordIndex((prev) => (prev + 1) % WORD_PUZZLES.length);
    setGuessedLetters([]);
    playTone(soundOn, 480, 0.09, 'triangle', 0.07);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1C1917]/10 dark:border-white/10">
        <div>
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            Cuvântul tainic al munților
          </h2>
          <p className="text-base leading-[1.7] text-[#57534E] dark:text-[#B6B0A4] text-justify mt-1">
            Citește indiciul din „Baltagul” și alege literele potrivite înainte să se stingă cele 6 stele de pe cerul nopții.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums">
          <span className="text-[#8C5E1A] dark:text-[#E5C17A]">
            Cuvânt: {wordIndex + 1}/{WORD_PUZZLES.length}
          </span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Stele rămase: {MAX_WORD_MISTAKES - mistakes}/{MAX_WORD_MISTAKES}
          </span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">
            Serie: {streak} · Recordul tău: {bestStreak !== null ? `${bestStreak}` : '—'}
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#0F131C]/90 border border-[#1C1917]/12 dark:border-white/10 p-5 sm:p-6 space-y-5">
        {/* Stars indicator */}
        <div className="flex items-center justify-center gap-2" aria-label={`Stele rămase: ${MAX_WORD_MISTAKES - mistakes}`}>
          {Array.from({ length: MAX_WORD_MISTAKES }).map((_, idx) => {
            const active = idx < MAX_WORD_MISTAKES - mistakes;
            return (
              <span
                key={idx}
                className={`text-xl transition-opacity ${
                  active
                    ? 'text-[#B45309] dark:text-[#E5C17A] opacity-100'
                    : 'text-[#A8A29E] dark:text-[#475569] opacity-30'
                }`}
                aria-hidden="true"
              >
                ★
              </span>
            );
          })}
        </div>

        {/* Clue */}
        <p className="text-base leading-[1.7] font-medium text-justify text-[#1C1917] dark:text-[#F6F1E7] max-w-2xl mx-auto">
          {current.clue}
        </p>

        {/* Word slots */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2">
          {letters.map((ch, idx) => {
            const visible = isLost || guessedLetters.includes(ch);
            return (
              <span
                key={idx}
                className={`w-10 h-12 sm:w-12 sm:h-14 rounded-lg border-b-2 flex items-center justify-center text-xl sm:text-2xl font-bold transition-colors ${
                  visible
                    ? isLost && !guessedLetters.includes(ch)
                      ? 'bg-[#FEE2E2]/80 border-[#DC2626] text-[#991B1B] dark:bg-[#3B171B] dark:border-[#F87171] dark:text-[#FCA5A5]'
                      : 'bg-white border-[#8C5E1A] text-[#1C1917] dark:bg-[#1B2030] dark:border-[#D4A853] dark:text-[#F6F1E7]'
                    : 'bg-[#FBF8F1]/60 border-[#1C1917]/30 text-transparent dark:bg-[#161A24] dark:border-white/25'
                }`}
              >
                {visible ? ch : '_'}
              </span>
            );
          })}
        </div>

        {/* Result message or keyboard */}
        {isWon || isLost ? (
          <div className="text-center space-y-3 pt-2">
            <p
              className={`text-base font-bold ${
                isWon
                  ? 'text-[#15803D] dark:text-[#6EE7B7]'
                  : 'text-[#B91C1C] dark:text-[#FCA5A5]'
              }`}
            >
              {isWon
                ? `Minunat! Ai descoperit cuvântul „${current.word}”!`
                : `Stelele s-au stins! Cuvântul era „${current.word}”.`}
            </p>
            <button
              type="button"
              onClick={nextWord}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E0B96A] dark:text-[#0B0D12] text-sm font-bold transition-colors"
            >
              <span>Următorul cuvânt</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-2xl mx-auto">
            {RO_ALPHABET.map((letter) => {
              const picked = guessedLetters.includes(letter);
              const hit = picked && letters.includes(letter);
              const miss = picked && !letters.includes(letter);

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={picked}
                  onClick={() => handleLetterPick(letter)}
                  className={`min-w-[40px] h-11 px-2.5 rounded-lg border text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                    hit
                      ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D] dark:bg-[#132C1E] dark:border-[#34D399] dark:text-[#A7F3D0]'
                      : miss
                        ? 'bg-[#FEE2E2]/70 border-[#DC2626]/40 text-[#991B1B]/60 dark:bg-[#2E161A] dark:border-[#F87171]/35 dark:text-[#FCA5A5]/50'
                        : 'bg-[#FBF8F1] hover:bg-white border-[#1C1917]/15 text-[#1C1917] dark:bg-[#181C27] dark:hover:bg-[#212736] dark:border-white/15 dark:text-[#F6F1E7]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   SECȚIUNEA PRINCIPALĂ: 6. JOCURI TEMATICE
   ============================================================================ */

const GAME_SUB_BUTTONS: { id: GameSubId; label: string }[] = [
  { id: 'turma', label: 'Strânge turma pe plai' },
  { id: 'perechi', label: 'Perechi din Baltagul' },
  { id: 'cuvinte', label: 'Cuvântul tainic' },
];

interface GamesSectionProps {
  activeGame: GameSubId | null;
  onSelectGame: (game: GameSubId | null) => void;
}

export const GamesSection: React.FC<GamesSectionProps> = ({
  activeGame,
  onSelectGame,
}) => {
  const [soundOn, setSoundOn] = useState<boolean>(true);

  if (!activeGame) {
    return (
      <section aria-label="Jocuri tematice" className="space-y-8">
        <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
          Jocuri tematice
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GAME_SUB_BUTTONS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectGame(tab.id)}
              className="group relative w-full min-h-[52px] rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-sm sm:text-base font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] leading-snug break-words transition-colors">
                {tab.label}
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectGame(null)}
          className="group inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-sm font-semibold text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#EAE4D7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
        >
          <ArrowLeft className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] group-hover:-translate-x-0.5 transition-transform shrink-0" />
          <span>Jocuri tematice</span>
        </button>

        <button
          type="button"
          onClick={() => setSoundOn((prev) => !prev)}
          aria-pressed={soundOn}
          className="inline-flex items-center justify-center text-center gap-2 px-3.5 py-2 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/15 text-sm font-semibold text-[#292524] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#DDD6C8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
        >
          {soundOn ? (
            <Volume2 className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#78716C] dark:text-[#9CA3B0]" />
          )}
          <span>{soundOn ? 'Sunet pornit' : 'Sunet oprit'}</span>
        </button>
      </div>

      <section className="rounded-xl bg-[#FBF8F1]/95 dark:bg-[#13161E]/90 border border-[#1C1917]/12 dark:border-white/10 p-5 sm:p-7">
        {activeGame === 'turma' && <HerdCollectorGame soundOn={soundOn} />}
        {activeGame === 'perechi' && <BaltagPairsGame soundOn={soundOn} />}
        {activeGame === 'cuvinte' && <SecretWordGame soundOn={soundOn} />}
      </section>
    </div>
  );
};
