import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Play,
  RefreshCw,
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
type FinishReason = 'manual' | 'timeout' | 'tab_switch' | 'forfeit' | 'stopped';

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
  onBackToLessons: _onBackToLessons,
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
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);

  const phaseRef = useRef<ExamPhase>(examPhase);
  const startedAtRef = useRef<number | null>(startedAt);
  const durationSecRef = useRef<number>(timing.totalSeconds);
  const rootRef = useRef<HTMLDivElement | null>(null);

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
    window.setTimeout(() => {
      rootRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 30);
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
    setShowExitConfirm(false);
    setStartedAt(now);
    setRemainingSeconds(timing.totalSeconds);
    setExamPhase('RUNNING');
    acquireOrRefreshExamLock(now + timing.totalSeconds * 1000);
    window.setTimeout(() => {
      rootRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 30);
  };

  const handleRegenerateTest = () => {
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
    phaseRef.current = 'READY';
    setQuestions(fresh);
    setAnswers({});
    setStartedAt(null);
    setRemainingSeconds(freshTiming.totalSeconds);
    setTabWarnings(0);
    setShowExitConfirm(false);
    setExamPhase('READY');
    window.setTimeout(() => {
      rootRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 30);
  };

  const handleForfeitAndExit = () => {
    finishExam('forfeit');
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
    const grade = 1 + (totalPoints / maxPoints) * 9;

    const fullCorrectCount = perQuestion.filter((r) => r.status === 'correct').length;
    const partialCount = perQuestion.filter((r) => r.status === 'partial').length;
    const wrongAttemptedCount = perQuestion.filter(
      (r) => r.status === 'wrong' && r.selectedOptionIds.length > 0
    ).length;
    const unansweredCount = perQuestion.filter(
      (r) => r.status === 'wrong' && r.selectedOptionIds.length === 0
    ).length;
    const wrongCount = wrongAttemptedCount + unansweredCount;

    return {
      perQuestion,
      totalPoints,
      maxPoints,
      percentage,
      grade,
      fullCorrectCount,
      partialCount,
      wrongAttemptedCount,
      unansweredCount,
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

  const isUrgent = remainingSeconds <= 180;

  return (
    <div ref={rootRef} className="space-y-6 scroll-mt-16">
      {/* Compact floating 'Alt test' + timer HUD (Alt test is always active, even during a running test) */}
      <div className="fixed top-14 sm:top-16 right-3 sm:right-6 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={handleRegenerateTest}
          aria-label="Alt test"
          title="Alt test"
          className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EFE8DA]/98 hover:bg-[#E5DEC9] border border-[#1D4ED8]/45 shadow-lg backdrop-blur-md text-xs font-semibold text-[#1E40AF] dark:bg-[#1E293B]/98 dark:hover:bg-[#2B3A52] dark:border-[#60A5FA]/65 dark:text-[#BAE6FD] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
        >
          <RefreshCw className="w-3 h-3 shrink-0" />
          <span>Alt test</span>
        </button>

        {examPhase === 'RUNNING' && (
          <div
            className={`rounded-xl border px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xl backdrop-blur-md flex items-center gap-2 sm:gap-2.5 transition-colors ${
              isUrgent
                ? 'bg-[#FEF2F2]/98 border-[#DC2626]/75 text-[#DC2626] dark:bg-[#3A171B]/98 dark:border-[#F87171]/80 dark:text-[#FCA5A5]'
                : 'bg-[#FBF8F1]/98 border-[#1D4ED8]/45 text-[#1C1917] dark:bg-[#1B2336]/98 dark:border-[#60A5FA]/60 dark:text-[#F6F1E7]'
            }`}
          >
            <button
              type="button"
              onClick={() => finishExam('stopped')}
              title="Oprește testul și afișează punctajul"
              aria-label="Oprește testul"
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EFE8DA] hover:bg-[#DC2626] hover:text-white dark:bg-[#273248] dark:hover:bg-[#DC2626] dark:hover:text-white text-[#DC2626] dark:text-[#FCA5A5] border border-[#DC2626]/30 dark:border-[#F87171]/50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>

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

            <span className="text-[#57534E] dark:text-[#CBD5E1] text-xs" aria-hidden="true">
              ·
            </span>

            <span className="font-mono-num font-bold text-base sm:text-lg tabular-nums text-[#44403C] dark:text-[#F1ECE2] leading-none">
              {answeredCount}/{questions.length}
            </span>
          </div>
        )}
      </div>

      {/* Exit confirmation containing ONLY the 2 buttons: Continui? and Renunți */}
      {showExitConfirm && examPhase === 'RUNNING' && (
        <div
          role="alertdialog"
          aria-label="Confirmare ieșire"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        >
          <div className="rounded-xl bg-[#FBF8F1] dark:bg-[#1B2336] border border-[#DC2626]/60 dark:border-[#F87171]/70 p-4 flex items-center justify-center gap-3 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowExitConfirm(false)}
              className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors"
            >
              Continui?
            </button>
            <button
              type="button"
              onClick={handleForfeitAndExit}
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#FEF2F2] border border-[#DC2626]/50 text-[#991B1B] dark:bg-[#3A171B] dark:hover:bg-[#4C1D24] dark:border-[#F87171]/70 dark:text-[#FECACA] text-sm font-bold transition-colors"
            >
              Renunți
            </button>
          </div>
        </div>
      )}

      {/* PHASE 1: READY — Pre-exam screen showing only TEST CRONOMETRAT, bulleted rules, and one compact metric card */}
      {examPhase === 'READY' && (
        <section
          aria-label="Test cronometrat"
          className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/30 dark:bg-[#1B2438] dark:border-[#60A5FA]/50 p-4 sm:p-6 space-y-4"
        >
          <div className="space-y-2.5 max-w-2xl mx-auto">
            <p className="text-base font-bold text-center text-[#1D4ED8] dark:text-[#60A5FA] tracking-wide">
              TEST CRONOMETRAT
            </p>

            <div className="rounded-xl bg-[#F3EDE0]/85 border border-[#1C1917]/10 dark:bg-[#161F30] dark:border-white/25 p-4 space-y-2 text-sm sm:text-base text-[#292524] dark:text-[#DDD6C8]">
              <ul className="list-disc pl-5 space-y-1.5 leading-[1.6] text-justify">
                <li>
                  La fiecare item bifați <strong>1 sau maximum 2 variante corecte</strong>. Rezultatul și justificările se afișează exclusiv după finalizare.
                </li>
                <li>
                  Din momentul pornirii, <strong>accesul la lecții și la paginile de studiu este blocat</strong> (inclusiv în alte taburi ale aceluiași browser și prin butonul „Înapoi”).
                </li>
                <li>
                  Părăsirea ferestrei sau schimbarea tabului de două ori <strong>încheie testul automat</strong>.
                </li>
                <li>
                  La expirarea celor <strong>{timing.totalMinutes} min.</strong>, testul se finalizează automat și calculează punctajul pentru răspunsurile bifate până la limită.
                </li>
              </ul>
            </div>
          </div>

          {/* Single 2-line card: item count + total time in min. */}
          <div className="max-w-xs mx-auto rounded-xl bg-[#EFF6FF] border border-[#1D4ED8]/45 dark:bg-[#172033] dark:border-[#60A5FA]/45 p-4 text-center space-y-1">
            <span className="font-mono-num text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F6F1E7] block">
              {timing.questionCount} itemi
            </span>
            <span className="font-mono-num text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#93C5FD] block">
              {timing.totalMinutes} min.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStartExam}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-base font-bold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>Începe testul ({timing.totalMinutes} min.)</span>
            </button>
          </div>
        </section>
      )}

      {/* PHASE 2: RUNNING — All 18 Items (floating Alt test + Timer rendered above) */}
      {examPhase === 'RUNNING' && (
        <div className="space-y-4">

          <div className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#1B2438] dark:border-white/25 px-4 py-3 text-sm sm:text-base text-[#44403C] dark:text-[#E5E0D5]">
            <p className="leading-[1.65] text-justify">
              Bifați <strong className="text-[#1C1917] dark:text-[#F6F1E7]">1 sau maximum 2 variante corecte</strong> la fiecare dintre cei 18 itemi ({timing.totalWords} cuvinte · {timing.totalMinutes} min. alocate).
            </p>
          </div>

          <div className="space-y-3">
            {questions.map((q, qIdx) => (
              <section
                key={q.id}
                className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#1B2438] dark:border-white/25 p-4 sm:p-5 space-y-3 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#57534E] dark:text-[#D5DBE5]">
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
                            : 'bg-[#F3EDE0]/70 border-[#1C1917]/10 text-[#292524] hover:bg-[#EFE8DA] dark:bg-[#161F30] dark:border-white/24 dark:text-[#EAE5DA] dark:hover:bg-[#171B26]'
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#182235] dark:border-[#60A5FA]/48 p-4 sm:p-5">
            <p className="text-base leading-[1.7] text-justify text-[#44403C] dark:text-[#D8DEE8]">
              Itemi completați:{' '}
              <span className="font-mono-num text-base sm:text-lg text-[#1C1917] dark:text-[#F6F1E7] font-bold">
                {answeredCount} / {questions.length}
              </span>
              {answeredCount < questions.length && ' (itemii necompletați primesc 0 p)'}
            </p>
            <button
              type="button"
              onClick={() => finishExam('manual')}
              className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm sm:text-base font-semibold text-center transition-colors whitespace-nowrap shrink-0"
            >
              Punctaj explicat
            </button>
          </div>
        </div>
      )}

      {/* PHASE 3: FINISHED — Score FIRST, automatic Feedback with green correct answers */}
      {examPhase === 'FINISHED' && results && (
        <div className="space-y-6">

          <section
            aria-label="Bilanț și rezultat final"
            className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/40 dark:bg-[#1B2438] dark:border-[#60A5FA]/40 p-6 sm:p-8 space-y-6"
          >
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                Bilanț · Punctaj și notă
              </p>
              <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-x-3 gap-y-1 mt-2">
                <span className="font-mono-num text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F6F1E7]">
                  {results.totalPoints.toFixed(2).replace(/\.00$/, '')}
                </span>
                <span className="font-mono-num text-base sm:text-lg font-semibold text-[#57534E] dark:text-[#D5DBE5]">
                  / {results.maxPoints} p ({results.percentage}%)
                </span>
                <span className="font-mono-num text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                  Notă: {results.grade.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#D5DBE5] mt-2 font-mono-num">
                Timp utilizat: {formatMinutesSecondsLabel(elapsedSecondsOnFinish)} din {timing.totalMinutes} min. ({timing.totalWords} cuvinte) · 1 p din oficiu inclus în notă
              </p>
            </div>

            {/* Breakdown in 3 separate cards (sum of the 3 Y values = 18) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#1C1917]/10 dark:border-white/25">
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#161F30] dark:border-white/24 p-4 text-center">
                <span className="text-sm font-semibold text-[#57534E] dark:text-[#D5DBE5] block">
                  Item de 5p
                </span>
                <span className="font-mono-num text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-1 block">
                  {results.fullCorrectCount}/{results.fullCorrectCount}
                </span>
              </div>
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#161F30] dark:border-white/24 p-4 text-center">
                <span className="text-sm font-semibold text-[#57534E] dark:text-[#D5DBE5] block">
                  Item de 2,5p
                </span>
                <span className="font-mono-num text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA] mt-1 block">
                  {results.partialCount}/{results.partialCount}
                </span>
              </div>
              <div className="rounded-lg bg-[#F3EDE0] border border-[#1C1917]/8 dark:bg-[#161F30] dark:border-white/24 p-4 text-center">
                <span className="text-sm font-semibold text-[#57534E] dark:text-[#D5DBE5] block">
                  Itemi incorecți
                </span>
                <span className="font-mono-num text-base sm:text-lg font-bold text-rose-700 dark:text-rose-400 mt-1 block">
                  {results.wrongCount}/{results.wrongCount}
                </span>
                <span className="font-mono-num text-xs sm:text-sm text-[#57534E] dark:text-[#D5DBE5] mt-0.5 block">
                  {results.wrongAttemptedCount} greșiți · {results.unansweredCount} nefăcuți
                </span>
              </div>
            </div>
          </section>

          {/* Post-Score Detailed Feedback — always visible automatically on stop/finish/timeout */}
          <section aria-label="Feedback" className="space-y-2.5">
            <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
              Feedback
            </h3>

              {questions.map((q, qIdx) => {
                const res = results.perQuestion[qIdx];
                const selectedSet = new Set(res.selectedOptionIds);

                return (
                  <article
                    key={q.id}
                    className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#1B2438] dark:border-white/25 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E] dark:text-[#D5DBE5]">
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
                          'bg-[#F3EDE0]/60 border-[#1C1917]/8 text-[#57534E] dark:bg-[#151D2D] dark:border-white/22 dark:text-[#D5DBE5]';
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

                    <div className="rounded-lg bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#141C2B] dark:border-[#60A5FA]/45 p-4 space-y-1.5 text-base">
                      <p className="leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
                        <span className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                          Justificare:{' '}
                        </span>
                        {q.justification}
                      </p>
                      <p className="text-sm font-mono-num font-semibold text-justify text-[#1E40AF] dark:text-[#60A5FA]">
                        {q.source}
                      </p>
                    </div>
                  </article>
                );
              })}
          </section>
        </div>
      )}
    </div>
  );
};
