import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';

const HIGHLIGHT_ATTR = 'data-page-search-hit';
const ACTIVE_CLASS = 'page-search-hit-active';

const DIACRITIC_MAP: Record<string, string> = {
  ă: 'a',
  â: 'a',
  î: 'i',
  ș: 's',
  ş: 's',
  ț: 't',
  ţ: 't',
  á: 'a',
  à: 'a',
  ä: 'a',
  é: 'e',
  è: 'e',
  ê: 'e',
  ë: 'e',
  í: 'i',
  ì: 'i',
  ï: 'i',
  ó: 'o',
  ò: 'o',
  ô: 'o',
  ö: 'o',
  ú: 'u',
  ù: 'u',
  û: 'u',
  ü: 'u',
};

function normalizeForSearch(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i].toLowerCase();
    out += DIACRITIC_MAP[ch] ?? ch;
  }
  return out;
}

export function clearPageSearchHighlights(root: HTMLElement | null): void {
  if (!root) return;
  const marks = root.querySelectorAll(`mark[${HIGHLIGHT_ATTR}]`);
  if (marks.length === 0) return;

  const parentsToNormalize = new Set<Node>();
  marks.forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    while (mark.firstChild) {
      parent.insertBefore(mark.firstChild, mark);
    }
    parent.removeChild(mark);
    parentsToNormalize.add(parent);
  });

  parentsToNormalize.forEach((parent) => {
    if (parent.isConnected) {
      parent.normalize();
    }
  });
}

function shouldSkipTextNode(node: Text, root: HTMLElement): boolean {
  let el: HTMLElement | null = node.parentElement;
  while (el && el !== root) {
    const tag = el.tagName;
    if (
      tag === 'SCRIPT' ||
      tag === 'STYLE' ||
      tag === 'NOSCRIPT' ||
      tag === 'SVG' ||
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      el.getAttribute('role') === 'search' ||
      el.getAttribute('aria-hidden') === 'true'
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

function applyHighlights(root: HTMLElement, rawQuery: string): HTMLElement[] {
  const normalizedQuery = normalizeForSearch(rawQuery.trim());
  if (!normalizedQuery) return [];

  const qLen = normalizedQuery.length;
  const textNodes: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const t = node as Text;
      if (!t.nodeValue || !t.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (shouldSkipTextNode(t, root)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }

  const hits: HTMLElement[] = [];

  for (const textNode of textNodes) {
    const original = textNode.nodeValue ?? '';
    const normalized = normalizeForSearch(original);

    if (normalized.length !== original.length) {
      // Fallback: avoid index mismatch on unusual multi-unit lowercase conversions
      continue;
    }

    let searchFrom = 0;
    const ranges: Array<[number, number]> = [];
    while (searchFrom <= normalized.length - qLen) {
      const idx = normalized.indexOf(normalizedQuery, searchFrom);
      if (idx === -1) break;
      ranges.push([idx, idx + qLen]);
      searchFrom = idx + qLen;
    }

    if (ranges.length === 0) continue;

    const parent = textNode.parentNode;
    if (!parent) continue;

    const frag = document.createDocumentFragment();
    let cursor = 0;

    for (const [start, end] of ranges) {
      if (start > cursor) {
        frag.appendChild(document.createTextNode(original.slice(cursor, start)));
      }
      const mark = document.createElement('mark');
      mark.setAttribute(HIGHLIGHT_ATTR, 'true');
      mark.className = 'page-search-hit';
      mark.textContent = original.slice(start, end);
      frag.appendChild(mark);
      hits.push(mark);
      cursor = end;
    }

    if (cursor < original.length) {
      frag.appendChild(document.createTextNode(original.slice(cursor)));
    }

    parent.replaceChild(frag, textNode);
  }

  return hits;
}

interface PageSearchBarProps {
  targetRef: React.RefObject<HTMLElement | null>;
  routeKey: string;
  expandDirection?: 'left' | 'right';
}

export const PageSearchBar: React.FC<PageSearchBarProps> = ({
  targetRef,
  routeKey,
  expandDirection = 'left',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [totalMatches, setTotalMatches] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const matchesRef = useRef<HTMLElement[]>([]);

  // Reset search input and clear highlights whenever the page route changes
  useEffect(() => {
    setQuery('');
    setTotalMatches(0);
    setActiveIndex(0);
    setIsOpen(false);
    matchesRef.current = [];
  }, [routeKey]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const setActiveHit = useCallback((nextIndex: number, scroll: boolean) => {
    const hits = matchesRef.current;
    if (hits.length === 0) return;

    hits.forEach((el) => el.classList.remove(ACTIVE_CLASS));
    const safeIndex = ((nextIndex % hits.length) + hits.length) % hits.length;
    const target = hits[safeIndex];
    if (target) {
      target.classList.add(ACTIVE_CLASS);
      if (scroll) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    setActiveIndex(safeIndex);
  }, []);

  // Re-run highlights on query change (debounced slightly for smooth typing)
  useEffect(() => {
    const root = targetRef.current;
    const trimmed = query.trim();

    if (!root || !trimmed) {
      clearPageSearchHighlights(root);
      matchesRef.current = [];
      setTotalMatches(0);
      setActiveIndex(0);
      return;
    }

    const timer = window.setTimeout(() => {
      const currentRoot = targetRef.current;
      if (!currentRoot) return;
      clearPageSearchHighlights(currentRoot);
      const hits = applyHighlights(currentRoot, trimmed);
      matchesRef.current = hits;
      setTotalMatches(hits.length);
      if (hits.length > 0) {
        hits[0].classList.add(ACTIVE_CLASS);
        hits[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        setActiveIndex(0);
      } else {
        setActiveIndex(0);
      }
    }, 100);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query, routeKey, targetRef]);

  // Clean up any leftover marks on unmount
  useEffect(() => {
    return () => {
      clearPageSearchHighlights(targetRef.current);
      matchesRef.current = [];
    };
  }, [targetRef]);

  const handleClearOrClose = () => {
    clearPageSearchHighlights(targetRef.current);
    matchesRef.current = [];
    setQuery('');
    setTotalMatches(0);
    setActiveIndex(0);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClearOrClose();
      return;
    }
    if (e.key === 'Enter' && matchesRef.current.length > 0) {
      e.preventDefault();
      setActiveHit(e.shiftKey ? activeIndex - 1 : activeIndex + 1, true);
    }
  };

  const handleIconClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      return;
    }
    if (matchesRef.current.length > 0) {
      setActiveHit(activeIndex + 1, true);
    } else {
      inputRef.current?.focus();
    }
  };

  const hasQuery = query.trim().length > 0;

  if (!isOpen && !hasQuery) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Caută în pagină"
        title="Caută"
        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EFE8DA]/90 hover:bg-[#E5DEC9] border border-[#1C1917]/12 text-[#1D4ED8] dark:bg-[#161A24] dark:hover:bg-[#1E2332] dark:border-white/12 dark:text-[#60A5FA] shadow-sm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
      >
        <Search className="w-4 h-4 shrink-0" strokeWidth={2.25} />
      </button>
    );
  }

  return (
    <div
      role="search"
      aria-label="Căutare în pagină"
      className={`flex items-center w-[165px] sm:w-[210px] h-8 rounded-lg bg-[#EFE8DA]/95 dark:bg-[#161A24] border border-[#1D4ED8]/50 dark:border-[#60A5FA]/50 ring-2 ring-[#1D4ED8]/15 dark:ring-[#60A5FA]/15 transition-all px-2 gap-1 shrink-0 ${
        expandDirection === 'right' ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Caută în pagină"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        className="w-full min-w-0 bg-transparent text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F6F1E7] focus:outline-none"
      />

      {hasQuery && (
        <span
          aria-live="polite"
          className="text-[11px] font-semibold tabular-nums text-[#6B645C] dark:text-[#A9B0BE] whitespace-nowrap shrink-0 select-none"
        >
          {totalMatches > 0 ? `${activeIndex + 1}/${totalMatches}` : '0'}
        </span>
      )}

      {hasQuery && totalMatches > 1 && (
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setActiveHit(activeIndex - 1, true)}
            aria-label="Rezultatul anterior"
            title="Anterior"
            className="inline-flex items-center justify-center w-5 h-5 rounded text-[#57534E] hover:text-[#1D4ED8] dark:text-[#A9B0BE] dark:hover:text-[#60A5FA] transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveHit(activeIndex + 1, true)}
            aria-label="Rezultatul următor"
            title="Următor"
            className="inline-flex items-center justify-center w-5 h-5 rounded text-[#57534E] hover:text-[#1D4ED8] dark:text-[#A9B0BE] dark:hover:text-[#60A5FA] transition-colors"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={handleClearOrClose}
        aria-label="Închide căutarea"
        title="Închide"
        className="inline-flex items-center justify-center w-5 h-5 rounded text-[#57534E] hover:text-[#1D4ED8] dark:text-[#A9B0BE] dark:hover:text-[#60A5FA] transition-colors shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <button
        type="button"
        onClick={handleIconClick}
        aria-label={hasQuery && totalMatches > 0 ? 'Mergi la următorul rezultat' : 'Caută'}
        title="Caută"
        className="inline-flex items-center justify-center w-5 h-5 rounded text-[#1D4ED8] dark:text-[#60A5FA] hover:opacity-80 transition-opacity shrink-0"
      >
        <Search className="w-3.5 h-3.5" strokeWidth={2.25} />
      </button>
    </div>
  );
};
