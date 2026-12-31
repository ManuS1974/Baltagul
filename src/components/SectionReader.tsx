import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, MapPin } from 'lucide-react';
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
import { DictText } from './DictionaryText';

const ContentBlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => (
  <section className="space-y-2 min-w-0">
    {block.heading && (
      <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-1 border-b border-[#1C1917]/12 dark:border-white/25">
        {block.heading}
      </h3>
    )}

    <div className="editorial-prose text-[#292524] dark:text-[#DDD6C8]">
      {block.paragraphs.map((p, i) => (
        <p key={i} className="break-words">
          <DictText text={p} />
        </p>
      ))}
    </div>

    {block.media && (
      <figure className="my-2 max-w-xl mx-auto overflow-hidden rounded-xl bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#151D2D] dark:border-[#60A5FA]/48">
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
          <figcaption className="px-4 py-2.5 text-base leading-[1.7] text-justify indent-7 text-[#44403C] dark:text-[#E5E0D5] border-t border-[#1C1917]/10 dark:border-white/24 break-words">
            <DictText text={block.media.caption} />
          </figcaption>
        )}
      </figure>
    )}

    {block.bullets && block.bullets.length > 0 && (
      <div className="grid grid-cols-1 gap-2.5 pt-1">
        {block.bullets.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-[#F3EDE0]/85 border border-[#1C1917]/10 dark:bg-[#1B2438]/85 dark:border-white/24 p-4 space-y-1.5 min-w-0"
          >
            <h4 className="text-base font-bold text-center text-[#1D4ED8] dark:text-[#93C5FD] pb-1 border-b border-[#1C1917]/10 dark:border-white/24 break-words">
              {item.title}
            </h4>
            <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
              <DictText text={item.text} />
            </p>
            {item.quote && (
              <p className="text-base font-medium leading-[1.7] text-justify indent-7 text-[#1C1917] dark:text-[#EAE4D7] pt-1.5 border-t border-[#1C1917]/10 dark:border-white/24 break-words">
                <DictText text={item.quote} />
              </p>
            )}
          </div>
        ))}
      </div>
    )}

    {block.quote && (
      <blockquote className="my-2 py-3 px-4 rounded-xl bg-[#F3EDE0] border border-[#1D4ED8]/25 dark:bg-[#182235] dark:border-[#60A5FA]/48 min-w-0">
        <p className="text-base font-medium text-justify indent-7 text-[#1C1917] dark:text-[#F2ECE0] leading-[1.7] break-words">
          <DictText text={block.quote.text} />
        </p>
        {block.quote.source && (
          <footer className="mt-1 text-base font-medium text-justify text-[#1D4ED8] dark:text-[#60A5FA]">
            {block.quote.source}
          </footer>
        )}
      </blockquote>
    )}
  </section>
);

export const IntroducereSection: React.FC = () => (
  <article className="space-y-2.5">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
      Introducere
    </h2>

    <div className="space-y-3">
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
    <article className="space-y-3">
      <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
        Acțiune
      </h2>

      {/* Interactive Journey Itinerary */}
      <section
        aria-label="Itinerarul acțiunii"
        className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/25 dark:bg-[#1B2438] dark:border-[#60A5FA]/45 p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center justify-center gap-2 text-base font-bold text-center text-[#1D4ED8] dark:text-[#93C5FD] pb-1.5 border-b border-[#1C1917]/10 dark:border-white/24">
          <Compass className="w-4 h-4 shrink-0" />
          <span>Itinerar interactiv pe etapele căutării</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {ACTION_STAGES.map((stage) => {
            const active = stage.id === selectedStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`w-full min-h-[40px] flex items-center justify-center text-center rounded-md px-2.5 py-1.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                  active
                    ? 'bg-[#1D4ED8]/12 border-[#1D4ED8]/65 text-[#1C1917] dark:bg-[#60A5FA]/15 dark:border-[#60A5FA]/65 dark:text-[#F6F1E7]'
                    : 'bg-[#F3EDE0]/80 border-[#1C1917]/10 text-[#292524] hover:text-[#1C1917] hover:border-[#1C1917]/25 dark:bg-[#24304A]/80 dark:border-white/24 dark:text-[#E5E0D5] dark:hover:text-[#F6F1E7] dark:hover:border-white/20'
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold leading-snug break-words">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#151D2D] dark:border-white/24 p-4 space-y-2 min-w-0">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{activeStage.place}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{activeStage.chapters}</span>
          </div>
          <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            {activeStage.title}
          </h3>
          <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
            <DictText text={activeStage.summary} />
          </p>
          <p className="text-base leading-[1.7] text-justify text-[#1E40AF] dark:text-[#93C5FD] pt-1.5 border-t border-[#1C1917]/10 dark:border-white/24 break-words">
            <span className="font-semibold text-[#44403C] dark:text-[#DCD7CC]">Repere: </span>
            <DictText text={activeStage.keyDetail} />
          </p>
        </div>
      </section>

      {/* Interactive Route Map */}
      <VitoriaRouteMap />

      {/* Presentation of Action */}
      <section className="space-y-2">
        <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
          Prezentarea acțiunii
        </h3>
        <div className="editorial-prose text-[#292524] dark:text-[#DDD6C8]">
          {ACTIUNE_SUMMARY_PARAGRAPHS.map((paragraph, index) => (
            <p key={index} className="break-words">
              <DictText text={paragraph} />
            </p>
          ))}
        </div>
      </section>
    </article>
  );
};

export const PersonajeSection: React.FC = () => (
  <article className="space-y-3">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
      Personaje
    </h2>

    {/* Interactive Character Relationship Schema */}
    <CharacterRelationsSchema />

    {/* Presentation of Character Roles */}
    <section aria-label="Prezentarea rolurilor personajelor" className="space-y-2.5">
      <h3 className="heading-section font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
        Prezentarea rolurilor în roman
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {CHARACTER_PROFILES.map((person) => (
          <section
            key={person.id}
            className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#1B2438]/90 dark:border-white/25 p-4 sm:p-5 flex flex-col justify-between space-y-2 min-w-0"
          >
            <div className="space-y-1.5 min-w-0">
              <p className="text-xs font-semibold text-center text-[#1D4ED8] dark:text-[#60A5FA]">
                {person.category}
              </p>
              <h4 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24 break-words">
                {person.name}
              </h4>
              <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
                <DictText text={person.roleSummary} />
              </p>
            </div>
            <p className="text-base leading-[1.7] text-justify text-[#1E40AF] dark:text-[#93C5FD] pt-1.5 border-t border-[#1C1917]/10 dark:border-white/24 break-words">
              <span className="font-semibold text-[#44403C] dark:text-[#DCD7CC]">Moment cheie: </span>
              <DictText text={person.keyMoment} />
            </p>
          </section>
        ))}
      </div>
    </section>
  </article>
);

interface AnalizaSectionProps {
  activeSubId: AnalysisSubId | null;
  onSelectSub?: (id: AnalysisSubId | null) => void;
}

export const AnalizaSection: React.FC<AnalizaSectionProps> = ({
  activeSubId,
}) => {
  const currentSubId: AnalysisSubId = activeSubId ?? 'realism-teorie';
  const section = ANALYSIS_SECTIONS[currentSubId] ?? ANALYSIS_SECTIONS['realism-teorie'];
  const currentButton = ANALYSIS_SUB_BUTTONS.find((b) => b.id === currentSubId);

  return (
    <article className="space-y-3">
      <div className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#1B2438]/85 dark:border-white/25 p-4 sm:p-6 space-y-3">
        <header className="pb-1.5 border-b border-[#1C1917]/10 dark:border-white/25">
          <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight">
            {currentButton?.label ?? section.title}
          </h2>
        </header>

        <div className="space-y-3">
          {section.blocks.map((block, i) => (
            <ContentBlockRenderer key={i} block={block} />
          ))}
        </div>
      </div>
    </article>
  );
};

export const OpiniiCriticeSection: React.FC = () => (
  <article className="space-y-3">
    <h2 className="heading-page font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] tracking-tight pb-1.5 border-b border-[#1C1917]/12 dark:border-white/25">
      Opinii critice
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {OPINII_CRITICE.map((item) => (
        <section
          key={item.id}
          className="rounded-xl bg-[#FBF8F1]/95 border border-[#1C1917]/12 dark:bg-[#1B2438]/90 dark:border-white/25 p-5 flex flex-col justify-between space-y-2.5 min-w-0"
        >
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-center text-[#57534E] dark:text-[#D8DEE8]">
              {item.eraLabel}
            </p>

            <h3 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24 break-words">
              {item.critic}
            </h3>

            <div className="flex items-start gap-2 text-base font-medium text-[#1E40AF] dark:text-[#93C5FD] min-w-0">
              <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1" />
              <cite className="italic text-justify break-words">{item.work}</cite>
            </div>

            <p className="text-base font-semibold leading-[1.7] text-justify text-[#1D4ED8] dark:text-[#93C5FD] break-words">
              <DictText text={item.thesis} />
            </p>

            <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
              <DictText text={item.summary} />
            </p>
          </div>

          {item.keyQuote && (
            <blockquote className="pt-2 border-t border-[#1C1917]/10 dark:border-white/24 text-base font-medium leading-[1.7] text-justify indent-7 text-[#1C1917] dark:text-[#EAE4D7] break-words">
              <DictText text={item.keyQuote} />
            </blockquote>
          )}
        </section>
      ))}
    </div>
  </article>
);
