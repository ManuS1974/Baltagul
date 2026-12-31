import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { GameSubId } from '../types';
import { DictText } from './DictionaryText';

const STORAGE_BEST_BALTAG = 'baltagul_game_best_baltag';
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
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
   DESENE PENTRU CASETELE DE SELECTARE A JOCURILOR
   ============================================================================ */

const GameCardIllustration: React.FC<{ id: GameSubId }> = ({ id }) => {
  if (id === 'baltag') {
    return (
      <svg viewBox="0 0 88 58" className="w-20 h-14 mx-auto" aria-hidden="true">
        {/* Shepherd crouching slightly */}
        <path d="M22 50 C22 39, 38 39, 38 50 Z" fill="#FBF8F1" stroke="#44403C" strokeWidth="1.5" />
        <rect x="24" y="42" width="12" height="3.5" rx="1" fill="#8C5E1A" />
        <circle cx="30" cy="34" r="5.5" fill="#FDE68A" stroke="#44403C" strokeWidth="1.4" />
        {/* Tall wool caciula */}
        <path d="M24 31 C24 22, 36 22, 36 31 Z" fill="#292524" stroke="#D4A853" strokeWidth="1.2" />
        {/* Motion dodge arrows */}
        <path d="M12 39 L17 39 M12 39 L14.5 36.5 M12 39 L14.5 41.5" stroke="#8C5E1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Floating spinning baltag */}
        <g transform="translate(58, 22) rotate(-24)">
          <rect x="-1.8" y="-14" width="3.6" height="28" rx="1.5" fill="#8C5E1A" stroke="#1C1917" strokeWidth="1" />
          <path d="M1.8 -12 L15 -14 C16 -8 15 -3 11 -1 L1.8 -3 Z" fill="#E2E8F0" stroke="#1C1917" strokeWidth="1.2" />
          <path d="M-1.8 -10 L-7 -8 L-1.8 -6" fill="#CBD5E1" stroke="#1C1917" strokeWidth="1" />
        </g>
        <path d="M44 12 Q56 6 68 12" fill="none" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="3 2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'turma') {
    return (
      <svg viewBox="0 0 88 58" className="w-20 h-14 mx-auto" aria-hidden="true">
        <path d="M6 48 Q44 34 82 48 L82 54 L6 54 Z" fill="#2D6A4F" fillOpacity="0.28" />
        {/* White sheep */}
        <g transform="translate(12, 18)">
          <circle cx="12" cy="14" r="6" fill="#FFFDF8" stroke="#44403C" strokeWidth="1.3" />
          <circle cx="18" cy="12" r="7" fill="#FFFDF8" stroke="#44403C" strokeWidth="1.3" />
          <circle cx="24" cy="14" r="6" fill="#FFFDF8" stroke="#44403C" strokeWidth="1.3" />
          <ellipse cx="29" cy="14" rx="4.5" ry="3.8" fill="#2E2A26" stroke="#D4A853" strokeWidth="0.9" />
          <line x1="13" y1="20" x2="13" y2="26" stroke="#44403C" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="23" y1="20" x2="23" y2="26" stroke="#44403C" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        {/* Black sheep */}
        <g transform="translate(44, 22)">
          <circle cx="10" cy="12" r="5" fill="#1F2937" stroke="#E5C17A" strokeWidth="1.2" />
          <circle cx="16" cy="10.5" r="5.8" fill="#1F2937" stroke="#E5C17A" strokeWidth="1.2" />
          <circle cx="21" cy="12" r="5" fill="#1F2937" stroke="#E5C17A" strokeWidth="1.2" />
          <ellipse cx="25" cy="12" rx="3.8" ry="3" fill="#111827" stroke="#D4A853" strokeWidth="0.9" />
          <line x1="11" y1="17" x2="11" y2="22" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="20" y1="17" x2="20" y2="22" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (id === 'perechi') {
    return (
      <svg viewBox="0 0 88 58" className="w-20 h-14 mx-auto" aria-hidden="true">
        <g transform="translate(17, 10) rotate(-8)">
          <rect x="0" y="0" width="24" height="34" rx="4" fill="#FBF8F1" stroke="#1D4ED8" strokeWidth="1.5" />
          <polygon points="4,24 12,11 20,24" fill="#64748B" />
          <polygon points="12,11 9.5,15.5 14.5,15.5" fill="#FFFFFF" />
        </g>
        <g transform="translate(46, 12) rotate(7)">
          <rect x="0" y="0" width="24" height="34" rx="4" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.5" />
          <line x1="8" y1="26" x2="16" y2="9" stroke="#7C4A21" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 10 L21 12 L18 17 L12 15 Z" fill="#94A3B8" stroke="#1C1917" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 58" className="w-20 h-14 mx-auto" aria-hidden="true">
      {/* Three glowing stars */}
      <text x="22" y="16" fontSize="11" fill="#60A5FA" textAnchor="middle">★</text>
      <text x="44" y="13" fontSize="13" fill="#1D4ED8" textAnchor="middle">★</text>
      <text x="66" y="16" fontSize="11" fill="#60A5FA" textAnchor="middle">★</text>
      {/* Letter tiles */}
      <rect x="13" y="24" width="18" height="22" rx="3.5" fill="#FBF8F1" stroke="#1D4ED8" strokeWidth="1.4" />
      <text x="22" y="39" fontSize="12" fontWeight="bold" fill="#1C1917" textAnchor="middle">B</text>
      <rect x="35" y="24" width="18" height="22" rx="3.5" fill="#FBF8F1" stroke="#1D4ED8" strokeWidth="1.4" />
      <text x="44" y="39" fontSize="12" fontWeight="bold" fill="#1C1917" textAnchor="middle">A</text>
      <rect x="57" y="24" width="18" height="22" rx="3.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="66" y="39" fontSize="12" fontWeight="bold" fill="#1D4ED8" textAnchor="middle">?</text>
    </svg>
  );
};

/* ============================================================================
   JOC 1 (NOU): FEREȘTE-ȚI CĂCIULA DE BALTAG!
   (Ciobanul se ferește de baltagul flotant; la lovire își pierde capul și 1 viață din 5)
   ============================================================================ */

const DODGE_WIDTH = 640;
const DODGE_HEIGHT = 320;
const GROUND_Y = 274;
const SHEPHERD_HALF_W = 22;
const EDGE_DANGER_X = 38;
const MAX_DODGE_LIVES = 5;

function pickNonCentralSpawnX(excludeSide?: 'left' | 'right'): number {
  const side = excludeSide
    ? excludeSide === 'left'
      ? 'right'
      : 'left'
    : Math.random() < 0.5
      ? 'left'
      : 'right';
  return side === 'left'
    ? Math.round(115 + Math.random() * 95)
    : Math.round(430 + Math.random() * 95);
}

interface DodgeState {
  shepherdX: number;
  shepherdFacing: -1 | 1;
  axeX: number;
  axeY: number;
  axeVx: number;
  axeVy: number;
  axeAngle: number;
  axeSpin: number;
  wavePhase: number;
  headlessTimer: number;
  edgeOutTimer: number;
  edgeOutSide: -1 | 0 | 1;
  invulnTimer: number;
  headPopX: number;
  headPopY: number;
  headPopVx: number;
  headPopVy: number;
  score: number;
  scoreCarry: number;
  elapsed: number;
  dodges: number;
  lives: number;
  axeWasLow: boolean;
}

function createInitialDodgeState(): DodgeState {
  const shepherdX = pickNonCentralSpawnX();
  const shepherdOnLeft = shepherdX < DODGE_WIDTH / 2;
  const axeX = shepherdOnLeft
    ? Math.round(500 + Math.random() * 45)
    : Math.round(95 + Math.random() * 45);
  const axeVxMag = 225 + Math.round(Math.random() * 35);
  const axeVyMag = 155 + Math.round(Math.random() * 25);

  return {
    shepherdX,
    shepherdFacing: shepherdOnLeft ? 1 : -1,
    axeX,
    axeY: 62 + Math.round(Math.random() * 24),
    axeVx: shepherdOnLeft ? -axeVxMag : axeVxMag,
    axeVy: axeVyMag,
    axeAngle: 0,
    axeSpin: 320,
    wavePhase: Math.random() * Math.PI * 2,
    headlessTimer: 0,
    edgeOutTimer: 0,
    edgeOutSide: 0,
    invulnTimer: 1.0,
    headPopX: shepherdX,
    headPopY: GROUND_Y - 56,
    headPopVx: 95,
    headPopVy: -220,
    score: 0,
    scoreCarry: 0,
    elapsed: 0,
    dodges: 0,
    lives: MAX_DODGE_LIVES,
    axeWasLow: false,
  };
}

interface GameControlProps {
  soundOn: boolean;
  onRunningChange: (running: boolean) => void;
  isPaused: boolean;
  showIntermediateScore: boolean;
  onPauseToIntermediateScore: () => void;
  onResume: () => void;
}

const IntermediateScoreCard: React.FC<{
  score: number;
  detail?: string;
  onResume: () => void;
  onNewRound: () => void;
}> = ({ score, detail, onResume, onNewRound }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    cardRef.current?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  }, []);

  return (
    <div
      ref={cardRef}
      role="status"
      className="scroll-mt-20 rounded-xl bg-[#EFF6FF] dark:bg-[#1B2438] border border-[#1D4ED8]/45 dark:border-[#60A5FA]/55 p-4 flex flex-wrap items-center justify-center sm:justify-between gap-3"
    >
      <div className="text-center sm:text-left space-y-0.5">
        <p className="font-mono-num text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F6F1E7]">
          Punctaj intermediar:{' '}
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">{score} p</span>
        </p>
        {detail && (
          <p className="font-mono-num text-xs sm:text-sm text-[#44403C] dark:text-[#D8DEE8]">
            {detail}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onResume}
          className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
        >
          Continui
        </button>
        <button
          type="button"
          onClick={onNewRound}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/15 text-[#1C1917] dark:bg-[#24304A] dark:hover:bg-[#2C3A57] dark:border-white/30 dark:text-[#F6F1E7] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span>Altă rundă</span>
        </button>
      </div>
    </div>
  );
};

const BaltagDodgeGame: React.FC<GameControlProps> = ({
  soundOn,
  onRunningChange,
  isPaused,
  showIntermediateScore,
  onPauseToIntermediateScore,
  onResume,
}) => {
  const [phase, setPhase] = useState<'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY'>('TITLE_MENU');
  const [bestScore, setBestScore] = useState<number | null>(() => readBestScore(STORAGE_BEST_BALTAG));
  const [hud, setHud] = useState<{
    score: number;
    lives: number;
    elapsed: number;
    dodges: number;
  }>({
    score: 0,
    lives: MAX_DODGE_LIVES,
    elapsed: 0,
    dodges: 0,
  });
  const [statusMessage, setStatusMessage] = useState<string>(
    'Apasă „Începe jocul” și ferește ciobanul de baltagul plutitor!'
  );
  const [renderState, setRenderState] = useState<DodgeState>(() => createInitialDodgeState());

  const stateRef = useRef<DodgeState>(createInitialDodgeState());
  const svgRef = useRef<SVGSVGElement | null>(null);
  const finishTimeoutRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragPointerIdRef = useRef<number | null>(null);
  const dragOffsetXRef = useRef<number>(0);
  const soundRef = useRef<boolean>(soundOn);
  const phaseRef = useRef(phase);
  const isPausedRef = useRef<boolean>(isPaused);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    phaseRef.current = phase;
    onRunningChange(phase === 'PLAYING' && !showIntermediateScore);
  }, [phase, showIntermediateScore, onRunningChange]);

  useEffect(() => {
    return () => {
      if (finishTimeoutRef.current !== null) window.clearTimeout(finishTimeoutRef.current);
      onRunningChange(false);
    };
  }, [onRunningChange]);

  const stopDragging = useCallback((pointerId?: number) => {
    if (
      pointerId !== undefined &&
      dragPointerIdRef.current !== null &&
      pointerId !== dragPointerIdRef.current
    ) {
      return;
    }
    isDraggingRef.current = false;
    dragPointerIdRef.current = null;
  }, []);

  const finishRound = useCallback(
    (finalScore: number) => {
      if (finishTimeoutRef.current !== null) {
        window.clearTimeout(finishTimeoutRef.current);
        finishTimeoutRef.current = null;
      }
      stopDragging();
      setPhase('ROUND_SUMMARY');
      setBestScore((prev) => {
        if (prev === null || finalScore > prev) {
          writeBestScore(STORAGE_BEST_BALTAG, finalScore);
          return finalScore;
        }
        return prev;
      });
      playTone(soundRef.current, 330, 0.22, 'triangle', 0.09);
    },
    [stopDragging]
  );

  const applyShepherdDrag = useCallback(
    (rawTargetX: number, pointerId?: number) => {
      const st = stateRef.current;
      if (st.headlessTimer > 0 || st.edgeOutTimer > 0 || st.lives <= 0) {
        stopDragging(pointerId);
        return;
      }

      // If dragged to the left or right boundary, the shepherd disappears and loses 1 life
      if (rawTargetX <= EDGE_DANGER_X || rawTargetX >= DODGE_WIDTH - EDGE_DANGER_X) {
        stopDragging(pointerId);
        st.lives -= 1;
        st.edgeOutSide = rawTargetX <= EDGE_DANGER_X ? -1 : 1;
        st.edgeOutTimer = 0.95;
        st.invulnTimer = 2.1;
        st.shepherdX = rawTargetX <= EDGE_DANGER_X ? EDGE_DANGER_X : DODGE_WIDTH - EDGE_DANGER_X;
        playTone(soundRef.current, 145, 0.24, 'sawtooth', 0.09);

        setRenderState({ ...st });
        setHud({
          score: st.score,
          lives: Math.max(0, st.lives),
          elapsed: Math.floor(st.elapsed),
          dodges: st.dodges,
        });

        if (st.lives <= 0) {
          setStatusMessage('Ai trecut de marginea pășunii pentru a cincea oară! Runda s-a încheiat.');
          if (finishTimeoutRef.current !== null) window.clearTimeout(finishTimeoutRef.current);
          finishTimeoutRef.current = window.setTimeout(() => {
            finishRound(stateRef.current.score);
          }, 850);
        } else {
          setStatusMessage(
            `Margine atinsă! Ciobanul a dispărut și a pierdut 1 viață. Mai ai ${st.lives} ${
              st.lives === 1 ? 'viață' : 'vieți'
            } din ${MAX_DODGE_LIVES}.`
          );
        }
        return;
      }

      const delta = rawTargetX - st.shepherdX;
      if (delta < -0.5) st.shepherdFacing = -1;
      else if (delta > 0.5) st.shepherdFacing = 1;
      st.shepherdX = rawTargetX;
    },
    [stopDragging, finishRound]
  );

  const startGame = () => {
    if (finishTimeoutRef.current !== null) {
      window.clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
    onResume();
    const fresh = createInitialDodgeState();
    stateRef.current = fresh;
    stopDragging();
    setRenderState({ ...fresh });
    setHud({
      score: 0,
      lives: MAX_DODGE_LIVES,
      elapsed: 0,
      dodges: 0,
    });
    setStatusMessage('Pune cursorul sau degetul pe cioban și ferește-te și de margini!');
    setPhase('PLAYING');
    playTone(soundRef.current, 493.88, 0.12, 'triangle', 0.08);
  };

  // Sync exact frozen score/time when paused and cancel any active drag
  useEffect(() => {
    if (!isPaused) return;
    stopDragging();
    const st = stateRef.current;
    setHud({
      score: st.score,
      lives: st.lives,
      elapsed: Math.floor(st.elapsed),
      dodges: st.dodges,
    });
    setRenderState({ ...st });
  }, [isPaused, stopDragging]);

  // Stop dragging immediately if pointer is released anywhere or window loses focus,
  // and track global pointermove/touchmove so mobile WebViews never lose the drag
  useEffect(() => {
    const mapClientToArena = (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return null;
      const ctm = svg.getScreenCTM();
      if (ctm) {
        try {
          const pt = svg.createSVGPoint();
          pt.x = clientX;
          pt.y = clientY;
          const local = pt.matrixTransform(ctm.inverse());
          return { x: local.x, y: local.y };
        } catch {
          // fallback below
        }
      }
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: ((clientX - rect.left) / rect.width) * DODGE_WIDTH,
        y: ((clientY - rect.top) / rect.height) * DODGE_HEIGHT,
      };
    };

    const onGlobalPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || phaseRef.current !== 'PLAYING' || isPausedRef.current) return;
      if (dragPointerIdRef.current !== null && e.pointerId !== dragPointerIdRef.current) return;
      const pt = mapClientToArena(e.clientX, e.clientY);
      if (!pt) return;
      applyShepherdDrag(pt.x + dragOffsetXRef.current, e.pointerId);
    };

    const onGlobalTouchMove = (e: TouchEvent) => {
      if (isDraggingRef.current && e.cancelable) {
        e.preventDefault();
      }
    };

    const onGlobalPointerUp = (e: PointerEvent) => stopDragging(e.pointerId);
    const onWindowBlur = () => stopDragging();
    window.addEventListener('pointermove', onGlobalPointerMove);
    window.addEventListener('touchmove', onGlobalTouchMove, { passive: false });
    window.addEventListener('pointerup', onGlobalPointerUp);
    window.addEventListener('pointercancel', onGlobalPointerUp);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      window.removeEventListener('pointermove', onGlobalPointerMove);
      window.removeEventListener('touchmove', onGlobalTouchMove);
      window.removeEventListener('pointerup', onGlobalPointerUp);
      window.removeEventListener('pointercancel', onGlobalPointerUp);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [stopDragging, applyShepherdDrag]);

  // Main animation loop (freezes cleanly when paused, preserving score & elapsed time)
  useEffect(() => {
    if (phase !== 'PLAYING' || isPaused) return;

    let rafId = 0;
    let lastTs = performance.now();
    let hudTick = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const st = stateRef.current;

      st.elapsed += dt;
      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - dt);

      // Edge disappearance respawn timer
      if (st.edgeOutTimer > 0) {
        st.edgeOutTimer = Math.max(0, st.edgeOutTimer - dt);
        if (st.edgeOutTimer === 0 && st.lives > 0) {
          const respawnSide = st.edgeOutSide === -1 ? 'left' : 'right';
          st.shepherdX = pickNonCentralSpawnX(respawnSide);
          st.shepherdFacing = st.shepherdX < DODGE_WIDTH / 2 ? 1 : -1;
          st.edgeOutSide = 0;
          setStatusMessage('Ciobanul a revenit pe pășune. Ferește-te de baltag și de margini!');
        }
      }

      // Headless stun physics (shepherd moves strictly via active drag on the shepherd figure)
      if (st.headlessTimer > 0) {
        st.headlessTimer = Math.max(0, st.headlessTimer - dt);
        st.headPopX += st.headPopVx * dt;
        st.headPopY += st.headPopVy * dt;
        st.headPopVy += 560 * dt;
        if (st.headPopY > GROUND_Y - 12) {
          st.headPopY = GROUND_Y - 12;
          st.headPopVy = -Math.abs(st.headPopVy) * 0.45;
        }
      }

      // Gradually ramp baltag speed with time (increased difficulty)
      const speedScale = 1 + Math.min(1.45, st.elapsed * 0.038);
      st.wavePhase += dt * (3.1 + Math.min(2.0, st.elapsed * 0.04));

      st.axeX += st.axeVx * speedScale * dt;
      st.axeY += (st.axeVy * speedScale + Math.sin(st.wavePhase) * 120) * dt;
      st.axeAngle = (st.axeAngle + st.axeSpin * speedScale * dt) % 360;

      // Wall bounces
      if (st.axeX < 28) {
        st.axeX = 28;
        st.axeVx = Math.abs(st.axeVx);
      } else if (st.axeX > DODGE_WIDTH - 28) {
        st.axeX = DODGE_WIDTH - 28;
        st.axeVx = -Math.abs(st.axeVx);
      }

      if (st.axeY < 32) {
        st.axeY = 32;
        st.axeVy = Math.abs(st.axeVy);
      } else if (st.axeY > GROUND_Y - 22) {
        st.axeY = GROUND_Y - 22;
        st.axeVy = -Math.abs(st.axeVy);
      }

      // Track swoop dodges (+25 bonus when baltag rises out of shepherd height zone cleanly)
      const inLowZone = st.axeY > GROUND_Y - 90;
      if (inLowZone) {
        st.axeWasLow = true;
      } else if (st.axeWasLow) {
        st.axeWasLow = false;
        if (st.headlessTimer <= 0 && st.edgeOutTimer <= 0) {
          st.dodges += 1;
          st.score += 25;
          playTone(soundRef.current, 660, 0.07, 'sine', 0.05);
        }
      }

      // Survival points (+10 per second)
      if (st.headlessTimer <= 0 && st.edgeOutTimer <= 0 && st.lives > 0) {
        st.scoreCarry += 10 * dt;
        if (st.scoreCarry >= 1) {
          const whole = Math.floor(st.scoreCarry);
          st.score += whole;
          st.scoreCarry -= whole;
        }
      }

      // Collision check against shepherd torso + head
      const shepherdCenterY = GROUND_Y - 38;
      const dx = Math.abs(st.axeX - st.shepherdX);
      const dy = Math.abs(st.axeY - shepherdCenterY);
      const hitDetected = dx < SHEPHERD_HALF_W + 15 && dy < 35;

      if (
        hitDetected &&
        st.invulnTimer <= 0 &&
        st.headlessTimer <= 0 &&
        st.edgeOutTimer <= 0 &&
        st.lives > 0
      ) {
        stopDragging();
        st.lives -= 1;
        st.headlessTimer = 1.15;
        st.invulnTimer = 2.1;
        st.headPopX = st.shepherdX;
        st.headPopY = GROUND_Y - 62;
        st.headPopVx = st.axeVx >= 0 ? 110 : -110;
        st.headPopVy = -260;

        // Bounce baltag up away from shepherd
        st.axeVy = -Math.abs(st.axeVy) - 65;
        st.axeY = Math.min(st.axeY, GROUND_Y - 96);

        playTone(soundRef.current, 165, 0.24, 'sawtooth', 0.08);

        if (st.lives <= 0) {
          setStatusMessage('Văleu, a sărit căciula pentru a cincea oară! Runda s-a încheiat.');
          setRenderState({ ...st });
          setHud({
            score: st.score,
            lives: 0,
            elapsed: Math.floor(st.elapsed),
            dodges: st.dodges,
          });
          if (finishTimeoutRef.current !== null) window.clearTimeout(finishTimeoutRef.current);
          finishTimeoutRef.current = window.setTimeout(() => {
            finishRound(stateRef.current.score);
          }, 850);
          return;
        } else {
          setStatusMessage(
            `Au! Ciobanul și-a pierdut capul! Mai ai ${st.lives} ${
              st.lives === 1 ? 'viață' : 'vieți'
            } din ${MAX_DODGE_LIVES}.`
          );
        }
      }

      setRenderState({ ...st });
      hudTick += dt;
      if (hudTick >= 0.12) {
        hudTick = 0;
        setHud({
          score: st.score,
          lives: st.lives,
          elapsed: Math.floor(st.elapsed),
          dodges: st.dodges,
        });
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, isPaused, finishRound]);

  const clientToArena = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (ctm) {
      try {
        const pt = svg.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        const local = pt.matrixTransform(ctm.inverse());
        return { x: local.x, y: local.y };
      } catch {
        // fallback below
      }
    }
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * DODGE_WIDTH,
      y: ((clientY - rect.top) / rect.height) * DODGE_HEIGHT,
    };
  };

  const handleArenaPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (phaseRef.current !== 'PLAYING' || isPausedRef.current) return;
    const st = stateRef.current;
    if (st.headlessTimer > 0 || st.edgeOutTimer > 0 || st.lives <= 0) return;

    const pt = clientToArena(e.clientX, e.clientY);
    if (!pt) return;

    // Wider hit-box on touch phones so thumb dragging catches the shepherd reliably
    const hitHalfW = e.pointerType === 'touch' ? 60 : 44;
    const onShepherdX = Math.abs(pt.x - st.shepherdX) <= hitHalfW;
    const onShepherdY = pt.y >= GROUND_Y - 110 && pt.y <= GROUND_Y + 28;
    if (!onShepherdX || !onShepherdY) return;

    e.preventDefault();
    isDraggingRef.current = true;
    dragPointerIdRef.current = e.pointerId;
    dragOffsetXRef.current = st.shepherdX - pt.x;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
  };

  const handleArenaPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDraggingRef.current || phaseRef.current !== 'PLAYING' || isPausedRef.current) return;
    if (dragPointerIdRef.current !== null && e.pointerId !== dragPointerIdRef.current) return;
    const pt = clientToArena(e.clientX, e.clientY);
    if (!pt) return;
    applyShepherdDrag(pt.x + dragOffsetXRef.current, e.pointerId);
  };

  const handleArenaPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    stopDragging(e.pointerId);
  };

  const st = renderState;
  const isHeadless = st.headlessTimer > 0;
  const isEdgeOut = st.edgeOutTimer > 0;
  const isBlinking = st.invulnTimer > 0 && !isHeadless && !isEdgeOut;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/25">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Ferește-ți căciula de baltag!
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#E5E0D5] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Ferește ciobanul din calea baltagului flotant glisând direct cu cursorul sau cu degetul pus pe el; mișcarea se oprește imediat ce ridici mâna. Dacă baltagul îl lovește ori îl tragi până la limita din stânga sau dreapta, ciobanul dispare și pierde 1 viață din 5!
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Primești <strong>+10 p</strong> pentru fiecare secundă de supraviețuire și{' '}
              <strong>+25 p bonus</strong> de fiecare dată când baltagul coboară și îl ratează la mustață.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {hud.score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">Timp: {hud.elapsed}s</span>
          <span className="text-[#B91C1C] dark:text-[#FCA5A5]">
            Vieți: {hud.lives}/{MAX_DODGE_LIVES}
          </span>
          <span className="text-[#57534E] dark:text-[#D8DEE8]">
            Record: {bestScore !== null ? `${bestScore} p` : '—'}
          </span>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#172033]/90 border border-[#1C1917]/12 dark:border-white/25 p-6 sm:p-8 text-center space-y-5">
          <GameCardIllustration id="baltag" />
          <p className="text-base font-medium text-[#292524] dark:text-[#DDD6C8] max-w-lg mx-auto">
            Ai <strong>5 vieți</strong>. Ține-ți căciula pe cap cât mai mult timp în fața baltagului zburător!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            Începe jocul
          </button>
        </div>
      )}

      {phase === 'PLAYING' && (
        <div className="space-y-3.5">
          {showIntermediateScore && (
            <IntermediateScoreCard
              score={hud.score}
              detail={`Timp: ${hud.elapsed}s · Vieți: ${hud.lives}/${MAX_DODGE_LIVES}`}
              onResume={onResume}
              onNewRound={startGame}
            />
          )}

          {/* Lives & live message */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1.5" aria-label={`Vieți rămase: ${hud.lives} din ${MAX_DODGE_LIVES}`}>
              {Array.from({ length: MAX_DODGE_LIVES }).map((_, idx) => {
                const alive = idx < hud.lives;
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full border text-sm transition-opacity ${
                      alive
                        ? 'bg-[#FEE2E2] border-[#DC2626]/40 text-[#B91C1C] dark:bg-[#3A171B] dark:border-[#F87171]/45 dark:text-[#FCA5A5]'
                        : 'bg-[#E7E5E4]/50 border-transparent text-[#A8A29E] opacity-35 dark:bg-[#1E2332]'
                    }`}
                    aria-hidden="true"
                  >
                    ♥
                  </span>
                );
              })}
            </div>

            <p className="text-sm font-medium text-[#44403C] dark:text-[#DDD6C8] text-center flex-1">
              {statusMessage}
            </p>
          </div>

          {/* Interactive SVG Arena — touch-none on both wrapper & SVG for optimal phone dragging */}
          <div className="relative rounded-xl overflow-hidden border border-[#1D4ED8]/35 dark:border-[#60A5FA]/50 bg-gradient-to-b from-[#E7EEF7] via-[#F4EFE3] to-[#C8DEC4] dark:from-[#0C1222] dark:via-[#121A2E] dark:to-[#183324] shadow-inner select-none touch-none">
            {!showIntermediateScore && (
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className="fixed top-14 sm:top-16 right-3 sm:right-6 z-40 flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={onPauseToIntermediateScore}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FBF8F1]/98 hover:bg-white border border-[#1D4ED8]/45 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#1E293B]/98 dark:hover:bg-[#2B3A52] dark:border-[#60A5FA]/65 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
                >
                  Oprește runda
                </button>
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE8DA]/98 hover:bg-[#E5DEC9] border border-[#1C1917]/20 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#24304A]/98 dark:hover:bg-[#2C3A57] dark:border-white/35 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>Altă rundă</span>
                </button>
              </div>
            )}
            <svg
              ref={svgRef}
              viewBox={`0 0 ${DODGE_WIDTH} ${DODGE_HEIGHT}`}
              className="w-full h-auto block touch-none select-none"
              onPointerDown={handleArenaPointerDown}
              onPointerMove={handleArenaPointerMove}
              onPointerUp={handleArenaPointerUp}
              onPointerCancel={handleArenaPointerUp}
              role="img"
              aria-label="Teren de joc: ciobanul ferește baltagul flotant"
            >
              {/* Distant mountain silhouettes */}
              <polygon
                points="0,274 95,148 195,246 310,126 445,250 555,140 640,248 640,274"
                className="fill-[#CBD5E1]/65 dark:fill-[#1B253A]/85"
              />
              <polygon
                points="310,126 286,158 334,158"
                className="fill-white/75 dark:fill-[#E2E8F0]/20"
              />
              {/* Pasture ground */}
              <rect
                x="0"
                y={GROUND_Y}
                width={DODGE_WIDTH}
                height={DODGE_HEIGHT - GROUND_Y}
                className="fill-[#4E8C5B] dark:fill-[#214B30]"
              />
              <line
                x1="0"
                y1={GROUND_Y}
                x2={DODGE_WIDTH}
                y2={GROUND_Y}
                className="stroke-[#2D6A4F] dark:stroke-[#6EE7B7]/40"
                strokeWidth="2"
              />

              {/* Dangerous left/right cliff boundary markers */}
              <rect x="0" y="0" width={EDGE_DANGER_X} height={DODGE_HEIGHT} className="fill-[#DC2626]/12 dark:fill-[#EF4444]/18" />
              <rect x={DODGE_WIDTH - EDGE_DANGER_X} y="0" width={EDGE_DANGER_X} height={DODGE_HEIGHT} className="fill-[#DC2626]/12 dark:fill-[#EF4444]/18" />
              <line
                x1={EDGE_DANGER_X}
                y1="0"
                x2={EDGE_DANGER_X}
                y2={DODGE_HEIGHT}
                strokeDasharray="6 6"
                strokeWidth="2"
                className="stroke-[#DC2626]/55 dark:stroke-[#F87171]/65"
              />
              <line
                x1={DODGE_WIDTH - EDGE_DANGER_X}
                y1="0"
                x2={DODGE_WIDTH - EDGE_DANGER_X}
                y2={DODGE_HEIGHT}
                strokeDasharray="6 6"
                strokeWidth="2"
                className="stroke-[#DC2626]/55 dark:stroke-[#F87171]/65"
              />

              {/* Shepherd Character — drag directly on shepherd to move left/right */}
              {!isEdgeOut && (
              <g
                transform={`translate(${st.shepherdX}, ${GROUND_Y})`}
                opacity={isBlinking ? 0.6 : 1}
                className="cursor-grab active:cursor-grabbing"
              >
                {/* Boots */}
                <ellipse cx="-8" cy="-3" rx="6" ry="3.5" fill="#1C1917" />
                <ellipse cx="8" cy="-3" rx="6" ry="3.5" fill="#1C1917" />
                {/* Trousers */}
                <line x1="-7" y1="-20" x2="-8" y2="-5" stroke="#44403C" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="7" y1="-20" x2="8" y2="-5" stroke="#44403C" strokeWidth="5.5" strokeLinecap="round" />
                {/* Traditional white shirt / cojoc */}
                <path
                  d="M-15 -18 L-12 -46 L12 -46 L15 -18 Z"
                  fill="#FFFDF8"
                  stroke="#44403C"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Sheepskin vest & leather belt */}
                <path d="M-12 -46 L-5 -46 L-5 -25 L-13 -25 Z" fill="#8C5E1A" opacity="0.85" />
                <path d="M12 -46 L5 -46 L5 -25 L13 -25 Z" fill="#8C5E1A" opacity="0.85" />
                <rect x="-13.5" y="-26" width="27" height="5" rx="1.5" fill="#78350F" />
                {/* Arms */}
                <line x1="-12" y1="-42" x2="-21" y2="-28" stroke="#FFFDF8" strokeWidth="5" strokeLinecap="round" />
                <line x1="12" y1="-42" x2="21" y2="-28" stroke="#FFFDF8" strokeWidth="5" strokeLinecap="round" />
                <circle cx="-21" cy="-27" r="3.2" fill="#FDE68A" stroke="#44403C" strokeWidth="1.2" />
                <circle cx="21" cy="-27" r="3.2" fill="#FDE68A" stroke="#44403C" strokeWidth="1.2" />

                {/* Head (either on shoulders OR stunned spinning stars when headless!) */}
                {!isHeadless ? (
                  <g>
                    <circle cx="0" cy="-56" r="10.5" fill="#FDE68A" stroke="#44403C" strokeWidth="1.8" />
                    <circle cx={st.shepherdFacing * 3 - 2} cy="-57" r="1.5" fill="#1C1917" />
                    <circle cx={st.shepherdFacing * 3 + 3} cy="-57" r="1.5" fill="#1C1917" />
                    {/* Mustache */}
                    <path d="M-4 -52 Q0 -54 4 -52" fill="none" stroke="#44403C" strokeWidth="1.8" strokeLinecap="round" />
                    {/* Tall sheep-wool caciula */}
                    <path
                      d="M-11 -62 C-12 -80, 12 -80, 11 -62 Z"
                      fill="#292524"
                      stroke="#D4A853"
                      strokeWidth="1.6"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Collar + comical cartoon stars where the head was */}
                    <ellipse cx="0" cy="-47" rx="7" ry="2.5" fill="#DC2626" />
                    <text x="-12" y="-56" fontSize="13" fill="#D97706">✦</text>
                    <text x="8" y="-58" fontSize="13" fill="#DC2626">✦</text>
                  </g>
                )}
              </g>
              )}

              {/* Flying detached head + caciula during hit animation */}
              {isHeadless && (
                <g transform={`translate(${st.headPopX}, ${st.headPopY}) rotate(${st.headlessTimer * 420})`}>
                  <circle cx="0" cy="0" r="10.5" fill="#FDE68A" stroke="#44403C" strokeWidth="1.8" />
                  <circle cx="-3" cy="-2" r="1.7" fill="#1C1917" />
                  <circle cx="3" cy="-2" r="1.7" fill="#1C1917" />
                  <ellipse cx="0" cy="4" rx="2.8" ry="3.2" fill="#991B1B" />
                  <path
                    d="M-11 -6 C-12 -24, 12 -24, 11 -6 Z"
                    fill="#292524"
                    stroke="#D4A853"
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="-29"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="bold"
                    className="fill-[#B91C1C] dark:fill-[#FCA5A5]"
                  >
                    Văleu, căciula!
                  </text>
                </g>
              )}

              {/* Floating Baltag */}
              <g transform={`translate(${st.axeX}, ${st.axeY}) rotate(${st.axeAngle})`}>
                <circle cx="0" cy="0" r="24" fill="#DC2626" opacity="0.12" />
                <rect
                  x="-3"
                  y="-22"
                  width="6"
                  height="44"
                  rx="2.5"
                  fill="#8C5E1A"
                  stroke="#1C1917"
                  strokeWidth="1.5"
                />
                <path
                  d="M3 -18 L22 -22 C24 -12 22 -4 16 -1 L3 -5 Z"
                  fill="#E2E8F0"
                  stroke="#1C1917"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M-3 -15 L-11 -12 L-3 -9 Z"
                  fill="#CBD5E1"
                  stroke="#1C1917"
                  strokeWidth="1.3"
                />
              </g>
            </svg>
          </div>

        </div>
      )}

      {phase === 'ROUND_SUMMARY' && (
        <div className="rounded-xl bg-[#F3EDE0]/90 dark:bg-[#172033]/90 border border-[#1D4ED8]/35 dark:border-[#60A5FA]/55 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#1D4ED8] dark:text-[#60A5FA] mx-auto" />
          <h3 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Căciula a căzut, dar ciobanul nu se lasă!
          </h3>
          <p className="text-base leading-[1.7] text-[#292524] dark:text-[#DDD6C8]">
            Ai obținut <strong className="text-[#1D4ED8] dark:text-[#93C5FD] tabular-nums">{hud.score} p</strong>{' '}
            (ai rezistat <strong>{hud.elapsed} secunde</strong> și ai evitat de{' '}
            <strong>{hud.dodges} ori</strong> baltagul)
            {bestScore !== null ? ` · Record personal: ${bestScore} p.` : '.'}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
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
   JOC 2: STRÂNGE TURMA PE PLAI (Joc arcade vesel, 35 secunde)
   ============================================================================ */

type MeadowSlotKind = 'empty' | 'white-sheep' | 'black-sheep' | 'lamb' | 'wolf';

interface MeadowSlot {
  kind: MeadowSlotKind;
  token: number;
}

const MEADOW_SLOTS_COUNT = 12;
const HERD_ROUND_SECONDS = 60;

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

const HerdCollectorGame: React.FC<GameControlProps> = ({
  soundOn,
  onRunningChange,
  isPaused,
  showIntermediateScore,
  onPauseToIntermediateScore,
  onResume,
}) => {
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

  useEffect(() => {
    onRunningChange(phase === 'PLAYING' && !showIntermediateScore);
  }, [phase, showIntermediateScore, onRunningChange]);

  useEffect(() => {
    return () => onRunningChange(false);
  }, [onRunningChange]);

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
    onResume();
    scoreRef.current = 0;
    setScore(0);
    setLives(3);
    setTimeLeft(HERD_ROUND_SECONDS);
    setFeedback('Adună cât mai multe oițe pe plai!');
    resetMeadow();
    setPhase('PLAYING');
    playTone(soundOn, 440, 0.12, 'triangle', 0.08);
  };

  useEffect(() => {
    if (phase !== 'PLAYING' || isPaused) return;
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
  }, [phase, isPaused, finishRound]);

  useEffect(() => {
    if (phase !== 'PLAYING' || isPaused) return;

    const spawnTick = () => {
      setSlots((prev) => {
        const next = prev.map((s) => ({ ...s }));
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
  }, [phase, isPaused]);

  const handleSlotClick = (idx: number) => {
    if (phase !== 'PLAYING' || isPaused) return;
    const target = slots[idx];
    if (target.kind === 'empty') return;

    setSlots((prev) => prev.map((s, i) => (i === idx ? { kind: 'empty', token: 0 } : s)));

    if (target.kind === 'white-sheep') {
      const nextScore = scoreRef.current + 10;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+10 p · Oiță albă adunată la stână!');
      playTone(soundOn, 587.33, 0.09, 'sine', 0.08);
    } else if (target.kind === 'black-sheep') {
      const nextScore = scoreRef.current + 20;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+20 p · Oiță oacheșă prinsă!');
      playTone(soundOn, 659.25, 0.1, 'sine', 0.09);
    } else if (target.kind === 'lamb') {
      const nextScore = scoreRef.current + 25;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setFeedback('+25 p · Mielușel sprinten recuperat!');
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
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/25">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Strânge turma pe plai
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#E5E0D5] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Apasă rapid pe oile și mieii care apar pe pășunea din Tarcău timp de 60 de secunde, evitând lupii. Ai 3 vieți.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Oița albă aduce <strong>+10 p</strong>, oița neagră <strong>+20 p</strong>, mielușelul{' '}
              <strong>+25 p</strong>, iar atingerea unui lup scade <strong>1 viață</strong>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">Timp: {timeLeft}s</span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">Vieți: {lives}/3</span>
          <span className="text-[#57534E] dark:text-[#D8DEE8]">
            Record: {bestScore !== null ? `${bestScore} p` : '—'}
          </span>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#172033]/90 border border-[#1C1917]/12 dark:border-white/25 p-4 sm:p-8 text-center space-y-5">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <div className="text-center">
              <MeadowEntitySvg kind="white-sheep" />
              <p className="text-xs font-semibold text-[#44403C] dark:text-[#E5E0D5] mt-1">+10 p</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="black-sheep" />
              <p className="text-xs font-semibold text-[#44403C] dark:text-[#E5E0D5] mt-1">+20 p</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="lamb" />
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] mt-1">+25 p</p>
            </div>
            <div className="text-center">
              <MeadowEntitySvg kind="wolf" />
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] mt-1">-1 viață</p>
            </div>
          </div>

          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            Începe jocul
          </button>
        </div>
      )}

      {phase === 'PLAYING' && (
        <div className="space-y-4">
          {showIntermediateScore && (
            <IntermediateScoreCard
              score={score}
              detail={`Timp rămas: ${timeLeft}s · Vieți: ${lives}/3`}
              onResume={onResume}
              onNewRound={startGame}
            />
          )}

          <div className="flex flex-wrap items-center justify-center gap-2">
            <p className="text-sm font-medium text-[#44403C] dark:text-[#DDD6C8] text-center">
              {feedback}
            </p>
          </div>

          {!showIntermediateScore && (
            <div className="fixed top-14 sm:top-16 right-3 sm:right-6 z-40 flex items-center gap-2">
              <button
                type="button"
                onClick={onPauseToIntermediateScore}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FBF8F1]/98 hover:bg-white border border-[#1D4ED8]/45 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#1E293B]/98 dark:hover:bg-[#2B3A52] dark:border-[#60A5FA]/65 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
              >
                Oprește runda
              </button>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE8DA]/98 hover:bg-[#E5DEC9] border border-[#1C1917]/20 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#24304A]/98 dark:hover:bg-[#2C3A57] dark:border-white/35 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Altă rundă</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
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
                className={`h-20 sm:h-28 rounded-xl border transition-transform duration-150 active:scale-95 flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                  slot.kind === 'empty'
                    ? 'bg-[#2E5D38]/25 border-[#2E5D38]/30 dark:bg-[#1B3A24]/55 dark:border-[#3A7D4C]/35'
                    : slot.kind === 'wolf'
                      ? 'bg-[#FEE2E2]/80 border-[#DC2626]/55 dark:bg-[#3A171B]/90 dark:border-[#F87171]/60 shadow-sm hover:scale-[1.02]'
                      : 'bg-[#2D6A4F]/25 border-[#2D6A4F]/45 dark:bg-[#234E31]/80 dark:border-[#60A5FA]/45 shadow-sm hover:scale-[1.02]'
                }`}
              >
                {slot.kind !== 'empty' ? (
                  <MeadowEntitySvg kind={slot.kind} />
                ) : (
                  <span className="text-xs text-[#2D6A4F]/55 dark:text-[#6EE7B7]/75 select-none">
                    ···
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'ROUND_SUMMARY' && (
        <div className="rounded-xl bg-[#F3EDE0]/90 dark:bg-[#172033]/90 border border-[#1D4ED8]/35 dark:border-[#60A5FA]/55 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#1D4ED8] dark:text-[#60A5FA] mx-auto" />
          <h3 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Runda s-a încheiat!
          </h3>
          <p className="text-base leading-[1.7] text-[#292524] dark:text-[#DDD6C8]">
            Ai adunat <strong className="text-[#1D4ED8] dark:text-[#93C5FD] tabular-nums">{score} p</strong> pe plaiurile din Tarcău
            {bestScore !== null ? ` · Record personal: ${bestScore} p.` : '.'}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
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
   JOC 3: PERECHI DIN BALTAGUL (Joc de memorie cu motive din roman)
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

const BaltagPairsGame: React.FC<GameControlProps> = ({
  soundOn,
  onRunningChange,
  isPaused,
  showIntermediateScore,
  onPauseToIntermediateScore,
  onResume,
}) => {
  const [deck, setDeck] = useState<MemoryCardItem[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [mismatchIndices, setMismatchIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [bestMoves, setBestMoves] = useState<number | null>(() => readBestScore(STORAGE_BEST_MEMORY));
  const [locked, setLocked] = useState<boolean>(false);
  const [pairFeedback, setPairFeedback] = useState<{
    tone: 'neutral' | 'match' | 'mismatch' | 'win';
    text: string;
  }>({
    tone: 'neutral',
    text: 'Apasă pe un cartonaș ca să îl întorci, apoi alege încă unul pentru a-i găsi perechea.',
  });

  const timerRef = useRef<number | null>(null);
  const allFound = matchedPairs.length === MEMORY_PAIRS.length;
  const isPlaying = (moves > 0 || flippedIndices.length > 0) && !allFound;

  useEffect(() => {
    onRunningChange(isPlaying && !showIntermediateScore);
  }, [isPlaying, showIntermediateScore, onRunningChange]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      onRunningChange(false);
    };
  }, [onRunningChange]);

  const resetGame = () => {
    onResume();
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDeck(createShuffledDeck());
    setFlippedIndices([]);
    setMismatchIndices([]);
    setMatchedPairs([]);
    setMoves(0);
    setScore(0);
    setLocked(false);
    setPairFeedback({
      tone: 'neutral',
      text: 'Cartonașele au fost amestecate. Întoarce două cartonașe pe rând ca să potrivești perechile!',
    });
    playTone(soundOn, 440, 0.1, 'triangle', 0.07);
  };

  const handleCardClick = (idx: number) => {
    if (locked || isPaused) return;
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
        const efficiencyBonus = nextMatched.length === MEMORY_PAIRS.length
          ? Math.max(0, (14 - nextMoves) * 20)
          : 0;
        setMatchedPairs(nextMatched);
        setScore((prev) => prev + 50 + efficiencyBonus);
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
        }, 1200);
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/25">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Perechi din Baltagul
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#E5E0D5] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Ai 12 cartonașe ascunse (6 perechi de motive din roman). Întoarce câte două pe rând până le descoperi pe toate.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Fiecare pereche potrivită aduce <strong>+50 p</strong>, iar terminarea din mai puțin de 14 mutări adaugă bonus de memorie (+20 p pentru fiecare mutare economisită).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Perechi: {matchedPairs.length}/{MEMORY_PAIRS.length}
          </span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">Mutări: {moves}</span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">
            Record: {bestMoves !== null ? `${bestMoves} mutări` : '—'}
          </span>
        </div>
      </div>

      {showIntermediateScore && !allFound && (
        <IntermediateScoreCard
          score={score}
          detail={`Perechi: ${matchedPairs.length}/${MEMORY_PAIRS.length} · Mutări: ${moves}`}
          onResume={onResume}
          onNewRound={resetGame}
        />
      )}

      <div
        role="status"
        className={`rounded-lg px-4 py-2.5 text-base leading-[1.7] font-medium border text-justify transition-colors ${
          pairFeedback.tone === 'match' || pairFeedback.tone === 'win'
            ? 'bg-[#DCFCE7]/70 border-[#16A34A]/40 text-[#14532D] dark:bg-[#132C1E]/85 dark:border-[#34D399]/40 dark:text-[#A7F3D0]'
            : pairFeedback.tone === 'mismatch'
              ? 'bg-[#FEE2E2]/85 border-[#DC2626]/50 text-[#991B1B] dark:bg-[#3A171B]/85 dark:border-[#F87171]/45 dark:text-[#FCA5A5]'
              : 'bg-[#F3EDE0] border-[#1C1917]/10 text-[#292524] dark:bg-[#172033] dark:border-white/25 dark:text-[#DDD6C8]'
        }`}
      >
        {pairFeedback.text}
      </div>

      {!allFound && !showIntermediateScore && (
        <div className="fixed top-14 sm:top-16 right-3 sm:right-6 z-40 flex items-center gap-2">
          {isPlaying && (
            <button
              type="button"
              onClick={onPauseToIntermediateScore}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FBF8F1]/98 hover:bg-white border border-[#1D4ED8]/45 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#1E293B]/98 dark:hover:bg-[#2B3A52] dark:border-[#60A5FA]/65 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              Oprește runda
            </button>
          )}
          <button
            type="button"
            onClick={resetGame}
            title="Amestecă din nou"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE8DA]/98 hover:bg-[#E5DEC9] border border-[#1C1917]/20 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#24304A]/98 dark:hover:bg-[#2C3A57] dark:border-white/35 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Altă rundă</span>
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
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
              className={`min-h-[96px] sm:min-h-[112px] rounded-xl p-2.5 sm:p-3 border text-center transition-all duration-200 flex flex-col items-center justify-center gap-1.5 sm:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                isMatched
                  ? 'bg-[#DCFCE7]/75 border-[#16A34A]/50 dark:bg-[#132C1E]/85 dark:border-[#34D399]/50'
                  : isMismatch
                    ? 'bg-[#FEE2E2] border-[#DC2626] dark:bg-[#3A171B] dark:border-[#F87171] shadow-sm'
                    : isRevealed
                      ? 'bg-white border-[#1D4ED8]/70 dark:bg-[#1B2030] dark:border-[#60A5FA]/70 shadow-sm'
                      : 'bg-[#EFE8DA]/90 hover:bg-[#E7DEC9] border-[#1C1917]/15 dark:bg-[#151924] dark:hover:bg-[#1C2130] dark:border-[#60A5FA]/48 cursor-pointer'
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
                  <span className="block text-xl font-display italic text-[#1D4ED8] dark:text-[#60A5FA]">
                    ?
                  </span>
                  <span className="block text-xs font-medium text-[#57534E] dark:text-[#D5DBE5]">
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
            Bravo! Ai obținut {score} p și ai descoperit toate cele 6 perechi în {moves} mutări!
          </p>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors"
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
   JOC 4: CUVÂNTUL TAINIC (Ghicește cuvântul din roman)
   ============================================================================ */

interface WordPuzzleEntry {
  word: string;
  clue: string;
}

const WORD_PUZZLES: WordPuzzleEntry[] = [
  { word: 'BALTAG', clue: '„Tace la brâu, cântă la drum și poartă scris pe fier adevărul pe care ucigașul vrea să-l îngroape în râpă.”' },
  { word: 'LUPU', clue: '„A rămas mut o iarnă întreagă la o poartă străină, dar chemarea din motto-ul romanului l-a adus drept la urma ascunsă dintre brazi.”' },
  { word: 'TARCĂU', clue: '„În umbra mea răsare o casă cu oi și cu un dor neîntors; din culmile mele începe o călătorie de dreptate.”' },
  { word: 'DORNA', clue: '„Acolo trebuia să răsune o turmă nouă cumpărată toamna; dar drumul de întoarcere a rămas cu trei sute de pași în urmă.”' },
  { word: 'SABASA', clue: '„Dincolo de coama muntelui, unde apa curge altfel, o curte tăcută ascunde cel mai credincios martor al dramei.”' },
  { word: 'VITORIA', clue: '„Cu fusul lăsat și cu rugăciunea în suflet, ea citește semnele vremii mai bine decât orice cărturar și nu se oprește până nu-i face bărbatului rânduiala.”' },
  { word: 'MINODORA', clue: '„Își trimite visul spre un fecior de dascăl și se supără că lumea veche nu-i lasă drumul liber, până când mama o lasă sub ocrotirea mătușii Melania.”' },
  { word: 'BORCA', clue: '„Aici clopotele nu sună a jale, ci a viață nouă: mama munteancă își pleacă fruntea peste leagăn și merge mai departe.”' },
  { word: 'CRUCEA', clue: '„Lăutarii și chiuiturile îi ies în cale ca un semn al rânduielii lumești, chiar la răscrucea unde gândul ei caută un mort.”' },
  { word: 'CALISTRAT', clue: '„Își duce calul de căpăstru în urma prietenului, îi ia oile și se dă drept om cinstit, până când un singur cuvânt rostit la praznic îl pierde.”' },
];

const RO_ALPHABET = [
  'A', 'Ă', 'Â', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Î', 'J',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'U', 'V', 'Z',
];

const MAX_WORD_MISTAKES = 6;

const SecretWordGame: React.FC<GameControlProps> = ({
  soundOn,
  onRunningChange,
  isPaused,
  showIntermediateScore,
  onPauseToIntermediateScore,
  onResume,
}) => {
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [wrongLetters, setWrongLetters] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState<number>(0);
  const [slotFeedback, setSlotFeedback] = useState<{ text: string; badIndex: number | null } | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number | null>(() => readBestScore(STORAGE_BEST_WORDS));

  const current = WORD_PUZZLES[wordIndex];
  const letters = Array.from(current.word);

  const isLost = mistakes >= MAX_WORD_MISTAKES;
  const isWon = letters.length > 0 && revealedIndices.length === letters.length;
  const isPlaying = (revealedIndices.length > 0 || mistakes > 0 || streak > 0) && !isWon && !isLost;

  useEffect(() => {
    onRunningChange(isPlaying && !showIntermediateScore);
  }, [isPlaying, showIntermediateScore, onRunningChange]);

  useEffect(() => {
    return () => onRunningChange(false);
  }, [onRunningChange]);

  const registerWin = (currentMistakes: number) => {
    const starsLeft = MAX_WORD_MISTAKES - currentMistakes;
    setScore((prev) => prev + 10 + 50 + starsLeft * 10);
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
  };

  const handleSlotSelect = (idx: number) => {
    if (isWon || isLost || isPaused || revealedIndices.includes(idx)) return;
    setSelectedIndex((prev) => (prev === idx ? null : idx));
    setSlotFeedback(null);
  };

  const handleLetterPick = (letter: string) => {
    if (isWon || isLost || isPaused) return;
    const unrevealedForLetter = letters
      .map((ch, idx) => (ch === letter && !revealedIndices.includes(idx) ? idx : -1))
      .filter((idx) => idx !== -1);

    if (wrongLetters.includes(letter)) return;
    if (unrevealedForLetter.length === 0 && letters.includes(letter)) return;

    // If the player explicitly chose a blank position, check ONLY that exact position.
    if (selectedIndex !== null && !revealedIndices.includes(selectedIndex)) {
      if (letters[selectedIndex] === letter) {
        const nextRevealed = [...revealedIndices, selectedIndex];
        setRevealedIndices(nextRevealed);
        setSelectedIndex(null);
        setSlotFeedback(null);
        playTone(soundOn, 620, 0.09, 'sine', 0.08);
        if (nextRevealed.length === letters.length) {
          registerWin(mistakes);
        } else {
          setScore((prev) => prev + 10);
        }
      } else {
        const nextMistakes = mistakes + 1;
        setMistakes(nextMistakes);
        if (unrevealedForLetter.length === 0) {
          setWrongLetters((prev) => (prev.includes(letter) ? prev : [...prev, letter]));
        }
        setSlotFeedback({
          text: `Litera „${letter}” nu se potrivește pe poziția ${selectedIndex + 1}.`,
          badIndex: selectedIndex,
        });
        playTone(soundOn, 230, 0.14, 'sawtooth', 0.06);
        if (nextMistakes >= MAX_WORD_MISTAKES) {
          setStreak(0);
          setSelectedIndex(null);
        }
      }
      return;
    }

    // No explicit position selected: reveal ONLY ONE unrevealed occurrence (never all at once).
    if (unrevealedForLetter.length > 0) {
      const targetIdx = unrevealedForLetter[0];
      const nextRevealed = [...revealedIndices, targetIdx];
      setRevealedIndices(nextRevealed);
      setSlotFeedback(null);
      playTone(soundOn, 620, 0.09, 'sine', 0.08);
      if (nextRevealed.length === letters.length) {
        registerWin(mistakes);
      } else {
        setScore((prev) => prev + 10);
      }
    } else {
      const nextMistakes = mistakes + 1;
      setMistakes(nextMistakes);
      setWrongLetters((prev) => (prev.includes(letter) ? prev : [...prev, letter]));
      setSlotFeedback({
        text: `Litera „${letter}” nu apare în cuvânt.`,
        badIndex: null,
      });
      playTone(soundOn, 230, 0.14, 'sawtooth', 0.06);
      if (nextMistakes >= MAX_WORD_MISTAKES) {
        setStreak(0);
        setSelectedIndex(null);
      }
    }
  };

  const nextWord = () => {
    onResume();
    setWordIndex((prev) => (prev + 1) % WORD_PUZZLES.length);
    setRevealedIndices([]);
    setSelectedIndex(null);
    setWrongLetters([]);
    setMistakes(0);
    setSlotFeedback(null);
    playTone(soundOn, 480, 0.09, 'triangle', 0.07);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/25">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            Cuvântul tainic
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#E5E0D5] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Citește indiciul din „Baltagul”, selectează poziția dorită (opțional) și alege litera potrivită — câte o singură poziție odată — înainte să se stingă cele 6 stele.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Fiecare literă ghicită aduce <strong>+10 p</strong>, cuvântul complet <strong>+50 p</strong>, plus{' '}
              <strong>+10 p</strong> pentru fiecare stea rămasă aprinsă.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Cuvânt: {wordIndex + 1}/{WORD_PUZZLES.length}
          </span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">
            Stele: {MAX_WORD_MISTAKES - mistakes}/{MAX_WORD_MISTAKES}
          </span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">
            Serie: {streak} · Record: {bestStreak !== null ? `${bestStreak}` : '—'}
          </span>
        </div>
      </div>

      {showIntermediateScore && !(isWon || isLost) && (
        <IntermediateScoreCard
          score={score}
          detail={`Cuvânt: ${wordIndex + 1}/${WORD_PUZZLES.length} · Stele: ${MAX_WORD_MISTAKES - mistakes}/${MAX_WORD_MISTAKES}`}
          onResume={onResume}
          onNewRound={nextWord}
        />
      )}

      {!(isWon || isLost) && !showIntermediateScore && (
        <div className="fixed top-14 sm:top-16 right-3 sm:right-6 z-40 flex items-center gap-2">
          {isPlaying && (
            <button
              type="button"
              onClick={onPauseToIntermediateScore}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FBF8F1]/98 hover:bg-white border border-[#1D4ED8]/45 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#1E293B]/98 dark:hover:bg-[#2B3A52] dark:border-[#60A5FA]/65 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              Oprește runda
            </button>
          )}
          <button
            type="button"
            onClick={nextWord}
            title="Alt cuvânt"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE8DA]/98 hover:bg-[#E5DEC9] border border-[#1C1917]/20 text-[#1C1917] shadow-lg backdrop-blur-md dark:bg-[#24304A]/98 dark:hover:bg-[#2C3A57] dark:border-white/35 dark:text-[#EAE5DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Altă rundă</span>
          </button>
        </div>
      )}

      <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#172033]/90 border border-[#1C1917]/12 dark:border-white/25 p-3.5 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex items-center justify-center gap-2" aria-label={`Stele rămase: ${MAX_WORD_MISTAKES - mistakes}`}>
          {Array.from({ length: MAX_WORD_MISTAKES }).map((_, idx) => {
            const active = idx < MAX_WORD_MISTAKES - mistakes;
            return (
              <span
                key={idx}
                className={`text-xl transition-opacity ${
                  active
                    ? 'text-[#1D4ED8] dark:text-[#93C5FD] opacity-100'
                    : 'text-[#A8A29E] dark:text-[#94A3B8] opacity-30'
                }`}
                aria-hidden="true"
              >
                ★
              </span>
            );
          })}
        </div>

        <p className="text-base leading-[1.7] font-medium text-justify text-[#1C1917] dark:text-[#F6F1E7] max-w-2xl mx-auto">
          <DictText text={current.clue} />
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2">
          {letters.map((ch, idx) => {
            const isRevealed = revealedIndices.includes(idx);
            const visible = isLost || isRevealed;
            const isSelected = !isWon && !isLost && !isRevealed && selectedIndex === idx;
            const isBad = slotFeedback?.badIndex === idx && !isRevealed && !isLost;
            return (
              <button
                key={idx}
                type="button"
                disabled={isWon || isLost || isRevealed}
                onClick={() => handleSlotSelect(idx)}
                aria-pressed={isSelected}
                aria-label={
                  visible
                    ? `Poziția ${idx + 1}: ${ch}`
                    : isSelected
                      ? `Poziția ${idx + 1} selectată`
                      : `Alege poziția ${idx + 1}`
                }
                className={`w-8 h-10 sm:w-12 sm:h-14 rounded-lg border-b-2 flex items-center justify-center text-lg sm:text-2xl font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                  visible
                    ? isLost && !isRevealed
                      ? 'bg-[#FEE2E2]/80 border-[#DC2626] text-[#991B1B] dark:bg-[#3B171B] dark:border-[#F87171] dark:text-[#FCA5A5]'
                      : 'bg-white border-[#1D4ED8] text-[#1C1917] dark:bg-[#1B2030] dark:border-[#60A5FA] dark:text-[#F6F1E7]'
                    : isSelected
                      ? isBad
                        ? 'bg-[#FEE2E2]/90 border-[#DC2626] ring-2 ring-[#DC2626]/70 text-transparent dark:bg-[#3A171B] dark:border-[#F87171] dark:ring-[#F87171]/70 scale-105'
                        : 'bg-[#DBEAFE]/80 border-[#1D4ED8] ring-2 ring-[#1D4ED8]/70 text-transparent dark:bg-[#1E3A5F] dark:border-[#60A5FA] dark:ring-[#60A5FA]/80 scale-105 cursor-pointer'
                      : 'bg-[#FBF8F1]/80 hover:bg-white border-[#1C1917]/35 hover:border-[#1D4ED8]/70 text-transparent dark:bg-[#222D45] dark:hover:bg-[#2C3A57] dark:border-white/30 dark:hover:border-[#60A5FA]/70 cursor-pointer'
                }`}
              >
                {visible ? ch : '_'}
              </button>
            );
          })}
        </div>

        {slotFeedback && !isWon && !isLost && (
          <p
            role="status"
            className="text-center text-sm font-medium text-[#991B1B] dark:text-[#FCA5A5]"
          >
            {slotFeedback.text}
          </p>
        )}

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
                ? `Minunat! Ai descoperit cuvântul „${current.word}”! (Scor total: ${score} p)`
                : `Stelele s-au stins! Cuvântul era „${current.word}”.`}
            </p>
            <button
              type="button"
              onClick={nextWord}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors"
            >
              <span>Următorul cuvânt</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-2xl mx-auto">
            {RO_ALPHABET.map((letter) => {
              const inWord = letters.includes(letter);
              const revealedCount = letters.filter(
                (ch, idx) => ch === letter && revealedIndices.includes(idx),
              ).length;
              const totalCount = letters.filter((ch) => ch === letter).length;
              const exhausted = inWord && revealedCount === totalCount;
              const partialHit = inWord && revealedCount > 0 && revealedCount < totalCount;
              const miss = wrongLetters.includes(letter);
              const disabled = exhausted || miss;

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleLetterPick(letter)}
                  className={`min-w-[34px] sm:min-w-[40px] h-10 sm:h-11 px-2 sm:px-2.5 rounded-lg border text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                    exhausted
                      ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D] dark:bg-[#132C1E] dark:border-[#34D399] dark:text-[#A7F3D0]'
                      : partialHit
                        ? 'bg-[#DCFCE7]/55 hover:bg-[#DCFCE7] border-[#16A34A]/65 text-[#14532D] dark:bg-[#132C1E]/75 dark:hover:bg-[#1B3E2A] dark:border-[#34D399]/65 dark:text-[#A7F3D0]'
                        : miss
                          ? 'bg-[#FEE2E2]/70 border-[#DC2626]/40 text-[#991B1B]/60 dark:bg-[#2E161A] dark:border-[#F87171]/35 dark:text-[#FCA5A5]/80'
                          : 'bg-[#FBF8F1] hover:bg-white border-[#1C1917]/15 text-[#1C1917] dark:bg-[#181C27] dark:hover:bg-[#212736] dark:border-white/32 dark:text-[#F6F1E7]'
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
   SECȚIUNEA PRINCIPALĂ: JOACĂ
   ============================================================================ */

const GAME_SUB_BUTTONS: { id: GameSubId; label: string }[] = [
  { id: 'baltag', label: 'Ferește-ți căciula de baltag!' },
  { id: 'turma', label: 'Strânge turma pe plai' },
  { id: 'perechi', label: 'Perechi din Baltagul' },
  { id: 'cuvinte', label: 'Cuvântul tainic' },
];

interface GamesSectionProps {
  activeGame: GameSubId | null;
  onSelectGame: (game: GameSubId | null) => void;
  onBackToLessons: () => void;
  isGameRunning: boolean;
  onGameRunningChange: (running: boolean) => void;
  showExitWarning: boolean;
  onRequestExitWarning: (show: boolean) => void;
}

export const GamesSection: React.FC<GamesSectionProps> = ({
  activeGame,
  onSelectGame,
  onBackToLessons,
  isGameRunning,
  onGameRunningChange,
  showExitWarning,
  onRequestExitWarning,
}) => {
  const [soundOn] = useState<boolean>(true);
  const [showIntermediateScore, setShowIntermediateScore] = useState<boolean>(false);
  const activeGameRef = useRef<HTMLElement | null>(null);
  const isPaused = showExitWarning || showIntermediateScore;

  useEffect(() => {
    setShowIntermediateScore(false);
    if (!activeGame) return;
    const timer = window.setTimeout(() => {
      activeGameRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 30);
    return () => window.clearTimeout(timer);
  }, [activeGame]);

  const handleQuitToIntermediateScore = () => {
    onRequestExitWarning(false);
    setShowIntermediateScore(true);
    onGameRunningChange(false);
  };

  const handleResumeGame = () => {
    setShowIntermediateScore(false);
  };

  const handlePickGame = (id: GameSubId) => {
    if (id === activeGame) return;
    onRequestExitWarning(false);
    setShowIntermediateScore(false);
    onGameRunningChange(false);
    onSelectGame(id);
  };

  return (
    <div className="space-y-6">
      {/* Exit confirmation containing ONLY the 2 buttons: Continui? and Renunți */}
      {showExitWarning && isGameRunning && (
        <div
          role="alertdialog"
          aria-label="Confirmare ieșire"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        >
          <div className="rounded-xl bg-[#FBF8F1] dark:bg-[#1B2336] border border-[#DC2626]/60 dark:border-[#F87171]/70 p-4 flex items-center justify-center gap-3 shadow-2xl">
            <button
              type="button"
              onClick={() => onRequestExitWarning(false)}
              className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors"
            >
              Continui?
            </button>
            <button
              type="button"
              onClick={handleQuitToIntermediateScore}
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#FEF2F2] border border-[#DC2626]/50 text-[#991B1B] dark:bg-[#3A171B] dark:hover:bg-[#4C1D24] dark:border-[#F87171]/70 dark:text-[#FECACA] text-sm font-bold transition-colors"
            >
              Renunți
            </button>
          </div>
        </div>
      )}

      {/* Game Cards Grid — show only other selectable games after a game is opened */}
      <section aria-label="Alege jocul" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {GAME_SUB_BUTTONS.filter((tab) => tab.id !== activeGame).map((tab) => {
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handlePickGame(tab.id)}
              className="group w-full rounded-xl border p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#1B2336]/95 dark:hover:bg-[#24304A] dark:border-[#60A5FA]/45 dark:hover:border-[#60A5FA]/80"
            >
              <GameCardIllustration id={tab.id} />
              <span className="text-sm sm:text-base font-bold leading-snug break-words transition-colors text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Active Game Stage — jumps directly to title & instructions without manual scrolling */}
      {activeGame && (
        <section
          ref={activeGameRef}
          className="scroll-mt-16 rounded-xl bg-[#FBF8F1]/95 dark:bg-[#1B2336]/95 border border-[#1C1917]/12 dark:border-white/25 p-3.5 sm:p-7"
        >
          {activeGame === 'baltag' && (
            <BaltagDodgeGame
              soundOn={soundOn}
              onRunningChange={onGameRunningChange}
              isPaused={isPaused}
              showIntermediateScore={showIntermediateScore}
              onPauseToIntermediateScore={handleQuitToIntermediateScore}
              onResume={handleResumeGame}
            />
          )}
          {activeGame === 'turma' && (
            <HerdCollectorGame
              soundOn={soundOn}
              onRunningChange={onGameRunningChange}
              isPaused={isPaused}
              showIntermediateScore={showIntermediateScore}
              onPauseToIntermediateScore={handleQuitToIntermediateScore}
              onResume={handleResumeGame}
            />
          )}
          {activeGame === 'perechi' && (
            <BaltagPairsGame
              soundOn={soundOn}
              onRunningChange={onGameRunningChange}
              isPaused={isPaused}
              showIntermediateScore={showIntermediateScore}
              onPauseToIntermediateScore={handleQuitToIntermediateScore}
              onResume={handleResumeGame}
            />
          )}
          {activeGame === 'cuvinte' && (
            <SecretWordGame
              soundOn={soundOn}
              onRunningChange={onGameRunningChange}
              isPaused={isPaused}
              showIntermediateScore={showIntermediateScore}
              onPauseToIntermediateScore={handleQuitToIntermediateScore}
              onResume={handleResumeGame}
            />
          )}
        </section>
      )}
    </div>
  );
};
