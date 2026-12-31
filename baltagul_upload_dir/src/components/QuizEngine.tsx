import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { generateQuizTest } from '../data/quizBank';
import type { GeneratedQuestion, QuestionResult } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const SESSION_KEY = 'baltagul_last_quiz_ids';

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

export const QuizEngine: React.FC = () => {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>(() => {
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
  });

  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);

  // Scroll to top when results are revealed
  useEffect(() => {
    if (submitted) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [submitted]);

  const handleRegenerateTest = () => {
    const currentIds = questions.map((q) => q.id);
    const fresh = generateQuizTest(currentIds);
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(fresh.map((q) => q.id)));
    } catch {
      // ignore
    }
    setQuestions(fresh);
    setAnswers({});
    setSubmitted(false);
    setShowReview(false);
  };

  const toggleOption = (questionId: string, optionId: string) => {
    if (submitted) return;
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
    if (!submitted) return null;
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
  }, [submitted, questions, answers]);

  return (
    <div className="space-y-6">
      <div className="space-y-4 pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
        <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight">
          Teste
        </h2>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleRegenerateTest}
            className="inline-flex items-center justify-center text-center gap-2 px-5 py-2.5 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#8C5E1A]/35 text-sm font-semibold text-[#754D14] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-[#D4A853]/35 dark:text-[#E5C17A] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
          >
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>Alt test</span>
          </button>
        </div>
      </div>

      {/* Pre-submission Test Interface: ALL 18 items directly on the same page, ZERO immediate feedback */}
      {!submitted && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#12151E] dark:border-white/10 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-base text-[#44403C] dark:text-[#CFC8BA]">
            <p className="leading-[1.7] text-justify">
              Bifați <strong className="text-[#1C1917] dark:text-[#F6F1E7]">1 sau maximum 2 variante corecte</strong> la fiecare dintre cei 18 itemi. Rezultatul și justificările se afișează după finalizare.
            </p>
            <span className="font-mono-num text-sm font-semibold text-[#8C5E1A] dark:text-[#E5C17A] whitespace-nowrap shrink-0">
              {answeredCount} / {questions.length} completați
            </span>
          </div>

          <div className="space-y-3">
            {questions.map((q, qIdx) => (
              <section
                key={q.id}
                className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#13161E] dark:border-white/10 p-4 sm:p-5 space-y-3 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#57534E] dark:text-[#9CA3B0]">
                  <span className="font-mono-num text-[#8C5E1A] dark:text-[#D4A853]">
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
                            ? 'bg-[#8C5E1A]/12 border-[#8C5E1A]/65 text-[#1C1917] dark:bg-[#D4A853]/14 dark:border-[#D4A853]/65 dark:text-[#F6F1E7]'
                            : 'bg-[#F3EDE0]/70 border-[#1C1917]/10 text-[#292524] hover:bg-[#EFE8DA] dark:bg-[#0F1219] dark:border-white/8 dark:text-[#D6CFC2] dark:hover:bg-[#171B26]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleOption(q.id, opt.id)}
                          className="mt-1.5 h-4 w-4 rounded accent-[#8C5E1A] dark:accent-[#D4A853] shrink-0"
                        />
                        <span className="text-base leading-[1.7] text-justify break-words">
                          <span className="font-mono-num text-sm font-bold text-[#8C5E1A] dark:text-[#D4A853] mr-1.5">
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#F3EDE0] border border-[#8C5E1A]/25 dark:bg-[#11141C] dark:border-[#D4A853]/25 p-4 sm:p-5">
            <p className="text-base leading-[1.7] text-justify text-[#44403C] dark:text-[#A9B0BE]">
              Itemi completați:{' '}
              <span className="font-mono-num text-[#1C1917] dark:text-[#F6F1E7] font-semibold">
                {answeredCount} / {questions.length}
              </span>
              {answeredCount < questions.length && ' (itemii necompletați primesc 0 puncte)'}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-5 py-2.5 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E2B967] dark:text-[#0B0D12] text-sm sm:text-base font-semibold text-center transition-colors whitespace-nowrap shrink-0"
            >
              Finalizează și calculează punctajul
            </button>
          </div>
        </div>
      )}

      {/* Post-submission: Total Score FIRST, Review revealed only on request */}
      {submitted && results && (
        <div className="space-y-6">
          <section
            aria-label="Rezultatul final"
            className="rounded-xl bg-[#FBF8F1] border border-[#8C5E1A]/40 dark:bg-[#13161E] dark:border-[#D4A853]/40 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8C5E1A] dark:text-[#D4A853]">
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
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="inline-flex items-center justify-center text-center gap-2 px-5 py-3 rounded-lg bg-[#8C5E1A] hover:bg-[#754D14] text-[#FBF8F1] dark:bg-[#D4A853] dark:hover:bg-[#E2B967] dark:text-[#0B0D12] text-sm font-semibold transition-colors whitespace-nowrap"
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
                <span className="font-mono-num text-xl font-bold text-amber-700 dark:text-amber-400 mt-1 block">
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
                        <span className="font-mono-num text-[#8C5E1A] dark:text-[#D4A853]">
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
                          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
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

                    <div className="rounded-lg bg-[#F3EDE0] border border-[#8C5E1A]/25 dark:bg-[#0C0E14] dark:border-[#D4A853]/20 p-4 space-y-1.5 text-base">
                      <p className="leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
                        <span className="font-semibold text-[#8C5E1A] dark:text-[#E5C17A]">
                          Justificare:{' '}
                        </span>
                        {q.justification}
                      </p>
                      <p className="text-sm font-mono-num font-semibold text-justify text-[#754D14] dark:text-[#D4A853]">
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
