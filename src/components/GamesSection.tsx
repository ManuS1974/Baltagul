import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Lock,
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
const MAX_DODGE_LIVES = 5;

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
  return {
    shepherdX: DODGE_WIDTH / 2,
    shepherdFacing: 1,
    axeX: 90,
    axeY: 64,
    axeVx: 185,
    axeVy: 130,
    axeAngle: 0,
    axeSpin: 260,
    wavePhase: 0,
    headlessTimer: 0,
    invulnTimer: 0.6,
    headPopX: DODGE_WIDTH / 2,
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

const BaltagDodgeGame: React.FC<{
  soundOn: boolean;
  onRunningChange: (running: boolean) => void;
}> = ({ soundOn, onRunningChange }) => {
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
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const pointerDirRef = useRef<-1 | 0 | 1>(0);
  const soundRef = useRef<boolean>(soundOn);
  const phaseRef = useRef(phase);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    phaseRef.current = phase;
    onRunningChange(phase === 'PLAYING');
  }, [phase, onRunningChange]);

  useEffect(() => {
    return () => onRunningChange(false);
  }, [onRunningChange]);

  const finishRound = useCallback(
    (finalScore: number) => {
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
    []
  );

  const startGame = () => {
    const fresh = createInitialDodgeState();
    stateRef.current = fresh;
    keysRef.current = { left: false, right: false };
    pointerDirRef.current = 0;
    setRenderState({ ...fresh });
    setHud({
      score: 0,
      lives: MAX_DODGE_LIVES,
      elapsed: 0,
      dodges: 0,
    });
    setStatusMessage('Mișcă ciobanul cu săgețile ← → sau cu butoanele Stânga / Dreapta!');
    setPhase('PLAYING');
    playTone(soundRef.current, 493.88, 0.12, 'triangle', 0.08);
  };

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'PLAYING') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Main animation loop
  useEffect(() => {
    if (phase !== 'PLAYING') return;

    let rafId = 0;
    let lastTs = performance.now();
    let hudTick = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const st = stateRef.current;

      st.elapsed += dt;
      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - dt);

      // Move shepherd (frozen briefly while headless stun plays!)
      if (st.headlessTimer > 0) {
        st.headlessTimer = Math.max(0, st.headlessTimer - dt);
        st.headPopX += st.headPopVx * dt;
        st.headPopY += st.headPopVy * dt;
        st.headPopVy += 560 * dt;
        if (st.headPopY > GROUND_Y - 12) {
          st.headPopY = GROUND_Y - 12;
          st.headPopVy = -Math.abs(st.headPopVy) * 0.45;
        }
      } else {
        let dir = 0;
        if (keysRef.current.left || pointerDirRef.current === -1) dir -= 1;
        if (keysRef.current.right || pointerDirRef.current === 1) dir += 1;
        if (dir !== 0) {
          st.shepherdFacing = dir < 0 ? -1 : 1;
          const moveSpeed = 300;
          st.shepherdX = Math.max(
            34,
            Math.min(DODGE_WIDTH - 34, st.shepherdX + dir * moveSpeed * dt)
          );
        }
      }

      // Gradually ramp baltag speed with time
      const speedScale = 1 + Math.min(1.15, st.elapsed * 0.025);
      st.wavePhase += dt * (2.6 + Math.min(1.6, st.elapsed * 0.03));

      st.axeX += st.axeVx * speedScale * dt;
      st.axeY += (st.axeVy * speedScale + Math.sin(st.wavePhase) * 95) * dt;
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
        if (st.headlessTimer <= 0) {
          st.dodges += 1;
          st.score += 25;
          playTone(soundRef.current, 660, 0.07, 'sine', 0.05);
        }
      }

      // Survival points (+10 per second)
      if (st.headlessTimer <= 0 && st.lives > 0) {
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
      const hitDetected = dx < SHEPHERD_HALF_W + 13 && dy < 32;

      if (hitDetected && st.invulnTimer <= 0 && st.headlessTimer <= 0 && st.lives > 0) {
        st.lives -= 1;
        st.headlessTimer = 1.15;
        st.invulnTimer = 2.3;
        st.headPopX = st.shepherdX;
        st.headPopY = GROUND_Y - 62;
        st.headPopVx = st.axeVx >= 0 ? 110 : -110;
        st.headPopVy = -260;

        // Bounce baltag up away from shepherd
        st.axeVy = -Math.abs(st.axeVy) - 60;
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
          window.setTimeout(() => {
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
  }, [phase, finishRound]);

  const handleArenaPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (phase !== 'PLAYING') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * DODGE_WIDTH;
    pointerDirRef.current = clickX < stateRef.current.shepherdX ? -1 : 1;
  };

  const stopPointerMove = () => {
    pointerDirRef.current = 0;
  };

  const st = renderState;
  const isHeadless = st.headlessTimer > 0;
  const isBlinking = st.invulnTimer > 0 && !isHeadless;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/10">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Ferește-ți căciula de baltag!
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#CFC8BA] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Ferește ciobanul din stânga în dreapta pe pășune (cu tastele săgeți{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-[#EFE8DA] dark:bg-[#1E2332] text-xs font-bold">
                ←
              </kbd>{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-[#EFE8DA] dark:bg-[#1E2332] text-xs font-bold">
                →
              </kbd>
              , tastele A/D, butoanele de sub teren sau atingând stânga/dreapta pe ecran) din calea baltagului flotant. Dacă baltagul îl lovește, ciobanul își pierde capul cu tot cu căciulă și pierde 1 viață din 5!
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Primești <strong>+10 puncte</strong> pentru fiecare secundă de supraviețuire și{' '}
              <strong>+25 puncte bonus</strong> de fiecare dată când baltagul coboară și îl ratează la mustață.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {hud.score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">Timp: {hud.elapsed}s</span>
          <span className="text-[#B91C1C] dark:text-[#FCA5A5]">
            Vieți: {hud.lives}/{MAX_DODGE_LIVES}
          </span>
          <span className="text-[#57534E] dark:text-[#A9B0BE]">
            Record: {bestScore !== null ? `${bestScore} pct` : '—'}
          </span>
        </div>
      </div>

      {phase === 'TITLE_MENU' && (
        <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#0F131C]/90 border border-[#1C1917]/12 dark:border-white/10 p-6 sm:p-8 text-center space-y-5">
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

            <button
              type="button"
              onClick={() => finishRound(stateRef.current.score)}
              className="px-3 py-1 rounded-md text-xs font-semibold bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-[#44403C] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#DDD6C8] transition-colors"
            >
              Oprește runda
            </button>
          </div>

          {/* Interactive SVG Arena */}
          <div className="rounded-xl overflow-hidden border border-[#1D4ED8]/35 dark:border-[#60A5FA]/30 bg-gradient-to-b from-[#E7EEF7] via-[#F4EFE3] to-[#C8DEC4] dark:from-[#0C1222] dark:via-[#121A2E] dark:to-[#183324] shadow-inner select-none">
            <svg
              viewBox={`0 0 ${DODGE_WIDTH} ${DODGE_HEIGHT}`}
              className="w-full h-auto block touch-none cursor-pointer"
              onPointerDown={handleArenaPointerDown}
              onPointerUp={stopPointerMove}
              onPointerLeave={stopPointerMove}
              onPointerCancel={stopPointerMove}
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

              {/* Shepherd Character */}
              <g
                transform={`translate(${st.shepherdX}, ${GROUND_Y})`}
                opacity={isBlinking ? 0.6 : 1}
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

          {/* Touch & Mouse Movement Buttons */}
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <button
              type="button"
              onPointerDown={() => {
                pointerDirRef.current = -1;
              }}
              onPointerUp={stopPointerMove}
              onPointerLeave={stopPointerMove}
              onPointerCancel={stopPointerMove}
              className="h-12 rounded-xl bg-[#EFE8DA] active:bg-[#1D4ED8] active:text-[#FBF8F1] hover:bg-[#E5DEC9] border border-[#1C1917]/15 dark:bg-[#171B26] dark:active:bg-[#60A5FA] dark:active:text-[#0B0D12] dark:hover:bg-[#1E2332] dark:border-white/15 font-bold text-base inline-flex items-center justify-center gap-2 select-none transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Stânga</span>
            </button>
            <button
              type="button"
              onPointerDown={() => {
                pointerDirRef.current = 1;
              }}
              onPointerUp={stopPointerMove}
              onPointerLeave={stopPointerMove}
              onPointerCancel={stopPointerMove}
              className="h-12 rounded-xl bg-[#EFE8DA] active:bg-[#1D4ED8] active:text-[#FBF8F1] hover:bg-[#E5DEC9] border border-[#1C1917]/15 dark:bg-[#171B26] dark:active:bg-[#60A5FA] dark:active:text-[#0B0D12] dark:hover:bg-[#1E2332] dark:border-white/15 font-bold text-base inline-flex items-center justify-center gap-2 select-none transition-colors"
            >
              <span>Dreapta</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {phase === 'ROUND_SUMMARY' && (
        <div className="rounded-xl bg-[#F3EDE0]/90 dark:bg-[#0F131C]/90 border border-[#1D4ED8]/35 dark:border-[#60A5FA]/35 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#1D4ED8] dark:text-[#60A5FA] mx-auto" />
          <h3 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Căciula a căzut, dar ciobanul nu se lasă!
          </h3>
          <p className="text-base leading-[1.7] text-[#292524] dark:text-[#DDD6C8]">
            Ai obținut <strong className="text-[#1D4ED8] dark:text-[#93C5FD] tabular-nums">{hud.score} puncte</strong>{' '}
            (ai rezistat <strong>{hud.elapsed} secunde</strong> și ai evitat de{' '}
            <strong>{hud.dodges} ori</strong> baltagul)
            {bestScore !== null ? ` · Record personal: ${bestScore} puncte.` : '.'}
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

const HerdCollectorGame: React.FC<{
  soundOn: boolean;
  onRunningChange: (running: boolean) => void;
}> = ({ soundOn, onRunningChange }) => {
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
    onRunningChange(phase === 'PLAYING');
  }, [phase, onRunningChange]);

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

  useEffect(() => {
    if (phase !== 'PLAYING') return;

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
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/10">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Strânge turma pe plai
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#CFC8BA] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Apasă rapid pe oile și mieii care apar pe pășunea din Tarcău timp de 35 de secunde, evitând lupii. Ai 3 vieți.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Oița albă aduce <strong>+10 puncte</strong>, oița neagră <strong>+20 puncte</strong>, mielușelul{' '}
              <strong>+25 puncte</strong>, iar atingerea unui lup scade <strong>1 viață</strong>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">Scor: {score}</span>
          <span className="text-[#44403C] dark:text-[#DDD6C8]">Timp: {timeLeft}s</span>
          <span className="text-[#2D6A4F] dark:text-[#6EE7B7]">Vieți: {lives}/3</span>
          <span className="text-[#57534E] dark:text-[#A9B0BE]">
            Record: {bestScore !== null ? `${bestScore} pct` : '—'}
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
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] mt-1">+25 pct</p>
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-[#44403C] dark:text-[#DDD6C8] text-center flex-1">
              {feedback}
            </p>
            <button
              type="button"
              onClick={() => finishRound(scoreRef.current)}
              className="px-3 py-1 rounded-md text-xs font-semibold bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-[#44403C] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#DDD6C8] transition-colors"
            >
              Oprește runda
            </button>
          </div>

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
                className={`h-24 sm:h-28 rounded-xl border transition-transform duration-150 active:scale-95 flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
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
        <div className="rounded-xl bg-[#F3EDE0]/90 dark:bg-[#0F131C]/90 border border-[#1D4ED8]/35 dark:border-[#60A5FA]/35 p-6 sm:p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#1D4ED8] dark:text-[#60A5FA] mx-auto" />
          <h3 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Runda s-a încheiat!
          </h3>
          <p className="text-base leading-[1.7] text-[#292524] dark:text-[#DDD6C8]">
            Ai adunat <strong className="text-[#1D4ED8] dark:text-[#93C5FD] tabular-nums">{score} puncte</strong> pe plaiurile din Tarcău
            {bestScore !== null ? ` · Record personal: ${bestScore} puncte.` : '.'}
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

const BaltagPairsGame: React.FC<{
  soundOn: boolean;
  onRunningChange: (running: boolean) => void;
}> = ({ soundOn, onRunningChange }) => {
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
    onRunningChange(isPlaying);
  }, [isPlaying, onRunningChange]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      onRunningChange(false);
    };
  }, [onRunningChange]);

  const resetGame = () => {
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
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/10">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Perechi din Baltagul
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#CFC8BA] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Ai 12 cartonașe ascunse (6 perechi de motive din roman). Întoarce câte două pe rând până le descoperi pe toate.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Fiecare pereche potrivită aduce <strong>+50 puncte</strong>, iar terminarea din mai puțin de 14 mutări adaugă bonus de memorie (+20 pct pentru fiecare mutare economisită).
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

      <div
        role="status"
        className={`rounded-lg px-4 py-2.5 text-base leading-[1.7] font-medium border text-justify transition-colors ${
          pairFeedback.tone === 'match' || pairFeedback.tone === 'win'
            ? 'bg-[#DCFCE7]/70 border-[#16A34A]/40 text-[#14532D] dark:bg-[#132C1E]/85 dark:border-[#34D399]/40 dark:text-[#A7F3D0]'
            : pairFeedback.tone === 'mismatch'
              ? 'bg-[#FEE2E2]/85 border-[#DC2626]/50 text-[#991B1B] dark:bg-[#3A171B]/85 dark:border-[#F87171]/45 dark:text-[#FCA5A5]'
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
              className={`min-h-[112px] rounded-xl p-3 border text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                isMatched
                  ? 'bg-[#DCFCE7]/75 border-[#16A34A]/50 dark:bg-[#132C1E]/85 dark:border-[#34D399]/50'
                  : isMismatch
                    ? 'bg-[#FEE2E2] border-[#DC2626] dark:bg-[#3A171B] dark:border-[#F87171] shadow-sm'
                    : isRevealed
                      ? 'bg-white border-[#1D4ED8]/70 dark:bg-[#1B2030] dark:border-[#60A5FA]/70 shadow-sm'
                      : 'bg-[#EFE8DA]/90 hover:bg-[#E7DEC9] border-[#1C1917]/15 dark:bg-[#151924] dark:hover:bg-[#1C2130] dark:border-[#60A5FA]/25 cursor-pointer'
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
            Bravo! Ai obținut {score} puncte și ai descoperit toate cele 6 perechi în {moves} mutări!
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
  { word: 'BALTAG', clue: 'Unealta cu două tăișuri care dă titlul romanului și devine instrumentul dreptății.' },
  { word: 'LUPU', clue: 'Câinele credincios care nu-și părăsește stăpânul și o conduce pe Vitoria în râpă.' },
  { word: 'TARCĂU', clue: 'Munții unde se află satul Măgura, locul de plecare al Vitoriei și al lui Gheorghiță.' },
  { word: 'DORNA', clue: 'Ținutul spre care a pornit Nechifor Lipan în toamnă ca să cumpere trei sute de oi.' },
  { word: 'SABASA', clue: 'Satul de pe celălalt versant unde Vitoria îl găsește pe câinele Lupu la un gospodar.' },
  { word: 'VITORIA', clue: 'Munteanca hotărâtă și ageră care pornește pe urmele soțului dispărut.' },
  { word: 'MINODORA', clue: 'Fiica Lipanilor, lăsată de mamă la Mănăstirea Văratic la mătușa Melania, fără gând de călugărie, înaintea drumului.' },
  { word: 'BORCA', clue: 'Localitate de pe valea Bistriței unde munteanca ia parte la un botez în drumul ei.' },
  { word: 'CRUCEA', clue: 'Satul unde Vitoria întâlnește o nuntă cu lăutari și urează mirilor belșug.' },
  { word: 'CALISTRAT', clue: 'Numele celui dintâi dintre cei doi tovarăși care l-au trădat pe Nechifor Lipan.' },
];

const RO_ALPHABET = [
  'A', 'Ă', 'Â', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Î', 'J',
  'L', 'M', 'N', 'O', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'U', 'V', 'Z',
];

const MAX_WORD_MISTAKES = 6;

const SecretWordGame: React.FC<{
  soundOn: boolean;
  onRunningChange: (running: boolean) => void;
}> = ({ soundOn, onRunningChange }) => {
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number | null>(() => readBestScore(STORAGE_BEST_WORDS));

  const current = WORD_PUZZLES[wordIndex];
  const letters = Array.from(current.word);

  const wrongGuesses = guessedLetters.filter((l) => !letters.includes(l));
  const mistakes = wrongGuesses.length;
  const isLost = mistakes >= MAX_WORD_MISTAKES;
  const isWon = letters.every((ch) => guessedLetters.includes(ch));
  const isPlaying = (guessedLetters.length > 0 || streak > 0) && !isWon && !isLost;

  useEffect(() => {
    onRunningChange(isPlaying);
  }, [isPlaying, onRunningChange]);

  useEffect(() => {
    return () => onRunningChange(false);
  }, [onRunningChange]);

  const handleLetterPick = (letter: string) => {
    if (isWon || isLost || guessedLetters.includes(letter)) return;
    const nextGuessed = [...guessedLetters, letter];
    setGuessedLetters(nextGuessed);

    if (letters.includes(letter)) {
      playTone(soundOn, 620, 0.09, 'sine', 0.08);
      const completedNow = letters.every((ch) => nextGuessed.includes(ch));
      if (completedNow) {
        const starsLeft = MAX_WORD_MISTAKES - mistakes;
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
      } else {
        setScore((prev) => prev + 10);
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
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-2 border-b border-[#1C1917]/10 dark:border-white/10">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/8">
            Cuvântul tainic
          </h2>
          <div className="text-sm sm:text-base leading-[1.65] text-[#44403C] dark:text-[#CFC8BA] text-justify">
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Instrucțiuni:</strong>{' '}
              Citește indiciul din „Baltagul” și alege literele potrivite înainte să se stingă cele 6 stele de pe cerul nopții.
            </p>
            <p className="indent-7">
              <strong className="text-[#1C1917] dark:text-[#F6F1E7]">Punctaj:</strong>{' '}
              Fiecare literă ghicită aduce <strong>+10 puncte</strong>, cuvântul complet <strong>+50 puncte</strong>, plus{' '}
              <strong>+10 puncte</strong> pentru fiecare stea rămasă aprinsă.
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

      <div className="rounded-xl bg-[#F3EDE0]/85 dark:bg-[#0F131C]/90 border border-[#1C1917]/12 dark:border-white/10 p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-center gap-2" aria-label={`Stele rămase: ${MAX_WORD_MISTAKES - mistakes}`}>
          {Array.from({ length: MAX_WORD_MISTAKES }).map((_, idx) => {
            const active = idx < MAX_WORD_MISTAKES - mistakes;
            return (
              <span
                key={idx}
                className={`text-xl transition-opacity ${
                  active
                    ? 'text-[#1D4ED8] dark:text-[#93C5FD] opacity-100'
                    : 'text-[#A8A29E] dark:text-[#475569] opacity-30'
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
            const visible = isLost || guessedLetters.includes(ch);
            return (
              <span
                key={idx}
                className={`w-10 h-12 sm:w-12 sm:h-14 rounded-lg border-b-2 flex items-center justify-center text-xl sm:text-2xl font-bold transition-colors ${
                  visible
                    ? isLost && !guessedLetters.includes(ch)
                      ? 'bg-[#FEE2E2]/80 border-[#DC2626] text-[#991B1B] dark:bg-[#3B171B] dark:border-[#F87171] dark:text-[#FCA5A5]'
                      : 'bg-white border-[#1D4ED8] text-[#1C1917] dark:bg-[#1B2030] dark:border-[#60A5FA] dark:text-[#F6F1E7]'
                    : 'bg-[#FBF8F1]/60 border-[#1C1917]/30 text-transparent dark:bg-[#161A24] dark:border-white/25'
                }`}
              >
                {visible ? ch : '_'}
              </span>
            );
          })}
        </div>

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
                ? `Minunat! Ai descoperit cuvântul „${current.word}”! (Scor total: ${score} pct)`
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
              const picked = guessedLetters.includes(letter);
              const hit = picked && letters.includes(letter);
              const miss = picked && !letters.includes(letter);

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={picked}
                  onClick={() => handleLetterPick(letter)}
                  className={`min-w-[40px] h-11 px-2.5 rounded-lg border text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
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
  const [soundOn, setSoundOn] = useState<boolean>(true);

  const handleBackClick = () => {
    if (isGameRunning) {
      onRequestExitWarning(true);
      return;
    }
    onBackToLessons();
  };

  const handleConfirmLeaveGame = () => {
    onRequestExitWarning(false);
    onGameRunningChange(false);
    onBackToLessons();
  };

  const handlePickGame = (id: GameSubId) => {
    if (id === activeGame) return;
    onRequestExitWarning(false);
    onGameRunningChange(false);
    onSelectGame(id);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Strip inside Joacă: Înapoi la lecții */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackClick}
          aria-disabled={isGameRunning}
          title={
            isGameRunning
              ? 'Joc în desfășurare — apăsați pentru detalii'
              : 'Înapoi la lecții'
          }
          className={`group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
            isGameRunning
              ? 'bg-[#EFE8DA]/60 border-dashed border-[#1D4ED8]/45 text-[#6B645C] dark:bg-[#171B26]/60 dark:border-[#60A5FA]/35 dark:text-[#9CA3B0] cursor-not-allowed'
              : 'bg-[#EFE8DA] hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#EAE4D7]'
          }`}
        >
          {isGameRunning ? (
            <Lock className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
          ) : (
            <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] group-hover:-translate-x-0.5 transition-transform shrink-0" />
          )}
          <span>Înapoi la lecții</span>
        </button>
      </div>

      {/* Warning when trying to exit while a game is running */}
      {showExitWarning && isGameRunning && (
        <div
          role="alertdialog"
          aria-labelledby="exit-game-warning-title"
          className="rounded-xl bg-[#FEF2F2] dark:bg-[#2F1519] border border-[#DC2626]/55 dark:border-[#F87171]/50 p-4 sm:p-5 space-y-3 shadow-md"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#DC2626] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p
                id="exit-game-warning-title"
                className="text-sm sm:text-base font-bold text-[#991B1B] dark:text-[#FCA5A5]"
              >
                Un joc este în desfășurare!
              </p>
              <p className="text-sm text-[#7F1D1D] dark:text-[#FECACA]/90 leading-relaxed">
                Revenirea la lecții acum va duce la pierderea punctajului obținut și la restartarea jocului de la început.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => onRequestExitWarning(false)}
              className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-xs sm:text-sm font-bold transition-colors"
            >
              Continuă jocul
            </button>
            <button
              type="button"
              onClick={handleConfirmLeaveGame}
              className="px-4 py-2 rounded-lg bg-white/90 hover:bg-white border border-[#DC2626]/40 text-[#991B1B] dark:bg-[#181B24] dark:hover:bg-[#232734] dark:border-[#F87171]/40 dark:text-[#FCA5A5] text-xs sm:text-sm font-semibold transition-colors"
            >
              Renunță și revino la lecții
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
              className="group w-full rounded-xl border p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/18 dark:hover:border-[#60A5FA]/55"
            >
              <GameCardIllustration id={tab.id} />
              <span className="text-sm sm:text-base font-bold leading-snug break-words transition-colors text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Active Game Stage */}
      {activeGame && (
        <section className="rounded-xl bg-[#FBF8F1]/95 dark:bg-[#13161E]/90 border border-[#1C1917]/12 dark:border-white/10 p-5 sm:p-7">
          {activeGame === 'baltag' && (
            <BaltagDodgeGame soundOn={soundOn} onRunningChange={onGameRunningChange} />
          )}
          {activeGame === 'turma' && (
            <HerdCollectorGame soundOn={soundOn} onRunningChange={onGameRunningChange} />
          )}
          {activeGame === 'perechi' && (
            <BaltagPairsGame soundOn={soundOn} onRunningChange={onGameRunningChange} />
          )}
          {activeGame === 'cuvinte' && (
            <SecretWordGame soundOn={soundOn} onRunningChange={onGameRunningChange} />
          )}
        </section>
      )}
    </div>
  );
};
