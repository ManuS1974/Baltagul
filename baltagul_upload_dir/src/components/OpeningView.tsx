import React from 'react';
import { ChevronRight, Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';
import type { MainSectionId } from '../types';
import { SheepSymbol } from './NocturnalArt';

interface OpeningViewProps {
  onNavigate: (section: MainSectionId) => void;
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
      {/* Top Bar of Opening Page: Monitor (Expunere mare) + Theme selector (right) */}
      <div className="flex items-center justify-end gap-2.5 pb-3">
        <button
          type="button"
          onClick={onToggleLargeView}
          aria-pressed={isLargeView}
          aria-label={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
          title={isLargeView ? 'Ieșire din expunerea mare' : 'Expunere mare pe ecran'}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
            isLargeView
              ? 'bg-[#8C5E1A] border-[#8C5E1A] text-[#FBF8F1] dark:bg-[#D4A853] dark:border-[#D4A853] dark:text-[#0B0D12]'
              : 'bg-[#EFE8DA]/90 hover:bg-[#E5DEC9] border-[#1C1917]/12 text-[#44403C] dark:bg-[#13161E]/90 dark:hover:bg-[#1E2332] dark:border-[#D4A853]/25 dark:text-[#D6CFC2]'
          }`}
        >
          <Monitor className="w-4 h-4 shrink-0" />
        </button>

        <div
          role="group"
          aria-label="Selectare mod afișare"
          className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EFE8DA]/90 border border-[#1C1917]/12 dark:bg-[#13161E]/90 dark:border-[#D4A853]/25 shadow-sm"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            aria-pressed={theme === 'dark'}
            aria-label="Mod nocturn"
            title="Mod nocturn"
            className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
              theme === 'dark'
                ? 'bg-[#D4A853] text-[#0B0D12]'
                : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A9B0BE] dark:hover:text-[#F6F1E7]'
            }`}
          >
            <Moon className="w-3.5 h-3.5 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            aria-pressed={theme === 'light'}
            aria-label="Mod luminos"
            title="Mod luminos"
            className={`inline-flex items-center justify-center gap-1 px-2 h-7 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
              theme === 'light'
                ? 'bg-[#8C5E1A] text-[#FBF8F1] font-semibold'
                : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A9B0BE] dark:hover:text-[#F6F1E7]'
            }`}
          >
            <Sun className="w-3.5 h-3.5 shrink-0" />
            <span>Luminos</span>
          </button>
        </div>
      </div>

      {/* Artistic Header */}
      <header className="text-center pt-1 pb-8 md:pb-10">
        <div className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8C5E1A] dark:text-[#D4A853]/90 mb-3">
          <span className="w-8 h-px bg-[#8C5E1A]/45 dark:bg-[#D4A853]/50" aria-hidden="true" />
          <span>Mihail Sadoveanu</span>
          <span className="w-8 h-px bg-[#8C5E1A]/45 dark:bg-[#D4A853]/50" aria-hidden="true" />
        </div>

        <h1
          className="font-display italic font-semibold tracking-tight text-[#1C1917] dark:text-[#F6F1E7] heading-hero mx-auto text-center"
          style={{
            textShadow:
              theme === 'dark'
                ? '0 8px 32px rgba(212, 168, 83, 0.14)'
                : '0 6px 24px rgba(140, 94, 26, 0.10)',
          }}
        >
          Baltagul
        </h1>

        <div className="mt-4 flex items-center justify-center gap-2.5 sm:gap-3.5 px-2">
          <SheepSymbol className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" />
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#754D14] dark:text-[#E5C17A] text-center">
            roman realist, tradițional, per. interbelică: 1930
          </p>
          <SheepSymbol className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" flipped />
        </div>

        <p className="text-base text-[#57534E] dark:text-[#B6B0A4] mt-3 font-medium text-center">
          „Stăpâne, stăpâne, / Mai cheamă ș-un câne...”
        </p>

        <div className="mt-6 flex justify-center" aria-hidden="true">
          <div className="w-36 h-px bg-gradient-to-r from-transparent via-[#8C5E1A]/50 dark:via-[#D4A853]/55 to-transparent" />
        </div>
      </header>

      {/* Exclusively Main Buttons on 2 Columns */}
      <section aria-label="Cuprins interactiv" className="my-auto pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-start max-w-2xl mx-auto w-full">
          {/* Coloana 1 */}
          <div className="flex flex-col gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('introducere')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Introducere
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('actiune')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Acțiune
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('personaje')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Personaje
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('analiza')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Analiză
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          </div>

          {/* Coloana 2 */}
          <div className="flex flex-col gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('opinii-critice')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Opinii critice
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teste-grila')}
              className="group relative w-full rounded-xl bg-[#F4ECDC] hover:bg-[#FAF4E8] border border-[#8C5E1A]/35 hover:border-[#8C5E1A]/75 dark:bg-[#161A24] dark:hover:bg-[#1D2230] dark:border-[#D4A853]/35 dark:hover:border-[#D4A853]/75 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Teste
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#8C5E1A] dark:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('jocuri')}
              className="group relative w-full rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3.5 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] transition-colors">
                Jocuri tematice
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
