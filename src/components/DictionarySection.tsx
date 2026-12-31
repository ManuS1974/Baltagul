import React from 'react';
import { BookOpen } from 'lucide-react';
import { DICTIONARY_TERMS, DictionaryTerm } from '../data/dictionaryTerms';
import type { MainSectionId } from '../types';

interface DictionarySectionProps {
  onNavigate: (section: MainSectionId, subSection?: string | null) => void;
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
}) => {
  const sortedTerms = [...DICTIONARY_TERMS].sort((a, b) => {
    const keyA = stripInfinitivePrefix(a.term);
    const keyB = stripInfinitivePrefix(b.term);
    return keyA.localeCompare(keyB, 'ro');
  });

  const handleTermClick = (item: DictionaryTerm) => {
    onNavigate(item.targetSection, item.targetSubSection ?? null);
  };

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedTerms.map((item, idx) => (
          <article
            key={idx}
            className="rounded-xl bg-[#FBF8F1] border border-[#1C1917]/12 dark:bg-[#13161E] dark:border-white/10 p-4 sm:p-5 flex flex-col justify-between space-y-3 min-w-0 shadow-sm"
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
        ))}
      </div>
    </div>
  );
};
