import React, { createContext, useContext } from 'react';
import { DICTIONARY_TERMS } from '../data/dictionaryTerms';

interface DictionaryContextValue {
  openTerm: (term: string) => void;
  enabled: boolean;
}

const DictionaryLinkContext = createContext<DictionaryContextValue>({
  openTerm: () => {},
  enabled: false,
});

export const DictionaryLinkProvider: React.FC<{
  onOpenTerm: (term: string) => void;
  enabled?: boolean;
  children: React.ReactNode;
}> = ({ onOpenTerm, enabled = true, children }) => (
  <DictionaryLinkContext.Provider value={{ openTerm: onOpenTerm, enabled }}>
    {children}
  </DictionaryLinkContext.Provider>
);

export function getDictionaryTermSlug(term: string): string {
  return term
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface TermPatternEntry {
  term: string;
  regex: RegExp;
}

const TERM_PATTERNS: TermPatternEntry[] = [
  { term: 'tradiționalism', regex: /tradiționalis(?:m|mul|mului)|tradițional(?:ă|a|e|i|ei|ului)?/iu },
  { term: 'veridicitate', regex: /veridic(?:itate|itatea|ității|ă|e)?/iu },
  { term: 'simbolism', regex: /simbolis(?:m|mul|mului)/iu },
  { term: 'a investiga', regex: /investig(?:a|at|ată|ăm|ă|ează|hează|ație|ația|ației|ații|ator|are|area)/iu },
  { term: 'mitologie', regex: /mitologi(?:e|a|ei|c|că|ci|ce)/iu },
  { term: 'a iniția', regex: /iniți(?:a|at|ată|ați|ate|ază|ere|erea|erii|atic|atică|atici|atice|aticului)/iu },
  { term: 'neologic', regex: /neolog(?:ic|ică|ici|ice|ism|isme|ismele|ismelor)/iu },
  { term: 'realism', regex: /realis(?:m|mul|mului|t|tă|te|ți|ti|tului|tilor)/iu },
  { term: 'narativ', regex: /narativ(?:ul|ului|ă|a|ei|i|e|ele|elor)?/iu },
  { term: 'Văratic', regex: /Văratic(?:ul|ului)?/iu },
  { term: 'pășune', regex: /pășun(?:e|ea|ii|i|ile|ilor)/iu },
  { term: 'opincă', regex: /opinc(?:ă|a|i|ile|ilor)/iu },
  { term: 'baltag', regex: /baltag(?:ul|ului|e|ele|elor)?/iu },
  { term: 'chimir', regex: /chimir(?:ul|ului|e|ele)?/iu },
  { term: 'hogeag', regex: /hogeag(?:ul|ului|uri|urile)?/iu },
  { term: 'motive', regex: /motiv(?:ul|ului|e|ele|elor)?/iu },
  { term: 'răvaș', regex: /răvaș(?:ul|ului|e|ele)?/iu },
  { term: 'cojoc', regex: /cojo(?:c|cul|cului|ace|acele)/iu },
  { term: 'suman', regex: /suman(?:ul|ului|e|ele)?/iu },
  { term: 'stână', regex: /stân(?:ă|a|ei|i|ile|ilor)/iu },
  { term: 'baci', regex: /baci(?:ul|ului|i|ilor)?/iu },
  { term: 'prag', regex: /prag(?:ul|ului|uri|urile)?/iu },
];

const VALID_TERMS = new Set(DICTIONARY_TERMS.map((t) => t.term));

// Build a single combined Unicode-boundary regex with named capture groups
const COMBINED_SOURCE = TERM_PATTERNS.filter((p) => VALID_TERMS.has(p.term))
  .map((p, idx) => `(?<t${idx}>${p.regex.source})`)
  .join('|');

const COMBINED_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${COMBINED_SOURCE})(?![\\p{L}\\p{N}])`,
  'giu'
);

const GROUP_TO_TERM: Record<string, string> = {};
TERM_PATTERNS.filter((p) => VALID_TERMS.has(p.term)).forEach((p, idx) => {
  GROUP_TO_TERM[`t${idx}`] = p.term;
});

function resolveMatchedTerm(groups: Record<string, string | undefined> | undefined): string | null {
  if (!groups) return null;
  for (const [key, val] of Object.entries(groups)) {
    if (val !== undefined && GROUP_TO_TERM[key]) {
      return GROUP_TO_TERM[key];
    }
  }
  return null;
}

export const DictText: React.FC<{ text: string }> = ({ text }) => {
  const { openTerm, enabled } = useContext(DictionaryLinkContext);

  if (!enabled || !text) {
    return <>{text}</>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  COMBINED_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = COMBINED_REGEX.exec(text)) !== null) {
    const matchedWord = match[0];
    const start = match.index;
    const end = start + matchedWord.length;

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    const dictTerm = resolveMatchedTerm(match.groups);
    if (dictTerm) {
      parts.push(
        <button
          key={`d-${keyCounter++}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openTerm(dictTerm);
          }}
          title={`Vezi definiția pentru „${dictTerm}” în Dicționar`}
          className="inline [font:inherit] text-left text-[#9A3412] dark:text-[#F09A84] hover:text-[#7C2D12] dark:hover:text-[#FDBA74] underline decoration-dotted decoration-[#9A3412]/60 dark:decoration-[#F09A84]/60 underline-offset-[3px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9A3412] dark:focus-visible:ring-[#F09A84] rounded-sm"
        >
          {matchedWord}
        </button>
      );
    } else {
      parts.push(matchedWord);
    }

    lastIndex = end;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  if (parts.length === 0) {
    return <>{text}</>;
  }

  return <>{parts}</>;
};
