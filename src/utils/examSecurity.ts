import type { GeneratedQuestion } from '../types';

export const EXAM_LOCK_STORAGE_KEY = 'baltagul_exam_lock_v1';
export const EXAM_TAB_ID_SESSION_KEY = 'baltagul_tab_id_v1';
export const ACTIVE_EXAM_SESSION_KEY = 'baltagul_active_exam_session_v1';

export interface DynamicExamTiming {
  questionCount: number;
  totalWords: number;
  readingSeconds: number;
  thinkingSeconds: number;
  selectionSeconds: number;
  reviewSeconds: number;
  rawTotalSeconds: number;
  totalMinutes: number;
  totalSeconds: number;
  readingLabel: string;
  thinkingAndActionLabel: string;
  reviewLabel: string;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function formatMinutesSecondsLabel(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} sec`;
  if (secs === 0) return `${mins} min.`;
  return `${mins} min. ${secs} sec`;
}

export function formatClockMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Calculează dinamic durata rezonabilă a testului pe baza:
 * - volumului real de text (enunțuri + toate cele 5 variante de răspuns) la ~105 cuv./min
 * - timpului de gândire și analiză ponderat pe dificultate (Ușor 14s, Mediu 18s, Dificil 22s, +3s pt. 2 variante)
 * - timpului de reacție motorie pentru bifare (5s / item)
 * - timpului de revizuire și autocorectare (10s / item, ex. 3 min. pt. 18 itemi)
 * Garantează minimum 15 min.
 */
export function calculateDynamicExamTiming(questions: GeneratedQuestion[]): DynamicExamTiming {
  let totalWords = 0;
  let thinkingSeconds = 0;

  for (const q of questions) {
    totalWords += countWords(q.prompt);
    for (const opt of q.options) {
      totalWords += countWords(opt.text);
    }

    if (q.difficulty === 'Ușor') {
      thinkingSeconds += 14;
    } else if (q.difficulty === 'Mediu') {
      thinkingSeconds += 18;
    } else {
      thinkingSeconds += 22;
    }

    if (q.correctCount > 1) {
      thinkingSeconds += 3;
    }
  }

  // Lectură atentă a întrebărilor și variantelor-capcană (~105 cuvinte/minut)
  const readingSeconds = Math.round((totalWords / 105) * 60);
  // Reacție pentru bifare și derulare (5 secunde / item)
  const selectionSeconds = questions.length * 5;
  // Timp dedicat pentru revizuire și autocorectare (10 secunde / item)
  const reviewSeconds = questions.length * 10;

  const rawTotalSeconds = readingSeconds + thinkingSeconds + selectionSeconds + reviewSeconds;
  const totalMinutes = Math.max(15, Math.round(rawTotalSeconds / 60));
  const totalSeconds = totalMinutes * 60;

  return {
    questionCount: questions.length,
    totalWords,
    readingSeconds,
    thinkingSeconds,
    selectionSeconds,
    reviewSeconds,
    rawTotalSeconds,
    totalMinutes,
    totalSeconds,
    readingLabel: formatMinutesSecondsLabel(readingSeconds),
    thinkingAndActionLabel: formatMinutesSecondsLabel(thinkingSeconds + selectionSeconds),
    reviewLabel: formatMinutesSecondsLabel(reviewSeconds),
  };
}

export function getOrCreateTabId(): string {
  try {
    const existing = sessionStorage.getItem(EXAM_TAB_ID_SESSION_KEY);
    if (existing) return existing;
    const generated = `tab_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    sessionStorage.setItem(EXAM_TAB_ID_SESSION_KEY, generated);
    return generated;
  } catch {
    return 'tab_fallback';
  }
}

interface StoredExamLock {
  tabId: string;
  expiresAt: number;
  heartbeatAt: number;
}

export function acquireOrRefreshExamLock(expiresAt: number) {
  try {
    const lock: StoredExamLock = {
      tabId: getOrCreateTabId(),
      expiresAt,
      heartbeatAt: Date.now(),
    };
    localStorage.setItem(EXAM_LOCK_STORAGE_KEY, JSON.stringify(lock));
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
}

export function releaseExamLock() {
  try {
    const raw = localStorage.getItem(EXAM_LOCK_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<StoredExamLock>;
    if (!parsed.tabId || parsed.tabId === getOrCreateTabId()) {
      localStorage.removeItem(EXAM_LOCK_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function isExamLockedByAnotherTab(): boolean {
  try {
    const raw = localStorage.getItem(EXAM_LOCK_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<StoredExamLock>;
    if (!parsed.tabId || !parsed.expiresAt || !parsed.heartbeatAt) return false;

    const now = Date.now();
    // Expiră dacă testul a depășit limita sau dacă tab-ul sursă a fost închis fără curățare (>15s fără heartbeat)
    if (now >= parsed.expiresAt || now - parsed.heartbeatAt > 15000) {
      localStorage.removeItem(EXAM_LOCK_STORAGE_KEY);
      return false;
    }

    return parsed.tabId !== getOrCreateTabId();
  } catch {
    return false;
  }
}
