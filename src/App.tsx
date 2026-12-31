import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp, BookOpen, Lock, Monitor, Moon, Sun } from 'lucide-react';
import { AccessGate, hasStoredSessionAccess } from './components/AccessGate';
import { CarpathianNightBackdrop, PastoralFlockFooter, SheepSymbol } from './components/NocturnalArt';
import { OpeningView } from './components/OpeningView';
import { PageSearchBar, clearPageSearchHighlights } from './components/PageSearchBar';
import { QuizEngine } from './components/QuizEngine';
import { GamesSection } from './components/GamesSection';
import { DictionarySection } from './components/DictionarySection';
import { DictionaryLinkProvider, getDictionaryTermSlug } from './components/DictionaryText';
import { DICTIONARY_TERMS } from './data/dictionaryTerms';
import { EXAM_LOCK_STORAGE_KEY, isExamLockedByAnotherTab } from './utils/examSecurity';
import {
  ActiuneSection,
  AnalizaSection,
  IntroducereSection,
  OpiniiCriticeSection,
  PersonajeSection,
} from './components/SectionReader';
import { ANALYSIS_SUB_BUTTONS } from './data/novelContent';
import type { AnalysisSubId, GameSubId, MainSectionId } from './types';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'baltagul_theme_v2';

const VALID_MAIN_SECTIONS: MainSectionId[] = [
  'home',
  'introducere',
  'actiune',
  'personaje',
  'analiza',
  'opinii-critice',
  'teste-grila',
  'jocuri',
  'dictionar',
];

const SECTION_NAV_COL_1: { id: MainSectionId; label: string }[] = [
  { id: 'introducere', label: 'Introducere' },
  { id: 'actiune', label: 'Acțiune' },
];

const SECTION_NAV_COL_2: { id: MainSectionId; label: string }[] = [
  { id: 'personaje', label: 'Personaje' },
  { id: 'opinii-critice', label: 'Opinii critice' },
];

const VALID_SUB_IDS = new Set<AnalysisSubId>(ANALYSIS_SUB_BUTTONS.map((s) => s.id));
const VALID_GAME_IDS = new Set<GameSubId>(['baltag', 'turma', 'perechi', 'cuvinte']);

const DICT_SLUG_TO_TERM = new Map<string, string>(
  DICTIONARY_TERMS.map((item) => [getDictionaryTermSlug(item.term), item.term])
);

interface RouteState {
  section: MainSectionId;
  subSection: AnalysisSubId | null;
  gameId: GameSubId | null;
  dictTerm: string | null;
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in sandboxed iframes
  }
  return 'light';
}

function parseLocationToRoute(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const queryTarget = (params.get('sectiune') || params.get('section') || '').trim();
  const hashTarget = window.location.hash.replace(/^#\/?/, '').trim();
  const raw = hashTarget || queryTarget;

  if (!raw) {
    return { section: 'home', subSection: null, gameId: null, dictTerm: null };
  }

  const [mainPart, subPart] = raw.split('/');
  const section = VALID_MAIN_SECTIONS.includes(mainPart as MainSectionId)
    ? (mainPart as MainSectionId)
    : 'home';

  const subSection =
    section === 'analiza' && subPart && VALID_SUB_IDS.has(subPart as AnalysisSubId)
      ? (subPart as AnalysisSubId)
      : null;

  const gameId =
    section === 'jocuri' && subPart && VALID_GAME_IDS.has(subPart as GameSubId)
      ? (subPart as GameSubId)
      : null;

  const dictTerm =
    section === 'dictionar' && subPart && DICT_SLUG_TO_TERM.has(subPart)
      ? DICT_SLUG_TO_TERM.get(subPart) ?? null
      : null;

  return { section, subSection, gameId, dictTerm };
}

function buildHash(
  section: MainSectionId,
  subSection: AnalysisSubId | null,
  gameId: GameSubId | null,
  dictTerm: string | null = null
): string {
  if (section === 'home') return '';
  if (section === 'analiza') return subSection ? `#analiza/${subSection}` : '#analiza';
  if (section === 'jocuri') return gameId ? `#jocuri/${gameId}` : '#jocuri';
  if (section === 'dictionar') {
    return dictTerm ? `#dictionar/${getDictionaryTermSlug(dictTerm)}` : '#dictionar';
  }
  return `#${section}`;
}

function isEditableTextTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target instanceof HTMLTextAreaElement) return true;
  if (target instanceof HTMLInputElement) {
    const nonTextTypes = new Set([
      'button',
      'checkbox',
      'radio',
      'submit',
      'reset',
      'range',
      'color',
      'file',
    ]);
    return !nonTextTypes.has(target.type);
  }
  return false;
}

export default function App() {
  const [hasAccess, setHasAccess] = useState<boolean>(() => hasStoredSessionAccess());
  const [route, setRoute] = useState<RouteState>(() => parseLocationToRoute());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [isLargeView, setIsLargeView] = useState<boolean>(false);
  const [quizSessionCount, setQuizSessionCount] = useState<number>(1);
  const [protectionToast, setProtectionToast] = useState<string>('');
  const [isGameRunning, setIsGameRunning] = useState<boolean>(false);
  const [showGameExitWarning, setShowGameExitWarning] = useState<boolean>(false);
  const [isExamActive, setIsExamActive] = useState<boolean>(false);
  const [examExitRequestTick, setExamExitRequestTick] = useState<number>(0);
  const [otherTabExamLocked, setOtherTabExamLocked] = useState<boolean>(() =>
    isExamLockedByAnotherTab()
  );
  const [highlightedDictTerm, setHighlightedDictTerm] = useState<string | null>(
    () => parseLocationToRoute().dictTerm
  );
  const isExamActiveRef = useRef<boolean>(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    isExamActiveRef.current = isExamActive;
  }, [isExamActive]);

  useEffect(() => {
    const syncLock = () => {
      setOtherTabExamLocked(isExamLockedByAnotherTab());
    };
    syncLock();
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === EXAM_LOCK_STORAGE_KEY) {
        syncLock();
      }
    };
    window.addEventListener('storage', onStorage);
    const id = window.setInterval(syncLock, 2000);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.clearInterval(id);
    };
  }, []);

  const triggerProtectionNotice = useCallback((message: string) => {
    setProtectionToast(message);
  }, []);

  useEffect(() => {
    if (!protectionToast) return;
    const timer = window.setTimeout(() => setProtectionToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [protectionToast]);

  const toggleLargeView = useCallback(async () => {
    const nextState = !isLargeView;
    setIsLargeView(nextState);

    try {
      if (nextState) {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen permission errors inside sandboxed iframes; wide view stays active
    }

    try {
      if (window.parent !== window) {
        window.parent.postMessage(
          { type: 'baltagul:fullscreen', active: nextState },
          '*'
        );
      }
    } catch {
      // Ignore cross-origin postMessage errors
    }
  }, [isLargeView]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsLargeView(false);
      } else {
        setIsLargeView(true);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Content protection: block selection, context menu, copy/cut, image dragging, Ctrl/Cmd+C/X/S/P/U, and printing while keeping text inputs working
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      if (!isEditableTextTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onSelectStart = (e: Event) => {
      if (!isEditableTextTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditableTextTarget(e.target)) {
        e.preventDefault();
        triggerProtectionNotice(
          'Copierea conținutului este dezactivată pentru acest material educațional.'
        );
      }
    };

    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement || !isEditableTextTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      const editable = isEditableTextTarget(e.target);

      if (key === 's' || key === 'p' || key === 'u') {
        e.preventDefault();
        if (key === 'p') {
          triggerProtectionNotice(
            'Printarea este dezactivată · Material educațional cu acces rezervat grupei.'
          );
        } else {
          triggerProtectionNotice(
            'Salvarea sau inspectarea rapidă este dezactivată pentru acest material.'
          );
        }
        return;
      }

      if ((key === 'c' || key === 'x') && !editable) {
        e.preventDefault();
        triggerProtectionNotice(
          'Copierea conținutului este dezactivată pentru acest material educațional.'
        );
      }
    };

    const onBeforePrint = () => {
      triggerProtectionNotice(
        'Printarea este dezactivată · Material educațional cu acces rezervat grupei.'
      );
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('selectstart', onSelectStart);
    document.addEventListener('copy', onCopyOrCut);
    document.addEventListener('cut', onCopyOrCut);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('beforeprint', onBeforePrint);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('selectstart', onSelectStart);
      document.removeEventListener('copy', onCopyOrCut);
      document.removeEventListener('cut', onCopyOrCut);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('beforeprint', onBeforePrint);
    };
  }, [triggerProtectionNotice]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const navigate = useCallback(
    (
      section: MainSectionId,
      subSection: string | null = null,
      gameId: GameSubId | null = null,
      dictTerm: string | null = null
    ) => {
      if (isExamActiveRef.current && section !== 'teste-grila') {
        setExamExitRequestTick((t) => t + 1);
        return;
      }

      const nextSub = section === 'analiza' ? (subSection as AnalysisSubId) : null;
      const nextGame = section === 'jocuri' ? gameId : null;
      const nextDictTerm = section === 'dictionar' ? dictTerm : null;
      const nextHash = buildHash(section, nextSub, nextGame, nextDictTerm);

      clearPageSearchHighlights(mainRef.current);
      setShowGameExitWarning(false);

      if (section !== 'jocuri') {
        setIsGameRunning(false);
      }

      if (section === 'teste-grila') {
        setQuizSessionCount((c) => c + 1);
      }

      setHighlightedDictTerm(nextDictTerm);
      setRoute({ section, subSection: nextSub, gameId: nextGame, dictTerm: nextDictTerm });

      try {
        if (nextHash) {
          if (window.location.hash !== nextHash) {
            window.history.pushState(null, '', nextHash);
          }
        } else if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
      } catch {
        // Ignore SecurityError in sandboxed Google Sites embeds (about:srcdoc)
      }

      if (!nextDictTerm) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const openDictionaryTerm = useCallback(
    (term: string) => {
      navigate('dictionar', null, null, term);
    },
    [navigate]
  );

  const forceGoHome = useCallback(() => {
    isExamActiveRef.current = false;
    setIsExamActive(false);
    setIsGameRunning(false);
    setShowGameExitWarning(false);
    navigate('home');
  }, [navigate]);

  const requestGoHome = useCallback(() => {
    if (route.section === 'teste-grila' && isExamActiveRef.current) {
      setExamExitRequestTick((t) => t + 1);
      return;
    }
    if (route.section === 'jocuri' && isGameRunning) {
      setShowGameExitWarning(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    forceGoHome();
  }, [route.section, isGameRunning, forceGoHome]);

  useEffect(() => {
    const onHashOrPop = () => {
      const parsed = parseLocationToRoute();
      if (isExamActiveRef.current && parsed.section !== 'teste-grila') {
        try {
          window.history.pushState(null, '', '#teste-grila');
        } catch {
          // Ignore sandboxed iframe history errors
        }
        setExamExitRequestTick((t) => t + 1);
        return;
      }

      clearPageSearchHighlights(mainRef.current);
      setShowGameExitWarning(false);
      if (parsed.section !== 'jocuri') {
        setIsGameRunning(false);
      }
      if (parsed.section === 'teste-grila') {
        setQuizSessionCount((c) => c + 1);
      }
      setHighlightedDictTerm(parsed.dictTerm);
      setRoute(parsed);
    };

    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  // Optional parent iframe height broadcast for Google Sites embed responsiveness
  useEffect(() => {
    if (window.parent === window) return;
    const notifyHeight = () => {
      window.parent.postMessage(
        {
          type: 'baltagul:sync',
          hasAccess,
          section: route.section,
          subSection: route.subSection,
          gameId: route.gameId,
          theme,
          isLargeView,
          height: document.documentElement.scrollHeight,
        },
        '*'
      );
    };
    notifyHeight();
    const timer = window.setTimeout(notifyHeight, 180);
    return () => window.clearTimeout(timer);
  }, [hasAccess, route, quizSessionCount, theme, isLargeView]);

  const containerWidthClass = isLargeView ? 'max-w-none' : 'max-w-6xl';
  const showMainNavButtons = route.section !== 'teste-grila' && route.section !== 'jocuri';
  const showWorkIdentityHeader = route.section === 'teste-grila' || route.section === 'jocuri';

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F8F4EC] text-[#1C1917] dark:bg-[#0B0D12] dark:text-[#F1ECE2] relative overflow-x-clip transition-colors duration-200">
      <CarpathianNightBackdrop />

      {!hasAccess ? (
        <AccessGate
          theme={theme}
          onChangeTheme={setTheme}
          onUnlock={() => {
            setHasAccess(true);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      ) : otherTabExamLocked ? (
        <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-lg w-full rounded-2xl bg-[#FBF8F1]/95 dark:bg-[#13161E]/95 border border-[#1D4ED8]/35 dark:border-[#60A5FA]/35 p-6 sm:p-8 text-center space-y-4 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-[#EFF6FF] dark:bg-[#172033] border border-[#1D4ED8]/30 dark:border-[#60A5FA]/30 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA]" />
            </div>
            <h1 className="font-display italic text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F6F1E7]">
              Mod examen activ în altă fereastră
            </h1>
            <p className="text-sm sm:text-base text-[#44403C] dark:text-[#CFC8BA] leading-[1.65]">
              Aveți un test grilă cronometrat în desfășurare într-un alt tab al acestui browser. Accesul la lecții și informații este blocat până la finalizarea testului.
            </p>
            <button
              type="button"
              onClick={() => setOtherTabExamLocked(isExamLockedByAnotherTab())}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm font-bold transition-colors"
            >
              Verifică din nou
            </button>
          </div>
        </div>
      ) : route.section === 'home' ? (
        <OpeningView
          onNavigate={navigate}
          theme={theme}
          onChangeTheme={setTheme}
          isLargeView={isLargeView}
          onToggleLargeView={toggleLargeView}
        />
      ) : (
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Compact Top Utility Strip: Baltagul + small Dicționar (left, when main nav buttons are active) + optional Joacă banner (center) + Monitor + Sun/Moon + Search (far right) */}
          <header className="sticky top-0 z-30 bg-[#F8F4EC]/94 dark:bg-[#0B0D12]/92 backdrop-blur-md border-b border-[#1C1917]/12 dark:border-white/10 transition-colors">
            <div
              className={`${containerWidthClass} mx-auto px-3 sm:px-8 min-h-[3.5rem] py-2 grid items-center gap-2 sm:gap-3 ${
                route.section === 'jocuri'
                  ? 'grid-cols-[1fr_auto] sm:grid-cols-[auto_1fr_auto]'
                  : 'grid-cols-[auto_1fr_auto]'
              }`}
            >
              {route.section === 'jocuri' ? (
                <div className="hidden sm:block sm:w-20" aria-hidden="true" />
              ) : route.section === 'teste-grila' ? (
                <div aria-hidden="true" />
              ) : (
                <div className="flex items-center gap-2 sm:gap-2.5 justify-self-start min-w-0">
                  <button
                    type="button"
                    onClick={requestGoHome}
                    aria-label="Baltagul"
                    className="font-display italic font-semibold text-xl sm:text-2xl tracking-tight text-[#1C1917] hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] rounded px-1 py-0.5"
                  >
                    Baltagul
                  </button>
                  {showMainNavButtons && (
                    <button
                      type="button"
                      onClick={() => navigate('dictionar')}
                      aria-label="Dicționar"
                      aria-current={route.section === 'dictionar' ? 'page' : undefined}
                      title="Dicționar"
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                        route.section === 'dictionar'
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                          : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/15 hover:border-[#1D4ED8]/55 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/25 dark:hover:border-[#60A5FA]/60 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                      }`}
                    >
                      <BookOpen
                        className={`w-3.5 h-3.5 shrink-0 ${
                          route.section === 'dictionar'
                            ? 'text-[#FBF8F1] dark:text-[#0B0D12]'
                            : 'text-[#1D4ED8] dark:text-[#60A5FA]'
                        }`}
                      />
                      <span>Dicționar</span>
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center justify-center min-w-0 px-1">
                {route.section === 'jocuri' && (
                  <p className="text-center text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-[#1D4ED8] dark:text-[#93C5FD] leading-tight">
                    Ciobane, ține căciula bine / Că baltagul vine după tine!
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 justify-self-end">
                <button
                  type="button"
                  onClick={toggleLargeView}
                  aria-pressed={isLargeView}
                  aria-label={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
                  title={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                    isLargeView
                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12]'
                      : 'bg-[#EFE8DA] hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#44403C] dark:bg-[#161A24] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#D6CFC2]'
                  }`}
                >
                  <Monitor className="w-4 h-4 shrink-0" />
                </button>

                <div
                  role="group"
                  aria-label="Comutare mod luminos sau nocturn"
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#EFE8DA] border border-[#1C1917]/12 dark:bg-[#161A24] dark:border-white/12"
                >
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    aria-pressed={theme === 'light'}
                    aria-label="Mod luminos"
                    title="Mod luminos (implicit)"
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                      theme === 'light'
                        ? 'bg-[#1D4ED8] text-[#FBF8F1]'
                        : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A9B0BE] dark:hover:text-[#F6F1E7]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    aria-pressed={theme === 'dark'}
                    aria-label="Mod nocturn"
                    title="Mod nocturn"
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                      theme === 'dark'
                        ? 'bg-[#60A5FA] text-[#0B0D12]'
                        : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A9B0BE] dark:hover:text-[#F6F1E7]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                {!(route.section === 'teste-grila' && isExamActive) && (
                  <PageSearchBar
                    targetRef={mainRef}
                    routeKey={`${route.section}:${route.subSection ?? ''}:${route.gameId ?? ''}`}
                    expandDirection="left"
                  />
                )}
              </div>
            </div>
          </header>

          {/* Main Navigation: Joacă & Teste top row, 2 balanced columns in middle, Analiză bottom centered with 2-column sub-buttons */}
          {showMainNavButtons && (
            <nav
              aria-label="Navigare secțiuni principale"
              className={`${containerWidthClass} w-full mx-auto px-4 sm:px-8 pt-2 sm:pt-3 pb-1`}
            >
              <div className="max-w-lg mx-auto w-full flex flex-col gap-1.5 sm:gap-2">
                {/* 1. Butoanele Joacă și Teste sus, alături */}
                <div className="grid grid-cols-2 gap-1.5 w-full">
                  <button
                    type="button"
                    onClick={() => navigate('jocuri')}
                    className={`group w-full rounded-md px-2.5 py-1.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center gap-1.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                      route.section === 'jocuri'
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                        : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                    }`}
                  >
                    <span className="text-sm text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true">
                      ⚔️
                    </span>
                    <span>Joacă</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('teste-grila')}
                    className={`group w-full rounded-md px-2.5 py-1.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                      route.section === 'teste-grila'
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                        : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] border-[#1D4ED8]/35 hover:border-[#1D4ED8]/75 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#161A24] dark:hover:bg-[#1D2230] dark:border-[#60A5FA]/35 dark:hover:border-[#60A5FA]/75 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                    }`}
                  >
                    <span>Teste</span>
                  </button>
                </div>

                {/* 2. Cele 2 coloane cu celelalte butoane principale */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 items-start w-full">
                  <div className="flex flex-col gap-1.5">
                    {SECTION_NAV_COL_1.map((item) => {
                      const active = route.section === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => navigate(item.id)}
                          className={`w-full rounded-md px-2.5 py-1.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                            active
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                              : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {SECTION_NAV_COL_2.map((item) => {
                      const active = route.section === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => navigate(item.id)}
                          className={`w-full rounded-md px-2.5 py-1.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                            active
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                              : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Butonul Analiză jos centrat + sub-butoanele organizate în 2 coloane */}
                <div className="w-full flex flex-col items-center gap-1.5 pt-0.5">
                  <div className="w-full max-w-sm mx-auto">
                    <button
                      type="button"
                      onClick={() => navigate('analiza', 'realism-teorie')}
                      className={`w-full rounded-md px-3 py-1.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                        route.section === 'analiza'
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                          : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#1D4ED8]/55 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 dark:text-[#F6F1E7] dark:hover:text-[#93C5FD]'
                      }`}
                    >
                      Analiză
                    </button>
                  </div>

                  {/* Sub-butoanele de la Analiză organizate în 2 coloane */}
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5">
                    {ANALYSIS_SUB_BUTTONS.map((sub) => {
                      const isActiveSub = route.section === 'analiza' && route.subSection === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => navigate('analiza', sub.id)}
                          className={`rounded-md px-2 py-1 text-[11px] sm:text-xs font-semibold border transition-colors text-center leading-tight min-h-[26px] sm:min-h-[28px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                            isActiveSub
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12] shadow-sm'
                              : 'bg-[#F3EDE0] hover:bg-[#EAE1CE] border-[#1C1917]/15 text-[#1C1917] hover:text-[#1D4ED8] dark:bg-[#161A24] dark:hover:bg-[#1E2332] dark:border-white/15 dark:text-[#EAE4D7] dark:hover:text-[#93C5FD]'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </nav>
          )}

          {/* Author, Title, Motto and Subtitle framed by sheep — displayed on Teste and Joacă */}
          {showWorkIdentityHeader && (
            <header className={`${containerWidthClass} w-full mx-auto px-4 sm:px-8 pt-5 pb-3 text-center`}>
              <h1 className="font-display italic font-semibold tracking-tight text-[#1C1917] dark:text-[#F6F1E7] text-3xl sm:text-4xl mx-auto text-center">
                Baltagul
              </h1>

              <div className="mt-2 text-right max-w-lg mx-auto pr-2">
                <p
                  className="text-base sm:text-lg font-serif italic text-[#1D4ED8] dark:text-[#60A5FA]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  de Mihail Sadoveanu
                </p>
                <p className="text-xs sm:text-sm font-medium italic text-[#57534E] dark:text-[#B6B0A4] mt-0.5">
                  „Stăpâne, stăpâne, / Mai cheamă ș-n câne”
                </p>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2.5 sm:gap-3.5 px-2">
                <SheepSymbol className="w-6 h-4 sm:w-7 sm:h-5 shrink-0" />
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1E40AF] dark:text-[#93C5FD] text-center">
                  Roman realist, tradițional, per. interbelică: 1930
                </p>
                <SheepSymbol className="w-6 h-4 sm:w-7 sm:h-5 shrink-0" flipped />
              </div>

              <div className="mt-3.5 flex justify-center" aria-hidden="true">
                <div className="w-36 h-px bg-gradient-to-r from-transparent via-[#1D4ED8]/50 dark:via-[#60A5FA]/55 to-transparent" />
              </div>
            </header>
          )}

          <DictionaryLinkProvider
            onOpenTerm={openDictionaryTerm}
            enabled={route.section !== 'dictionar' && !isExamActive}
          >
            <main
              ref={mainRef}
              className={`flex-1 ${containerWidthClass} w-full mx-auto py-3 sm:py-4 transition-all duration-200 ${
                showWorkIdentityHeader ? 'px-11 sm:px-14' : 'px-4 sm:px-8'
              }`}
            >
              {route.section === 'introducere' && <IntroducereSection />}
              {route.section === 'actiune' && <ActiuneSection />}
              {route.section === 'personaje' && <PersonajeSection />}
              {route.section === 'analiza' && (
                <AnalizaSection
                  activeSubId={route.subSection}
                  onSelectSub={(subId) => navigate('analiza', subId)}
                />
              )}
              {route.section === 'opinii-critice' && <OpiniiCriticeSection />}
              {route.section === 'dictionar' && (
                <DictionarySection
                  onNavigate={(sec, sub) => navigate(sec, (sub as AnalysisSubId) ?? null)}
                  highlightedTerm={highlightedDictTerm}
                  onClearHighlight={() => setHighlightedDictTerm(null)}
                />
              )}
              {route.section === 'teste-grila' && (
                <QuizEngine
                  key={quizSessionCount}
                  onBackToLessons={forceGoHome}
                  onExamActiveChange={setIsExamActive}
                  externalExitRequestTick={examExitRequestTick}
                />
              )}
              {route.section === 'jocuri' && (
                <GamesSection
                  activeGame={route.gameId}
                  onSelectGame={(gameId) => navigate('jocuri', null, gameId)}
                  onBackToLessons={forceGoHome}
                  isGameRunning={isGameRunning}
                  onGameRunningChange={setIsGameRunning}
                  showExitWarning={showGameExitWarning}
                  onRequestExitWarning={setShowGameExitWarning}
                />
              )}
            </main>
          </DictionaryLinkProvider>
        </div>
      )}

      {/* Floating vertical 'Spre lecții' (left) & 'Sus' (right) on the same row for Teste and Joacă — never cover text */}
      {showWorkIdentityHeader && (
        <>
          <div className="fixed left-1 sm:left-2 top-1/2 -translate-y-1/2 z-[60] pointer-events-auto">
            <button
              type="button"
              onClick={requestGoHome}
              aria-label="Spre lecții"
              title="Spre lecții"
              className="inline-flex flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 rounded-lg bg-[#EFE8DA]/95 hover:bg-[#E5DEC9] text-[#1C1917] dark:bg-[#171B26]/95 dark:hover:bg-[#1E2332] dark:text-[#EAE4D7] border border-[#1D4ED8]/35 dark:border-[#60A5FA]/35 shadow-lg text-xs font-bold transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" strokeWidth={2.75} />
              <span className="[writing-mode:vertical-rl] rotate-180 tracking-wide whitespace-nowrap">
                Spre lecții
              </span>
            </button>
          </div>

          <div className="fixed right-1 sm:right-2 top-1/2 -translate-y-1/2 z-[60] pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
                document.body.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Sus la butoanele de început"
              title="Sus la butoanele de început"
              className="inline-flex flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] border border-white/80 dark:border-[#0B0D12] shadow-lg text-xs font-bold transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              <ArrowUp className="w-3.5 h-3.5 text-white dark:text-[#0B0D12] shrink-0" strokeWidth={3} />
              <span className="[writing-mode:vertical-rl] tracking-wide whitespace-nowrap">
                Sus
              </span>
            </button>
          </div>
        </>
      )}

      {/* Floating 'Sus' button on all other scrolling pages — persists to the very bottom and never hides under the image */}
      {route.section !== 'home' && !showWorkIdentityHeader && (
        <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[60] pointer-events-auto">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
              document.body.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Sus la butoanele de început"
            title="Sus la butoanele de început"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] border border-white/80 dark:border-[#0B0D12] shadow-xl text-xs font-bold transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <ArrowUp className="w-3.5 h-3.5 text-white dark:text-[#0B0D12] shrink-0" strokeWidth={3} />
            <span>Sus</span>
          </button>
        </div>
      )}

      {protectionToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-lg bg-[#1C1917]/95 text-[#FBF8F1] dark:bg-[#1E2332]/95 dark:text-[#F6F1E7] border border-[#60A5FA]/40 shadow-lg text-xs sm:text-sm font-medium text-center pointer-events-none"
        >
          {protectionToast}
        </div>
      )}

      <div className="relative z-10 px-4 pt-3 pb-1 text-center">
        <p className="text-[11px] sm:text-xs text-[#6B645C] dark:text-[#8E95A5] tracking-wide">
          Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
        </p>
      </div>

      <PastoralFlockFooter />
    </div>
  );
}
