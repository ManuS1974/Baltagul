import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Eye,
  Lock,
  Play,
  RefreshCw,
  ShieldAlert,
  Square,
  XCircle,
} from 'lucide-react';
import { generateQuizTest } from '../data/quizBank';
import type { GeneratedQuestion, QuestionResult } from '../types';
import {
  ACTIVE_EXAM_SESSION_KEY,
  acquireOrRefreshExamLock,
  calculateDynamicExamTiming,
  formatClockMMSS,
  formatMinutesSecondsLabel,
  releaseExamLock,
} from '../utils/examSecurity';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const SESSION_KEY = 'baltagul_last_quiz_ids';

type ExamPhase = 'READY' | 'RUNNING' | 'FINISHED';
type FinishReason = 'manual' | 'timeout' | 'tab_switch' | 'forfeit';

interface PersistedExamSession {
  questions: GeneratedQuestion[];
  answers: Record<string, string[]>;
  startedAt: number;
  durationSec: number;
  tabWarnings: number;
}

function createFreshQuestions(): GeneratedQuestion[] {
  let previousIds: string[] = [];
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) previousIds = JSON.parse(saved);
  } catch {
    previousIds = [];
  }
  const generated = generateQuizTest(previousIds);
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(generated.map((q) => q.id)));
  } catch {
    // ignore storage errors in restricted iframes
  }
  return generated;
}

function readPersistedActiveSession(): PersistedExamSession | null {
  try {
    const raw = sessionStorage.getItem(ACTIVE_EXAM_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedExamSession>;
    if (
      !Array.isArray(parsed.questions) ||
      parsed.questions.length === 0 ||
      typeof parsed.startedAt !== 'number' ||
      typeof parsed.durationSec !== 'number'
    ) {
      return null;
    }
    return {
      questions: parsed.questions,
      answers: parsed.answers ?? {},
      startedAt: parsed.startedAt,
      durationSec: parsed.durationSec,
      tabWarnings: typeof parsed.tabWarnings === 'number' ? parsed.tabWarnings : 0,
    };
  } catch {
    return null;
  }
}

function clearPersistedActiveSession() {
  try {
    sessionStorage.removeItem(ACTIVE_EXAM_SESSION_KEY);
  } catch {
    // ignore
  }
}

function evaluateQuestion(
  question: GeneratedQuestion,
  selectedIds: string[]
): QuestionResult {
  const correctIds = new Set(question.options.filter((o) => o.isCorrect).map((o) => o.id));
  const selectedSet = new Set(selectedIds);

  let correctSelected = 0;
  let wrongSelected = 0;

  for (const id of selectedSet) {
    if (correctIds.has(id)) {
      correctSelected++;
    } else {
      wrongSelected++;
    }
  }

  let earnedPoints = 0;
  if (question.correctCount === 1) {
    if (correctSelected === 1 && wrongSelected === 0) {
      earnedPoints = 1;
    } else if (correctSelected === 1 && wrongSelected === 1) {
      earnedPoints = 0.5;
    } else {
      earnedPoints = 0;
    }
  } else {
    // 2 variante corecte: +0.5 pentru fiecare corectă, -0.5 pentru fiecare greșită, minim 0
    const raw = correctSelected * 0.5 - wrongSelected * 0.5;
    earnedPoints = Math.max(0, Math.min(1, raw));
  }

  const status: QuestionResult['status'] =
    earnedPoints === 1 ? 'correct' : earnedPoints > 0 ? 'partial' : 'wrong';

  return {
    questionId: question.id,
    selectedOptionIds: selectedIds,
    earnedPoints,
    maxPoints: 1,
    status,
  };
}

interface QuizEngineProps {
  onBackToLessons: () => void;
  onExamActiveChange: (active: boolean) => void;
  externalExitRequestTick?: number;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  onBackToLessons,
  onExamActiveChange,
  externalExitRequestTick = 0,
}) => {
  const initialSaved = useMemo(() => readPersistedActiveSession(), []);

  const [questions, setQuestions] = useState<GeneratedQuestion[]>(() =>
    initialSaved ? initialSaved.questions : createFreshQuestions()
  );
  const timing = useMemo(() => calculateDynamicExamTiming(questions), [questions]);

  const initialExpired = Boolean(
    initialSaved && Date.now() >= initialSaved.startedAt + initialSaved.durationSec * 1000
  );

  const [examPhase, setExamPhase] = useState<ExamPhase>(() => {
    if (!initialSaved) return 'READY';
    return initialExpired ? 'FINISHED' : 'RUNNING';
  });
  const [answers, setAnswers] = useState<Record<string, string[]>>(() =>
    initialSaved ? initialSaved.answers : {}
  );
  const [startedAt, setStartedAt] = useState<number | null>(() =>
    initialSaved ? initialSaved.startedAt : null
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    if (!initialSaved) return calculateDynamicExamTiming(questions).totalSeconds;
    const left = Math.ceil(
      (initialSaved.startedAt + initialSaved.durationSec * 1000 - Date.now()) / 1000
    );
    return Math.max(0, left);
  });
  const [elapsedSecondsOnFinish, setElapsedSecondsOnFinish] = useState<number>(() => {
    if (initialSaved && initialExpired) return initialSaved.durationSec;
    return 0;
  });
  const [tabWarnings, setTabWarnings] = useState<number>(() =>
    initialSaved ? initialSaved.tabWarnings : 0
  );
  const [finishReason, setFinishReason] = useState<FinishReason>(() =>
    initialExpired ? 'timeout' : 'manual'
  );
  const [showReview, setShowReview] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);

  const phaseRef = useRef<ExamPhase>(examPhase);
  const startedAtRef = useRef<number | null>(startedAt);
  const durationSecRef = useRef<number>(timing.totalSeconds);

  useEffect(() => {
    phaseRef.current = examPhase;
  }, [examPhase]);

  useEffect(() => {
    startedAtRef.current = startedAt;
  }, [startedAt]);

  useEffect(() => {
    durationSecRef.current = timing.totalSeconds;
  }, [timing.totalSeconds]);

  // Clear expired session right away on mount if needed
  useEffect(() => {
    if (initialExpired) {
      clearPersistedActiveSession();
      releaseExamLock();
    }
  }, [initialExpired]);

  // Notify App.tsx whenever active exam lock state changes
  useEffect(() => {
    onExamActiveChange(examPhase === 'RUNNING');
    return () => {
      onExamActiveChange(false);
    };
  }, [examPhase, onExamActiveChange]);

  // Show exit confirmation if App blocked a Back / hash navigation attempt during RUNNING
  useEffect(() => {
    if (externalExitRequestTick > 0 && phaseRef.current === 'RUNNING') {
      setShowExitConfirm(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [externalExitRequestTick]);

  const finishExam = useCallback((reason: FinishReason) => {
    if (phaseRef.current !== 'RUNNING') return;
    const now = Date.now();
    const start = startedAtRef.current ?? now;
    const elapsed = Math.min(
      durationSecRef.current,
      Math.max(1, Math.round((now - start) / 1000))
    );

    phaseRef.current = 'FINISHED';
    setElapsedSecondsOnFinish(elapsed);
    setFinishReason(reason);
    setExamPhase('FINISHED');
    setShowExitConfirm(false);
    clearPersistedActiveSession();
    releaseExamLock();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Persist running session to sessionStorage (resilient to F5 refresh)
  useEffect(() => {
    if (examPhase !== 'RUNNING' || startedAt === null) return;
    try {
      const payload: PersistedExamSession = {
        questions,
        answers,
        startedAt,
        durationSec: timing.totalSeconds,
        tabWarnings,
      };
      sessionStorage.setItem(ACTIVE_EXAM_SESSION_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [examPhase, questions, answers, startedAt, timing.totalSeconds, tabWarnings]);

  // Cross-tab lock heartbeat + strict countdown timer
  useEffect(() => {
    if (examPhase !== 'RUNNING' || startedAt === null) return;

    const expiresAt = startedAt + timing.totalSeconds * 1000;
    acquireOrRefreshExamLock(expiresAt);

    const tick = () => {
      const leftMs = expiresAt - Date.now();
      if (leftMs <= 0) {
        setRemainingSeconds(0);
        finishExam('timeout');
        return;
      }
      setRemainingSeconds(Math.ceil(leftMs / 1000));
    };

    tick();
    const timerId = window.setInterval(tick, 500);
    const heartbeatId = window.setInterval(() => {
      acquireOrRefreshExamLock(expiresAt);
    }, 4000);

    const onPageHide = () => {
      releaseExamLock();
    };
    window.addEventListener('pagehide', onPageHide);

    return () => {
      window.clearInterval(timerId);
      window.clearInterval(heartbeatId);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [examPhase, startedAt, timing.totalSeconds, finishExam]);

  // Detect tab switch / window minimization during active exam
  useEffect(() => {
    if (examPhase !== 'RUNNING') return;

    const onVisibilityChange = () => {
      if (document.visibilityState !== 'hidden' || phaseRef.current !== 'RUNNING') return;
      // Ignore tiny initial transitions (< 1.2s after pressing start)
      if (startedAtRef.current && Date.now() - startedAtRef.current < 1200) return;

      setTabWarnings((prev) => {
        const next = prev + 1;
        if (next >= 2) {
          finishExam('tab_switch');
        }
        return next;
      });
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [examPhase, finishExam]);

  const handleStartExam = () => {
    const now = Date.now();
    setAnswers({});
    setTabWarnings(0);
    setShowReview(false);
    setShowExitConfirm(false);
    setStartedAt(now);
    setRemainingSeconds(timing.totalSeconds);
    setExamPhase('RUNNING');
    acquireOrRefreshExamLock(now + timing.totalSeconds * 1000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegenerateTest = () => {
    if (examPhase === 'RUNNING') return;
    const currentIds = questions.map((q) => q.id);
    const fresh = generateQuizTest(currentIds);
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(fresh.map((q) => q.id)));
    } catch {
      // ignore
    }
    clearPersistedActiveSession();
    releaseExamLock();
    const freshTiming = calculateDynamicExamTiming(fresh);
    setQuestions(fresh);
    setAnswers({});
    setStartedAt(null);
    setRemainingSeconds(freshTiming.totalSeconds);
    setTabWarnings(0);
    setShowReview(false);
    setShowExitConfirm(false);
    setExamPhase('READY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackClick = () => {
    if (examPhase === 'RUNNING') {
      setShowExitConfirm(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    clearPersistedActiveSession();
    releaseExamLock();
    onBackToLessons();
  };

  const handleForfeitAndExit = () => {
    clearPersistedActiveSession();
    releaseExamLock();
    phaseRef.current = 'FINISHED';
    onExamActiveChange(false);
    onBackToLessons();
  };

  const handleAbortTestToStart = () => {
    clearPersistedActiveSession();
    releaseExamLock();
    phaseRef.current = 'READY';
    setExamPhase('READY');
    setStartedAt(null);
    setAnswers({});
    setRemainingSeconds(timing.totalSeconds);
    setTabWarnings(0);
    setShowReview(false);
    setShowExitConfirm(false);
    onExamActiveChange(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleOption = (questionId: string, optionId: string) => {
    if (examPhase !== 'RUNNING') return;
    setAnswers((prev) => {
      const existing = prev[questionId] ?? [];
      if (existing.includes(optionId)) {
        return { ...prev, [questionId]: existing.filter((id) => id !== optionId) };
      }
      return { ...prev, [questionId]: [...existing, optionId] };
    });
  };

  const answeredCount = useMemo(
    () => questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length,
    [questions, answers]
  );

  const results = useMemo(() => {
    if (examPhase !== 'FINISHED') return null;
    const perQuestion = questions.map((q) => evaluateQuestion(q, answers[q.id] ?? []));
    const totalPoints = perQuestion.reduce((acc, r) => acc + r.earnedPoints, 0);
    const maxPoints = questions.length;
    const percentage = Math.round((totalPoints / maxPoints) * 100);

    const fullCorrectCount = perQuestion.filter((r) => r.status === 'correct').length;
    const partialCount = perQuestion.filter((r) => r.status === 'partial').length;
    const wrongCount = perQuestion.filter((r) => r.status === 'wrong').length;

    return {
      perQuestion,
      totalPoints,
      maxPoints,
      percentage,
      fullCorrectCount,
      partialCount,
      wrongCount,
    };
  }, [examPhase, questions, answers]);

  const easyCount = useMemo(
    () => questions.filter((q) => q.difficulty === 'Ușor').length,
    [questions]
  );
  const mediumCount = useMemo(
    () => questions.filter((q) => q.difficulty === 'Mediu').length,
    [questions]
  );
  const hardCount = useMemo(
    () => questions.filter((q) => q.difficulty === 'Dificil').length,
    [questions]
  );

  const isUrgent = remainingSeconds <= 300;

  return (
    <div className="space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
        <button
          type="button"
          onClick={handleBackClick}
          title={
            examPhase === 'RUNNING'
              ? 'Mod examen activ — apăsați pentru opțiuni'
              : 'Înapoi la lecții'
          }
          className={`group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
            examPhase === 'RUNNING'
              ? 'bg-[#EFE8DA]/65 border-dashed border-[#1D4ED8]/45 text-[#57534E] dark:bg-[#171B26]/70 dark:border-[#60A5FA]/35 dark:text-[#9CA3B0]'
              : 'bg-[#EFE8DA] hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#EAE4D7]'
          }`}
        >
          {examPhase === 'RUNNING' ? (
            <Lock className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
          ) : (
            <ArrowLeft className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] group-hover:-translate-x-0.5 transition-transform shrink-0" />
          )}
          <span>Înapoi la lecții</span>
        </button>

        {examPhase !== 'RUNNING' ? (
          <button
            type="button"
            onClick={handleRegenerateTest}
            className="inline-flex items-center justify-center text-center gap-2 px-5 py-2 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1D4ED8]/35 text-sm font-semibold text-[#1E40AF] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-[#60A5FA]/35 dark:text-[#93C5FD] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>Alt test</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8]/30 text-xs sm:text-sm font-semibold text-[#1E40AF] dark:bg-[#171B26] dark:border-[#60A5FA]/30 dark:text-[#93C5FD]">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>Mod examen activ · Lecții blocate</span>
          </div>
        )}
      </div>

      {/* Early Exit Confirmation Dialog during RUNNING */}
      {showExitConfirm && examPhase === 'RUNNING' && (
        <div
          role="alertdialog"
          aria-labelledby="exam-exit-warning-title"
          className="rounded-xl bg-[#FEF2F2] dark:bg-[#2F1519] border border-[#DC2626]/55 dark:border-[#F87171]/50 p-4 sm:p-5 space-y-3 shadow-md"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#DC2626] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p
                id="exam-exit-warning-title"
                className="text-sm sm:text-base font-bold text-[#991B1B] dark:text-[#FCA5A5]"
              >
                Mod examen activ — accesul la lecții este blocat!
              </p>
              <p className="text-sm text-[#7F1D1D] dark:text-[#FECACA]/90 leading-relaxed">
                Nu puteți consulta lecțiile în timpul testului. Dacă ieșiți acum, testul se va încheia automat cu răspunsurile completate până în acest moment (sau puteți să îl predați acum pentru a vedea punctajul).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowExitConfirm(false)}
              className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-xs sm:text-sm font-bold transition-colors"
            >
              Continuă testul
            </button>
            <button
              type="button"
              onClick={() => finishExam('forfeit')}
              className="px-4 py-2 rounded-lg bg-white/90 hover:bg-white border border-[#1D4ED8]/40 text-[#1E40AF] dark:bg-[#181B24] dark:hover:bg-[#232734] dark:border-[#60A5FA]/40 dark:text-[#93C5FD] text-xs sm:text-sm font-semibold transition-colors"
            >
              Predă testul și vezi punctajul
            </button>
            <button
              type="button"
              onClick={handleForfeitAndExit}
              className="px-4 py-2 rounded-lg bg-white/90 hover:bg-white border border-[#DC2626]/40 text-[#991B1B] dark:bg-[#181B24] dark:hover:bg-[#232734] dark:border-[#F87171]/40 dark:text-[#FCA5A5] text-xs sm:text-sm font-semibold transition-colors"
            >
              Încheie și revino la lecții
            </button>
          </div>
        </div>
      )}

      {/* PHASE 1: READY — Pre-exam screen showing rules first and dynamic parameters */}
      {examPhase === 'READY' && (
        <section
          aria-label="Reguli de desfășurare în Mod examen"
          className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/30 dark:bg-[#12151E] dark:border-[#60A5FA]/30 p-5 sm:p-8 space-y-6"
        >
          <div className="space-y-3.5 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8] dark:text-[#60A5FA]">
              <BookOpenCheck className="w-4 h-4 shrink-0" />
              <span>Mod examen cronometrat</span>
            </div>
            <h2 className="heading-section font-bold text-[#1C1917] dark:text-[#F6F1E7] text-center">
              Reguli de desfășurare
            </h2>

            {/* Exam Mode Rules replacing the previous conditions text */}
            <div className="rounded-xl bg-[#F3EDE0]/85 border border-[#1C1917]/10 dark:bg-[#0E1119] dark:border-white/10 p-4 sm:p-5 space-y-2 text-sm sm:text-base text-[#292524] dark:text-[#DDD6C8]">
              <ul className="list-disc pl-5 space-y-2 leading-[1.6] text-justify">
                <li>
                  La fiecare item bifați <strong>1 sau maximum 2 variante corecte</strong>. Rezultatul și justificările se afișează exclusiv după finalizare.
                </li>
                <li>
                  Din momentul pornirii, <strong>accesul la lecții și la paginile de studiu este blocat</strong> (inclusiv în alte taburi ale aceluiași browser și prin butonul „Înapoi”).
                </li>
                <li>
                  Părăsirea ferestrei sau schimbarea tabului afișează un avertisment la prima abatere, iar la a doua abatere <strong>testul se predă automat</strong>.
                </li>
                <li>
                  La expirarea celor <strong>{timing.totalMinutes} minute</strong>, testul se finalizează automat și calculează punctajul pentru răspunsurile bifate până la limită.
                </li>
              </ul>
            </div>
          </div>

          {/* Calculated Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#0D1017] dark:border-white/10 p-4 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#9CA3B0] block">
                Structură test
              </span>
              <span className="font-mono-num text-xl font-bold text-[#1C1917] dark:text-[#F6F1E7] block">
                {timing.questionCount} itemi
              </span>
              <span className="text-xs text-[#44403C] dark:text-[#CFC8BA] block">
                {easyCount} ușori · {mediumCount} medii · {hardCount} dificili
              </span>
            </div>

            <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#0D1017] dark:border-white/10 p-4 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#9CA3B0] block">
                Volum de text
              </span>
              <span className="font-mono-num text-xl font-bold text-[#1C1917] dark:text-[#F6F1E7] block">
                {timing.totalWords} cuvinte
              </span>
              <span className="text-xs text-[#44403C] dark:text-[#CFC8BA] block">
                Enunțuri + 90 variante de răspuns
              </span>
            </div>

            <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#0D1017] dark:border-white/10 p-4 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#9CA3B0] block">
                Citire + Gândire
              </span>
              <span className="font-mono-num text-base font-bold text-[#1E40AF] dark:text-[#93C5FD] block">
                {timing.readingLabel} citire
              </span>
              <span className="text-xs text-[#44403C] dark:text-[#CFC8BA] block">
                + {timing.thinkingAndActionLabel} gândire și bifare
              </span>
            </div>

            <div className="rounded-xl bg-[#EFF6FF] border border-[#1D4ED8]/45 dark:bg-[#172033] dark:border-[#60A5FA]/45 p-4 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] block">
                Timp total alocat
              </span>
              <span className="font-mono-num text-2xl font-extrabold text-[#1D4ED8] dark:text-[#93C5FD] block">
                {timing.totalMinutes} minute
              </span>
              <span className="text-xs text-[#1E40AF] dark:text-[#BFDBFE] block">
                Cronometru invers de la start
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStartExam}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-base font-bold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>Începe testul ({timing.totalMinutes} minute)</span>
            </button>
          </div>
        </section>
      )}

      {/* PHASE 2: RUNNING — Compact Floating HUD + All 18 Items */}
      {examPhase === 'RUNNING' && (
        <div className="space-y-4">
          {/* Compact Floating Timer HUD: Stop symbol button on left, remaining time, and items count */}
          <div
            className={`fixed top-14 sm:top-16 right-3 sm:right-6 z-40 rounded-xl border px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xl backdrop-blur-md flex items-center gap-2 sm:gap-2.5 transition-colors ${
              isUrgent
                ? 'bg-[#FEF2F2]/98 border-[#DC2626]/75 text-[#DC2626] dark:bg-[#3A171B]/98 dark:border-[#F87171]/75 dark:text-[#FCA5A5]'
                : 'bg-[#FBF8F1]/98 border-[#1D4ED8]/40 text-[#1C1917] dark:bg-[#12151E]/98 dark:border-[#60A5FA]/40 dark:text-[#F6F1E7]'
            }`}
          >
            {/* Buton oprire test ca simbol în stânga */}
            <button
              type="button"
              onClick={handleAbortTestToStart}
              title="Oprește testul"
              aria-label="Oprește testul"
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EFE8DA] hover:bg-[#DC2626] hover:text-white dark:bg-[#1C2130] dark:hover:bg-[#DC2626] dark:hover:text-white text-[#DC2626] dark:text-[#FCA5A5] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>

            {/* Timpul rămas - roșu când mai sunt <= 5 minute */}
            <span
              aria-live="polite"
              className={`font-mono-num font-bold text-base sm:text-lg tabular-nums leading-none ${
                isUrgent
                  ? 'text-[#DC2626] dark:text-[#F87171] animate-pulse'
                  : 'text-[#1D4ED8] dark:text-[#93C5FD]'
              }`}
            >
              {formatClockMMSS(remainingSeconds)}
            </span>

            <span className="text-[#A8A29E] dark:text-[#64748B] text-xs" aria-hidden="true">
              ·
            </span>

            {/* Număr itemi bifați în forma „3/18”, fără niciun alt cuvânt */}
            <span className="font-mono-num font-bold text-xs sm:text-sm tabular-nums text-[#44403C] dark:text-[#DDD6C8] leading-none">
              {answeredCount}/{questions.length}
            </span>
          </div>

          {tabWarnings === 1 && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/55 text-[#991B1B] dark:bg-[#2F1519] dark:border-[#F87171]/50 dark:text-[#FCA5A5] px-4 py-3 flex items-start gap-3 text-sm sm:text-base font-medium"
            >
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-justify">
                <strong>Avertisment (1/2):</strong> Ați părăsit fereastra testului. La o a doua părăsire a paginii sau schimbare de tab, testul se va preda automat cu răspunsurile curente.
              </p>
            </div>
          )}

          <div className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#12151E] dark:border-white/10 px-4 py-3 text-sm sm:text-base text-[#44403C] dark:text-[#CFC8BA]">
            <p className="leading-[1.65] text-justify">
              Bifați <strong className="text-[#1C1917] dark:text-[#F6F1E7]">1 sau maximum 2 variante corecte</strong> la fiecare dintre cei 18 itemi ({timing.totalWords} cuvinte · {timing.totalMinutes} minute alocate).
            </p>
          </div>

          <div className="space-y-3">
            {questions.map((q, qIdx) => (
              <section
                key={q.id}
                className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#13161E] dark:border-white/10 p-4 sm:p-5 space-y-3 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#57534E] dark:text-[#9CA3B0]">
                  <span className="font-mono-num text-[#1D4ED8] dark:text-[#60A5FA]">
                    Item {qIdx + 1} / {questions.length}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-justify text-[#1C1917] dark:text-[#F6F1E7] leading-[1.7] break-words">
                  {q.prompt}
                </h3>

                <div className="space-y-1.5" role="group" aria-label={`Variante de răspuns pentru itemul ${qIdx + 1}`}>
                  {q.options.map((opt, optIdx) => {
                    const selected = (answers[q.id] ?? []).includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 border cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#1D4ED8]/10 border-[#1D4ED8]/65 text-[#1C1917] dark:bg-[#60A5FA]/14 dark:border-[#60A5FA]/65 dark:text-[#F6F1E7]'
                            : 'bg-[#F3EDE0]/70 border-[#1C1917]/10 text-[#292524] hover:bg-[#EFE8DA] dark:bg-[#0F1219] dark:border-white/8 dark:text-[#D6CFC2] dark:hover:bg-[#171B26]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleOption(q.id, opt.id)}
                          className="mt-1.5 h-4 w-4 rounded accent-[#1D4ED8] dark:accent-[#60A5FA] shrink-0"
                        />
                        <span className="text-base leading-[1.7] text-justify break-words">
                          <span className="font-mono-num text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] mr-1.5">
                            {OPTION_LETTERS[optIdx]}.{' '}
                          </span>
                          {opt.text}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Finish CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#11141C] dark:border-[#60A5FA]/25 p-4 sm:p-5">
            <p className="text-base leading-[1.7] text-justify text-[#44403C] dark:text-[#A9B0BE]">
              Itemi completați:{' '}
              <span className="font-mono-num text-[#1C1917] dark:text-[#F6F1E7] font-semibold">
                {answeredCount} / {questions.length}
              </span>
              {answeredCount < questions.length && ' (itemii necompletați primesc 0 puncte)'}
            </p>
            <button
              type="button"
              onClick={() => finishExam('manual')}
              className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm sm:text-base font-semibold text-center transition-colors whitespace-nowrap shrink-0"
            >
              Finalizează și calculează punctajul
            </button>
          </div>
        </div>
      )}

      {/* PHASE 3: FINISHED — Score FIRST, Reason Banner, Review revealed on request */}
      {examPhase === 'FINISHED' && results && (
        <div className="space-y-6">
          {finishReason !== 'manual' && (
            <div
              role="status"
              className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/45 text-[#991B1B] dark:bg-[#2F1519] dark:border-[#F87171]/45 dark:text-[#FCA5A5] px-4 py-3.5 text-sm sm:text-base font-medium flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-justify">
                {finishReason === 'timeout' &&
                  `Timpul alocat (${timing.totalMinutes} minute) a expirat. Testul a fost predat automat cu răspunsurile bifate până la limită.`}
                {finishReason === 'tab_switch' &&
                  'Testul a fost predat automat deoarece fereastra de examen a fost părăsită de două ori în timpul rezolvării.'}
                {finishReason === 'forfeit' &&
                  'Testul a fost încheiat anticipat din Mod examen și evaluat pe baza itemilor completați.'}
              </p>
            </div>
          )}

          <section
            aria-label="Rezultatul final"
            className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/40 dark:bg-[#13161E] dark:border-[#60A5FA]/40 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  Punctaj total obținut
                </p>
                <div className="flex items-baseline justify-center md:justify-start gap-3 mt-2">
                  <span className="font-mono-num text-4xl sm:text-5xl font-bold text-[#1C1917] dark:text-[#F6F1E7]">
                    {results.totalPoints.toFixed(2).replace(/\.00$/, '')}
                  </span>
                  <span className="font-mono-num text-xl font-medium text-[#57534E] dark:text-[#9CA3B0]">
                    / {results.maxPoints} puncte ({results.percentage}%)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#9CA3B0] mt-2 font-mono-num">
                  Timp utilizat: {formatMinutesSecondsLabel(elapsedSecondsOnFinish)} din {timing.totalMinutes} min ({timing.totalWords} cuvinte)
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="inline-flex items-center justify-center text-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>
                    {showReview
                      ? 'Ascunde răspunsurile și justificările'
                      : 'Vezi răspunsurile corecte și justificările'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleRegenerateTest}
                  className="inline-flex items-center justify-center text-center gap-2 px-4 py-3 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/15 text-sm font-semibold text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/15 dark:text-[#EAE4D7] transition-colors whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4 shrink-0" />
                  <span>Alt test</span>
                </button>
              </div>
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#1C1917]/10 dark:border-white/10">
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#0E1118] dark:border-white/8 p-4 text-center">
                <span className="text-sm text-[#57534E] dark:text-[#9CA3B0] block">
                  Răspunsuri integrale
                </span>
                <span className="font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400 mt-1 block">
                  {results.fullCorrectCount} itemi
                </span>
              </div>
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#0E1118] dark:border-white/8 p-4 text-center">
                <span className="text-sm text-[#57534E] dark:text-[#9CA3B0] block">
                  Punctaj parțial
                </span>
                <span className="font-mono-num text-xl font-bold text-[#1D4ED8] dark:text-[#60A5FA] mt-1 block">
                  {results.partialCount} itemi
                </span>
              </div>
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#0E1118] dark:border-white/8 p-4 text-center">
                <span className="text-sm text-[#57534E] dark:text-[#9CA3B0] block">
                  Incorecte / Necompletate
                </span>
                <span className="font-mono-num text-xl font-bold text-rose-700 dark:text-rose-400 mt-1 block">
                  {results.wrongCount} itemi
                </span>
              </div>
            </div>
          </section>

          {/* Post-Score Detailed Review with Justifications & Novel Page Citations */}
          {showReview && (
            <section aria-label="Răspunsuri corecte și justificări" className="space-y-3.5">
              <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
                Verificarea răspunsurilor și sursele din roman
              </h3>

              {questions.map((q, qIdx) => {
                const res = results.perQuestion[qIdx];
                const selectedSet = new Set(res.selectedOptionIds);

                return (
                  <article
                    key={q.id}
                    className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#12151E] dark:border-white/10 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E] dark:text-[#9CA3B0]">
                        <span className="font-mono-num text-[#1D4ED8] dark:text-[#60A5FA]">
                          Item {qIdx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {q.correctCount === 1
                            ? '1 variantă corectă'
                            : '2 variante corecte'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-semibold">
                        {res.status === 'correct' && (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            Corect ({res.earnedPoints} / 1 p)
                          </span>
                        )}
                        {res.status === 'partial' && (
                          <span className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-[#60A5FA]">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            Parțial corect ({res.earnedPoints} / 1 p)
                          </span>
                        )}
                        {res.status === 'wrong' && (
                          <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                            <XCircle className="w-4 h-4 shrink-0" />
                            Greșit (0 / 1 p)
                          </span>
                        )}
                      </div>
                    </div>

                    <h4 className="text-base font-semibold text-justify text-[#1C1917] dark:text-[#F6F1E7] leading-[1.7] break-words">
                      {q.prompt}
                    </h4>

                    <div className="space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selectedSet.has(opt.id);
                        const isCorrect = opt.isCorrect;

                        let rowClass =
                          'bg-[#F3EDE0]/60 border-[#1C1917]/8 text-[#57534E] dark:bg-[#0D1017] dark:border-white/6 dark:text-[#9CA3B0]';
                        let tag = '';

                        if (isCorrect && isSelected) {
                          rowClass =
                            'bg-emerald-50 border-emerald-600/45 text-emerald-950 dark:bg-emerald-950/35 dark:border-emerald-500/45 dark:text-emerald-200';
                          tag = 'Ales · Corect';
                        } else if (isCorrect && !isSelected) {
                          rowClass =
                            'bg-emerald-50/65 border-emerald-600/30 text-emerald-900 dark:bg-emerald-950/20 dark:border-emerald-500/35 dark:text-emerald-300';
                          tag = 'Variantă corectă';
                        } else if (!isCorrect && isSelected) {
                          rowClass =
                            'bg-rose-50 border-rose-600/45 text-rose-950 dark:bg-rose-950/35 dark:border-rose-500/45 dark:text-rose-200';
                          tag = 'Ales · Greșit';
                        }

                        return (
                          <div
                            key={opt.id}
                            className={`rounded-lg px-3.5 py-2.5 border text-base flex flex-wrap items-center justify-between gap-2 ${rowClass}`}
                          >
                            <span className="leading-[1.7] text-justify break-words">
                              <span className="font-mono-num text-sm font-bold mr-1.5 opacity-85">
                                {OPTION_LETTERS[optIdx]}.{' '}
                              </span>
                              {opt.text}
                            </span>
                            {tag && <span className="text-xs font-semibold shrink-0">{tag}</span>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-lg bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#0C0E14] dark:border-[#60A5FA]/20 p-4 space-y-1.5 text-base">
                      <p className="leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
                        <span className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                          Justificare:{' '}
                        </span>
                        {q.justification}
                      </p>
                      <p className="text-sm font-mono-num font-semibold text-justify text-[#1E40AF] dark:text-[#60A5FA]">
                        Sursă de verificare în roman: {q.source}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
