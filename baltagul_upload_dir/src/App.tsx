import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUp, Monitor, Moon, Sun } from 'lucide-react';
import { AccessGate, hasStoredSessionAccess } from './components/AccessGate';
import { CarpathianNightBackdrop, PastoralFlockFooter } from './components/NocturnalArt';
import { OpeningView } from './components/OpeningView';
import { QuizEngine } from './components/QuizEngine';
import { GamesSection } from './components/GamesSection';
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

const THEME_STORAGE_KEY = 'baltagul_theme_mode';

const VALID_MAIN_SECTIONS: MainSectionId[] = [
  'home',
  'introducere',
  'actiune',
  'personaje',
  'analiza',
  'opinii-critice',
  'teste-grila',
  'jocuri',
];

const SECTION_NAV_COL_1: { id: MainSectionId; label: string }[] = [
  { id: 'introducere', label: 'Introducere' },
  { id: 'actiune', label: 'Acțiune' },
  { id: 'personaje', label: 'Personaje' },
  { id: 'analiza', label: 'Analiză' },
];

const SECTION_NAV_COL_2: { id: MainSectionId; label: string }[] = [
  { id: 'opinii-critice', label: 'Opinii critice' },
  { id: 'teste-grila', label: 'Teste' },
  { id: 'jocuri', label: 'Jocuri tematice' },
];

const VALID_SUB_IDS = new Set<AnalysisSubId>(ANALYSIS_SUB_BUTTONS.map((s) => s.id));
const VALID_GAME_IDS = new Set<GameSubId>(['turma', 'perechi', 'cuvinte']);

interface RouteState {
  section: MainSectionId;
  subSection: AnalysisSubId | null;
  gameId: GameSubId | null;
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
  return 'dark';
}

function parseLocationToRoute(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const queryTarget = (params.get('sectiune') || params.get('section') || '').trim();
  const hashTarget = window.location.hash.replace(/^#\/?/, '').trim();
  const raw = hashTarget || queryTarget;

  if (!raw) {
    return { section: 'home', subSection: null, gameId: null };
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

  return { section, subSection, gameId };
}

function buildHash(
  section: MainSectionId,
  subSection: AnalysisSubId | null,
  gameId: GameSubId | null
): string {
  if (section === 'home') return '';
  if (section === 'analiza') return subSection ? `#analiza/${subSection}` : '#analiza';
  if (section === 'jocuri') return gameId ? `#jocuri/${gameId}` : '#jocuri';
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
  const [showFloatingBack, setShowFloatingBack] = useState<boolean>(false);
  const [protectionToast, setProtectionToast] = useState<string>('');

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
    const onScroll = () => {
      setShowFloatingBack(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      subSection: AnalysisSubId | null = null,
      gameId: GameSubId | null = null
    ) => {
      const nextSub = section === 'analiza' ? subSection : null;
      const nextGame = section === 'jocuri' ? gameId : null;
      const nextHash = buildHash(section, nextSub, nextGame);

      if (section === 'teste-grila') {
        setQuizSessionCount((c) => c + 1);
      }

      setRoute({ section, subSection: nextSub, gameId: nextGame });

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

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const goHome = useCallback(() => navigate('home'), [navigate]);

  useEffect(() => {
    const onHashOrPop = () => {
      const parsed = parseLocationToRoute();
      if (parsed.section === 'teste-grila') {
        setQuizSessionCount((c) => c + 1);
      }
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
  const isSubMenuPage =
    (route.section === 'analiza' && route.subSection === null) ||
    (route.section === 'jocuri' && route.gameId === null);

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F8F4EC] text-[#1C1917] dark:bg-[#0B0D12] dark:text-[#F1ECE2] relative overflow-x-clip transition-colors duration-200">
      <CarpathianNightBackdrop />

      {!hasAccess ? (
        <AccessGate
          theme={theme}
          onChangeTheme={setTheme}
          onUnlock={() => {
            setHasAccess(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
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
          {/* Compact Top Utility Strip: Pag pornire + Monitor large view + Theme button */}
          <header className="sticky top-0 z-30 bg-[#F8F4EC]/94 dark:bg-[#0B0D12]/92 backdrop-blur-md border-b border-[#1C1917]/12 dark:border-white/10 transition-colors">
            <div className={`${containerWidthClass} mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4`}>
              <button
                type="button"
                onClick={goHome}
                aria-label="Înapoi la Pag pornire Baltagul"
                className="group inline-flex items-center justify-center gap-2 text-[#1C1917] hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:hover:text-[#E5C17A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] rounded px-1 py-1 text-center"
              >
                <ArrowLeft className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] group-hover:-translate-x-0.5 transition-transform shrink-0" />
                <span className="text-base sm:text-lg font-bold tracking-tight">
                  Pag pornire
                </span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleLargeView}
                  aria-pressed={isLargeView}
                  aria-label={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
                  title={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                    isLargeView
                      ? 'bg-[#8C5E1A] border-[#8C5E1A] text-[#FBF8F1] dark:bg-[#D4A853] dark:border-[#D4A853] dark:text-[#0B0D12]'
                      : 'bg-[#EFE8DA] hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#44403C] dark:bg-[#161A24] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#D6CFC2]'
                  }`}
                >
                  <Monitor className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
                  title={theme === 'dark' ? 'Mod luminos' : 'Mod nocturn'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-[#44403C] dark:bg-[#161A24] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#D6CFC2] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-[#D4A853]" />
                  ) : (
                    <Moon className="w-4 h-4 text-[#8C5E1A]" />
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* 2-Column Main Buttons Panel — shown on opened content pages, hidden on sub-button menu pages */}
          {!isSubMenuPage && (
            <nav
              aria-label="Navigare secțiuni principale"
              className={`${containerWidthClass} w-full mx-auto px-4 sm:px-8 pt-5`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-2.5">
                  {SECTION_NAV_COL_1.map((item) => {
                    const active = route.section === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate(item.id)}
                        className={`w-full rounded-lg px-4 py-2.5 text-sm sm:text-base font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                          active
                            ? 'bg-[#8C5E1A] border-[#8C5E1A] text-[#FBF8F1] dark:bg-[#D4A853] dark:border-[#D4A853] dark:text-[#0B0D12] shadow-sm'
                            : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#8C5E1A]/55 text-[#1C1917] hover:text-[#8C5E1A] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 dark:text-[#F6F1E7] dark:hover:text-[#E5C17A]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-2.5">
                  {SECTION_NAV_COL_2.map((item) => {
                    const active = route.section === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate(item.id)}
                        className={`w-full rounded-lg px-4 py-2.5 text-sm sm:text-base font-bold text-center flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                          active
                            ? 'bg-[#8C5E1A] border-[#8C5E1A] text-[#FBF8F1] dark:bg-[#D4A853] dark:border-[#D4A853] dark:text-[#0B0D12] shadow-sm'
                            : 'bg-[#FBF8F1]/95 hover:bg-white border-[#1C1917]/12 hover:border-[#8C5E1A]/55 text-[#1C1917] hover:text-[#8C5E1A] dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 dark:text-[#F6F1E7] dark:hover:text-[#E5C17A]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>
          )}

          <main className={`flex-1 ${containerWidthClass} w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 transition-all duration-200`}>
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
            {route.section === 'teste-grila' && <QuizEngine key={quizSessionCount} />}
            {route.section === 'jocuri' && (
              <GamesSection
                activeGame={route.gameId}
                onSelectGame={(gameId) => navigate('jocuri', null, gameId)}
              />
            )}
          </main>

          {showFloatingBack && (
            <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
              <button
                type="button"
                onClick={goHome}
                aria-label="Înapoi la Pag pornire"
                className="group inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBF8F1]/95 hover:bg-white border border-[#8C5E1A]/40 shadow-md text-xs sm:text-sm font-semibold text-[#1C1917] hover:text-[#8C5E1A] dark:bg-[#161A24]/95 dark:hover:bg-[#1E2332] dark:border-[#D4A853]/40 dark:text-[#F6F1E7] dark:hover:text-[#E5C17A] backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] text-center"
              >
                <ArrowLeft className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] group-hover:-translate-x-0.5 transition-transform shrink-0" />
                <span>Pag pornire</span>
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Înapoi sus"
                title="Înapoi sus"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/15 shadow-md text-[#292524] hover:text-[#8C5E1A] dark:bg-[#161A24]/95 dark:hover:bg-[#1E2332] dark:border-white/15 dark:text-[#DDD6C8] dark:hover:text-[#D4A853] backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
              >
                <ArrowUp className="w-5 h-5 shrink-0" strokeWidth={2.75} />
              </button>
            </div>
          )}
        </div>
      )}

      {protectionToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-lg bg-[#1C1917]/95 text-[#FBF8F1] dark:bg-[#1E2332]/95 dark:text-[#F6F1E7] border border-[#D4A853]/40 shadow-lg text-xs sm:text-sm font-medium text-center pointer-events-none"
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
