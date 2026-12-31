import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { DICTIONARY_TERMS, DictionaryTerm } from '../data/dictionaryTerms';
import type { MainSectionId } from '../types';
import { getDictionaryTermSlug } from './DictionaryText';

interface DictionarySectionProps {
  onNavigate: (section: MainSectionId, subSection?: string | null) => void;
  highlightedTerm?: string | null;
  onClearHighlight?: () => void;
}

function stripInfinitivePrefix(word: string): string {
  const clean = word.trim().toLowerCase();
  if (clean.startsWith('a ') && clean.length > 2) {
    return clean.slice(2).trim();
  }
  return clean;
}

export const DictionarySection: React.FC<DictionarySectionProps> = ({
  onNavigate,
  highlightedTerm = null,
  onClearHighlight,
}) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const sortedTerms = [...DICTIONARY_TERMS].sort((a, b) => {
    const keyA = stripInfinitivePrefix(a.term);
    const keyB = stripInfinitivePrefix(b.term);
    return keyA.localeCompare(keyB, 'ro');
  });

  useEffect(() => {
    if (!highlightedTerm) {
      setActiveSlug(null);
      return;
    }

    const slug = getDictionaryTermSlug(highlightedTerm);
    setActiveSlug(slug);

    const scrollTimer = window.setTimeout(() => {
      const target = document.getElementById(`dict-${slug}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    const clearTimer = window.setTimeout(() => {
      setActiveSlug(null);
      onClearHighlight?.();
    }, 4500);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightedTerm, onClearHighlight]);

  const handleTermClick = (item: DictionaryTerm) => {
    onNavigate(item.targetSection, item.targetSubSection ?? null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedTerms.map((item) => {
          const slug = getDictionaryTermSlug(item.term);
          const isHighlighted = activeSlug === slug;
          return (
            <article
              key={slug}
              id={`dict-${slug}`}
              className={`rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-3 min-w-0 shadow-sm border transition-all duration-300 ${
                isHighlighted
                  ? 'bg-[#FEF2F2]/75 dark:bg-[#2A1815]/70 border-[#9A3412]/70 dark:border-[#F09A84]/70 ring-2 ring-[#9A3412] dark:ring-[#F09A84]'
                  : 'bg-[#FBF8F1] border-[#1C1917]/12 dark:bg-[#13161E] dark:border-white/10'
              }`}
            >
              <div className="space-y-2 min-w-0">
                <p className="text-base leading-[1.7] text-justify text-[#292524] dark:text-[#DDD6C8] break-words">
                  <button
                    type="button"
                    onClick={() => handleTermClick(item)}
                    className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1 mr-1"
                  >
                    <span>{item.term}</span>
                    <BookOpen className="w-3.5 h-3.5 inline shrink-0" />
                  </button>
                  <span>— {item.definition}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
