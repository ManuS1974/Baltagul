import React from 'react';
import { Download, Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';
import type { MainSectionId } from '../types';
import { SheepSymbol } from './NocturnalArt';
import { ANALYSIS_SUB_BUTTONS } from '../data/novelContent';

interface OpeningViewProps {
  onNavigate: (section: MainSectionId, subSection?: string | null) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  isLargeView: boolean;
  onToggleLargeView: () => void;
}

export const OpeningView: React.FC<OpeningViewProps> = ({
  onNavigate,
  theme,
  onChangeTheme,
  isLargeView,
  onToggleLargeView,
}) => {
  return (
    <main
      className={`relative z-10 flex-1 w-full flex flex-col justify-between px-4 sm:px-8 py-6 md:py-8 mx-auto transition-all duration-200 ${
        isLargeView ? 'max-w-none' : 'max-w-6xl'
      }`}
    >
      {/* Top Bar: Monitor + Light/Dark Symbol Switch */}
      <div className="flex items-center justify-end gap-2.5 pb-3">
        {typeof window !== 'undefined' &&
          (window.location.hostname.startsWith('ais-dev-') ||
            window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1') && (
            <a
              href="./site_pentru_github.zip"
              download="site_pentru_github.zip"
              title="Descarcă versiunea actualizată pentru GitHub Pages"
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-semibold bg-[#EFE8DA]/90 hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-[#44403C] dark:bg-[#13161E]/90 dark:hover:bg-[#1E2332] dark:border-[#60A5FA]/25 dark:text-[#D6CFC2] shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" />
              <span>Actualizare GitHub (ZIP)</span>
            </a>
          )}

        <button
          type="button"
          onClick={onToggleLargeView}
          aria-pressed={isLargeView}
          aria-label={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
          title={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
            isLargeView
              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:border-[#60A5FA] dark:text-[#0B0D12]'
              : 'bg-[#EFE8DA]/90 hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#44403C] dark:bg-[#13161E]/90 dark:hover:bg-[#1E2332] dark:border-[#60A5FA]/25 dark:text-[#D6CFC2]'
          }`}
        >
          <Monitor className="w-4 h-4 shrink-0" />
        </button>

        <div
          role="group"
          aria-label="Comutare mod luminos sau nocturn"
          className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EFE8DA]/90 border border-[#1C1917]/12 dark:bg-[#13161E]/90 dark:border-[#60A5FA]/25 shadow-sm"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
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
            onClick={() => onChangeTheme('dark')}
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
      </div>

      {/* Artistic Header */}
      <header className="text-center pt-1 pb-6 md:pb-8">
        <h1
          className="font-display italic font-semibold tracking-tight text-[#1C1917] dark:text-[#F6F1E7] heading-hero mx-auto text-center"
          style={{
            textShadow:
              theme === 'dark'
                ? '0 8px 32px rgba(96, 165, 250, 0.16)'
                : '0 6px 24px rgba(29, 78, 216, 0.10)',
          }}
        >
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
          <SheepSymbol className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" />
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#1E40AF] dark:text-[#93C5FD] text-center">
            roman realist, tradițional, per. interbelică: 1930
          </p>
          <SheepSymbol className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" flipped />
        </div>

        <div className="mt-4 flex justify-center" aria-hidden="true">
          <div className="w-36 h-px bg-gradient-to-r from-transparent via-[#1D4ED8]/50 dark:via-[#60A5FA]/55 to-transparent" />
        </div>
      </header>

      {/* Main Section Buttons: Joacă top centered, 2 columns in middle, Analiză bottom centered with 2-column sub-buttons */}
      <section aria-label="Secțiuni principale" className="my-auto pb-2">
        <div className="max-w-lg mx-auto w-full flex flex-col gap-1.5 sm:gap-2">
          {/* 1. Butonul Joacă sus centrat */}
          <div className="w-full max-w-sm mx-auto">
            <button
              type="button"
              onClick={() => onNavigate('jocuri')}
              className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-3 py-1.5 flex items-center justify-center gap-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span className="text-sm text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true">
                ⚔️
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                Joacă
              </span>
            </button>
          </div>

          {/* 2. Cele 2 coloane cu celelalte 6 butoane principale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 items-start w-full">
            {/* Column 1 */}
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => onNavigate('introducere')}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Introducere
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('actiune')}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Acțiune
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('personaje')}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Personaje
                </span>
              </button>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => onNavigate('opinii-critice')}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Opinii critice
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('teste-grila')}
                className="group w-full rounded-md bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#1D4ED8]/35 hover:border-[#1D4ED8]/75 dark:bg-[#161A24] dark:hover:bg-[#1D2230] dark:border-[#60A5FA]/35 dark:hover:border-[#60A5FA]/75 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Teste
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dictionar' as MainSectionId)}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-2.5 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Dicționar
                </span>
              </button>
            </div>
          </div>

          {/* 3. Butonul Analiză jos centrat + sub-butoanele organizate în 2 coloane */}
          <div className="w-full flex flex-col items-center gap-1.5 pt-0.5">
            <div className="w-full max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => onNavigate('analiza', 'realism-teorie')}
                className="group w-full rounded-md bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#1D4ED8]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#60A5FA]/20 dark:hover:border-[#60A5FA]/55 px-3 py-1.5 flex items-center justify-center text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#1D4ED8] dark:text-[#F6F1E7] dark:group-hover:text-[#93C5FD] transition-colors">
                  Analiză
                </span>
              </button>
            </div>

            {/* Sub-butoanele de la Analiză organizate în 2 coloane */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5">
              {ANALYSIS_SUB_BUTTONS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onNavigate('analiza', sub.id)}
                  className="rounded-md px-2 py-1 text-[11px] sm:text-xs font-semibold bg-[#F3EDE0] hover:bg-[#EAE1CE] border border-[#1C1917]/15 text-[#1C1917] dark:bg-[#161A24] dark:border-white/15 dark:text-[#EAE4D7] dark:hover:bg-[#1E2332] transition-colors text-center leading-tight min-h-[26px] sm:min-h-[28px] flex items-center justify-center"
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
