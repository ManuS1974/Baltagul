import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Compass, MapPin } from 'lucide-react';
import {
  ACTIUNE_SUMMARY_PARAGRAPHS,
  ACTION_STAGES,
  ANALYSIS_SECTIONS,
  ANALYSIS_SUB_BUTTONS,
  CHARACTER_PROFILES,
  INTRODUCERE_BLOCKS,
  OPINII_CRITICE,
} from '../data/novelContent';
import type { AnalysisSubId, ContentBlock } from '../types';
import { CharacterRelationsSchema, VitoriaRouteMap } from './ActiuneVisuals';

const ContentBlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => (
  <section className="space-y-4 min-w-0">
    {block.heading && (
      <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight">
        {block.heading}
      </h3>
    )}

    <div className="space-y-3.5 editorial-prose text-[#292524] dark:text-[#DDD6C8]">
      {block.paragraphs.map((p, i) => (
        <p key={i} className="break-words">
          {p}
        </p>
      ))}
    </div>

    {block.media && (
      <figure className="my-3 max-w-xl mx-auto overflow-hidden rounded-xl bg-[#F3EDE0] border border-[#8C5E1A]/25 dark:bg-[#0D1017] dark:border-[#D4A853]/25">
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#12141A]">
          <img
            src={block.media.src}
            alt={block.media.alt}
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none"
          />
        </div>
        {block.media.caption && (
          <figcaption className="px-4 py-3 text-base leading-[1.7] text-justify text-[#44403C] dark:text-[#CFC8BA] border-t border-[#1C1917]/10 dark:border-white/8 break-words">
            {block.media.caption}
          </figcaption>
        )}
      </figure>
    )}

    {block.bullets && block.bullets.length > 0 && (
      <div className="grid grid-cols-1 gap-3 pt-1">
        {block.bullets.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-[#F3EDE0]/85 border border-[#1C1917]/10 dark:bg-[#13161E]/85 dark:border-white/8 p-4 sm:p-5 space-y-2 min-w-0"
          >
            <h4 className="text-base font-bold text-center text-[#8C5E1A] dark:text-[#E5C17A] break-words">
              {item.title}
            </h4>
            <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
              {item.text}
            </p>
            {item.quote && (
              <p className="text-base font-medium leading-[1.7] text-justify text-[#1C1917] dark:text-[#EAE4D7] pt-2 border-t border-[#1C1917]/10 dark:border-white/8 break-words">
                {item.quote}
              </p>
            )}
          </div>
        ))}
      </div>
    )}

    {block.quote && (
      <blockquote className="my-4 py-4 px-5 rounded-xl bg-[#F3EDE0] border border-[#8C5E1A]/25 dark:bg-[#11141C] dark:border-[#D4A853]/25 min-w-0">
        <p className="text-base font-medium text-justify text-[#1C1917] dark:text-[#F2ECE0] leading-[1.7] break-words">
          {block.quote.text}
        </p>
        {block.quote.source && (
          <footer className="mt-2 text-base font-medium text-justify text-[#8C5E1A] dark:text-[#D4A853]/90">
            {block.quote.source}
          </footer>
        )}
      </blockquote>
    )}
  </section>
);

export const IntroducereSection: React.FC = () => (
  <article className="space-y-8">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
      Introducere
    </h2>

    <div className="space-y-8">
      {INTRODUCERE_BLOCKS.map((block, idx) => (
        <ContentBlockRenderer key={idx} block={block} />
      ))}
    </div>
  </article>
);

export const ActiuneSection: React.FC = () => {
  const [selectedStageId, setSelectedStageId] = useState<string>(ACTION_STAGES[0].id);
  const activeStage = ACTION_STAGES.find((s) => s.id === selectedStageId) ?? ACTION_STAGES[0];

  return (
    <article className="space-y-8">
      <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
        Acțiune
      </h2>

      {/* Interactive Journey Itinerary */}
      <section
        aria-label="Itinerarul acțiunii"
        className="rounded-xl bg-[#FBF8F1] border border-[#8C5E1A]/25 dark:bg-[#12151E] dark:border-[#D4A853]/20 p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-center justify-center gap-2 text-base font-semibold text-center text-[#8C5E1A] dark:text-[#E5C17A]">
          <Compass className="w-4 h-4 shrink-0" />
          <span>Itinerar interactiv pe etapele căutării</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {ACTION_STAGES.map((stage) => {
            const active = stage.id === selectedStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`w-full min-h-[56px] flex items-center justify-center text-center rounded-lg px-4 py-3 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853] ${
                  active
                    ? 'bg-[#8C5E1A]/12 border-[#8C5E1A]/65 text-[#1C1917] dark:bg-[#D4A853]/15 dark:border-[#D4A853]/65 dark:text-[#F6F1E7]'
                    : 'bg-[#F3EDE0]/80 border-[#1C1917]/10 text-[#292524] hover:text-[#1C1917] hover:border-[#1C1917]/25 dark:bg-[#171B26]/80 dark:border-white/8 dark:text-[#CFC8BA] dark:hover:text-[#F6F1E7] dark:hover:border-white/20'
                }`}
              >
                <span className="text-sm sm:text-base font-semibold leading-snug break-words">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#0D1017] dark:border-white/8 p-5 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-[#8C5E1A] dark:text-[#D4A853]">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{activeStage.place}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{activeStage.chapters}</span>
          </div>
          <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            {activeStage.title}
          </h3>
          <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
            {activeStage.summary}
          </p>
          <p className="text-base leading-[1.7] text-justify text-[#754D14] dark:text-[#E5C17A] pt-2 border-t border-[#1C1917]/10 dark:border-white/8 break-words">
            <span className="font-semibold text-[#44403C] dark:text-[#B6B0A4]">Repere: </span>
            {activeStage.keyDetail}
          </p>
        </div>
      </section>

      {/* Interactive Route Map */}
      <VitoriaRouteMap />

      {/* Presentation of Action */}
      <section className="space-y-4">
        <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
          Prezentarea acțiunii
        </h3>
        <div className="space-y-4 editorial-prose text-[#292524] dark:text-[#DDD6C8]">
          {ACTIUNE_SUMMARY_PARAGRAPHS.map((paragraph, index) => (
            <p key={index} className="break-words">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </article>
  );
};

export const PersonajeSection: React.FC = () => (
  <article className="space-y-8">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
      Personaje
    </h2>

    {/* Interactive Character Relationship Schema */}
    <CharacterRelationsSchema />

    {/* Presentation of Character Roles */}
    <section aria-label="Prezentarea rolurilor personajelor" className="space-y-4">
      <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
        Prezentarea rolurilor în roman
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHARACTER_PROFILES.map((person) => (
          <section
            key={person.id}
            className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#12151E]/90 dark:border-white/10 p-5 flex flex-col justify-between space-y-3 min-w-0"
          >
            <div className="space-y-2 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-center text-[#8C5E1A] dark:text-[#D4A853]">
                {person.category}
              </p>
              <h4 className="text-lg sm:text-xl font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] break-words">
                {person.name}
              </h4>
              <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
                {person.roleSummary}
              </p>
            </div>
            <p className="text-base leading-[1.7] text-justify text-[#754D14] dark:text-[#E5C17A] pt-2.5 border-t border-[#1C1917]/10 dark:border-white/8 break-words">
              <span className="font-semibold text-[#44403C] dark:text-[#B6B0A4]">Moment cheie: </span>
              {person.keyMoment}
            </p>
          </section>
        ))}
      </div>
    </section>
  </article>
);

interface AnalizaSectionProps {
  activeSubId: AnalysisSubId | null;
  onSelectSub: (id: AnalysisSubId | null) => void;
}

export const AnalizaSection: React.FC<AnalizaSectionProps> = ({
  activeSubId,
  onSelectSub,
}) => {
  if (!activeSubId) {
    return (
      <section aria-label="Analiză" className="space-y-8">
        <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
          Analiză
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ANALYSIS_SUB_BUTTONS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelectSub(sub.id)}
              className="group relative w-full min-h-[52px] rounded-xl bg-[#FBF8F1]/95 hover:bg-white border border-[#1C1917]/12 hover:border-[#8C5E1A]/55 dark:bg-[#13161E]/90 dark:hover:bg-[#191D28] dark:border-[#D4A853]/18 dark:hover:border-[#D4A853]/55 px-8 py-3 flex items-center justify-center text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
            >
              <span className="text-sm sm:text-base font-bold text-[#1C1917] group-hover:text-[#8C5E1A] dark:text-[#F6F1E7] dark:group-hover:text-[#E5C17A] leading-snug break-words transition-colors">
                {sub.label}
              </span>
              <ChevronRight className="w-4 h-4 absolute right-4 text-[#6B645C] group-hover:text-[#8C5E1A] dark:text-[#9CA3B0] dark:group-hover:text-[#D4A853] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          ))}
        </div>
      </section>
    );
  }

  const currentIndex = ANALYSIS_SUB_BUTTONS.findIndex((b) => b.id === activeSubId);
  const activeButton = ANALYSIS_SUB_BUTTONS[currentIndex];
  const prevSub = currentIndex > 0 ? ANALYSIS_SUB_BUTTONS[currentIndex - 1] : null;
  const nextSub =
    currentIndex >= 0 && currentIndex < ANALYSIS_SUB_BUTTONS.length - 1
      ? ANALYSIS_SUB_BUTTONS[currentIndex + 1]
      : null;
  const section = ANALYSIS_SECTIONS[activeSubId];

  return (
    <article className="space-y-6">
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => onSelectSub(null)}
          className="group inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#EFE8DA] hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-sm font-semibold text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#EAE4D7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
        >
          <ArrowLeft className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] group-hover:-translate-x-0.5 transition-transform shrink-0" />
          <span>Analiză</span>
        </button>
      </div>

      <div className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#12151E]/85 dark:border-white/10 p-5 sm:p-8 space-y-7">
        <header className="pb-5 border-b border-[#1C1917]/10 dark:border-white/10">
          <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight">
            {activeButton?.label ?? section.title}
          </h2>
        </header>

        <div className="space-y-8">
          {section.blocks.map((block, i) => (
            <ContentBlockRenderer key={i} block={block} />
          ))}
        </div>

        {(prevSub || nextSub) && (
          <nav
            aria-label="Navigare între sub-secțiunile analizei"
            className="pt-6 border-t border-[#1C1917]/10 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              {prevSub && (
                <button
                  type="button"
                  onClick={() => onSelectSub(prevSub.id)}
                  className="inline-flex items-center justify-center text-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3EDE0] hover:bg-[#EAE1CE] border border-[#1C1917]/12 text-sm sm:text-base font-semibold text-[#1C1917] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-white/10 dark:text-[#EAE4D7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] shrink-0" />
                  <span className="break-words">{prevSub.label}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              {nextSub && (
                <button
                  type="button"
                  onClick={() => onSelectSub(nextSub.id)}
                  className="inline-flex items-center justify-center text-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3EDE0] hover:bg-[#EAE1CE] border border-[#8C5E1A]/35 text-sm sm:text-base font-semibold text-[#754D14] dark:bg-[#171B26] dark:hover:bg-[#1E2332] dark:border-[#D4A853]/30 dark:text-[#E5C17A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E1A] dark:focus-visible:ring-[#D4A853]"
                >
                  <span className="break-words">{nextSub.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
};

export const OpiniiCriticeSection: React.FC = () => (
  <article className="space-y-8">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-4 border-b border-[#1C1917]/12 dark:border-white/10">
      Opinii critice
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {OPINII_CRITICE.map((item) => (
        <section
          key={item.id}
          className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#12151E]/90 dark:border-white/10 p-6 flex flex-col justify-between space-y-4 min-w-0"
        >
          <div className="space-y-2.5 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-center text-[#57534E] dark:text-[#A9B0BE]">
              {item.eraLabel}
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] break-words">
              {item.critic}
            </h3>

            <div className="flex items-start gap-2 text-base font-medium text-[#754D14] dark:text-[#E5C17A] min-w-0">
              <BookOpen className="w-4 h-4 text-[#8C5E1A] dark:text-[#D4A853] shrink-0 mt-1" />
              <cite className="italic text-justify break-words">{item.work}</cite>
            </div>

            <p className="text-base font-semibold leading-[1.7] text-justify text-[#8C5E1A] dark:text-[#E5C17A] break-words">
              {item.thesis}
            </p>

            <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
              {item.summary}
            </p>
          </div>

          {item.keyQuote && (
            <blockquote className="pt-3 border-t border-[#1C1917]/10 dark:border-white/8 text-base font-medium leading-[1.7] text-justify text-[#1C1917] dark:text-[#EAE4D7] break-words">
              {item.keyQuote}
            </blockquote>
          )}
        </section>
      ))}
    </div>
  </article>
);
