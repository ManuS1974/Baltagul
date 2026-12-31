import React, { useState } from 'react';
import { Download, Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';
import { SheepSymbol } from './NocturnalArt';

const ACCESS_HASH_HEX =
  '01e9c96090bf49229a297a3ce0df89cc5b19155380972492d4f1b75919896528';

export const ACCESS_SESSION_KEY = 'baltagul_session_access_token';

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function fallbackSha256Hex(bytes: Uint8Array): string {
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((val) => val.toString(16).padStart(8, '0'))
    .join('');
}

async function computeSha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return fallbackSha256Hex(bytes);
}

export function hasStoredSessionAccess(): boolean {
  try {
    return window.sessionStorage.getItem(ACCESS_SESSION_KEY) === ACCESS_HASH_HEX;
  } catch {
    return false;
  }
}

function persistSessionAccess(): void {
  try {
    window.sessionStorage.setItem(ACCESS_SESSION_KEY, ACCESS_HASH_HEX);
  } catch {
    // Ignore storage restriction errors in sandboxed iframes
  }
}

interface AccessGateProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onUnlock: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({
  theme,
  onChangeTheme,
  onUnlock,
}) => {
  const [code, setCode] = useState<string>('');
  const [showCode, setShowCode] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [checking, setChecking] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) {
      setError('Introduceți codul de acces primit pentru grupă.');
      return;
    }

    setChecking(true);
    setError('');
    try {
      const hashed = await computeSha256Hex(trimmed);
      if (hashed === ACCESS_HASH_HEX) {
        persistSessionAccess();
        onUnlock();
      } else {
        setError('Cod de acces incorect. Verificați majusculele și încercați din nou.');
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="relative z-10 flex-1 w-full flex flex-col justify-between px-4 sm:px-8 py-6 md:py-8 max-w-4xl mx-auto">
      {/* Top Bar: Theme switch (export link visible only in author editor preview) */}
      <div className="flex items-center justify-end gap-2.5 pb-2">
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

      {/* Centered Access Card */}
      <div className="my-auto py-8 flex flex-col items-center">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#1D4ED8] dark:text-[#60A5FA] mb-2">
            <span className="w-7 h-px bg-[#1D4ED8]/45 dark:bg-[#60A5FA]/50" aria-hidden="true" />
            <span>Mihail Sadoveanu</span>
            <span className="w-7 h-px bg-[#1D4ED8]/45 dark:bg-[#60A5FA]/50" aria-hidden="true" />
          </div>

          <h1
            className="font-display italic font-semibold tracking-tight text-[#1C1917] dark:text-[#F6F1E7] heading-hero mx-auto"
            style={{
              textShadow:
                theme === 'dark'
                  ? '0 8px 32px rgba(96, 165, 250, 0.16)'
                  : '0 6px 24px rgba(29, 78, 216, 0.10)',
            }}
          >
            Baltagul
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2.5">
            <SheepSymbol className="w-6 h-4 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1E40AF] dark:text-[#93C5FD]">
              roman realist, tradițional, per. interbelică: 1930
            </p>
            <SheepSymbol className="w-6 h-4 shrink-0" flipped />
          </div>
        </div>

        <section
          aria-labelledby="access-gate-title"
          className="w-full max-w-md rounded-2xl bg-[#FBF8F1]/96 border border-[#1C1917]/14 dark:bg-[#13161E]/92 dark:border-[#60A5FA]/25 shadow-xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1D4ED8]/10 dark:bg-[#60A5FA]/15 border border-[#1D4ED8]/30 dark:border-[#60A5FA]/35 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#1D4ED8] dark:text-[#60A5FA]" />
            </div>
            <div>
              <h2
                id="access-gate-title"
                className="heading-section font-bold text-[#1C1917] dark:text-[#F6F1E7]"
              >
                Acces rezervat grupei
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A9B0BE]">
                Introduceți codul de acces pentru această sesiune.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="group-access-code"
                className="block text-sm font-semibold text-[#292524] dark:text-[#DDD6C8]"
              >
                Cod de acces
              </label>
              <div className="relative">
                <input
                  id="group-access-code"
                  type={showCode ? 'text' : 'password'}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError('');
                  }}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoFocus
                  placeholder="Introduceți codul grupei"
                  className="w-full h-11 pl-3.5 pr-11 rounded-lg bg-white border border-[#1C1917]/20 text-[#1C1917] placeholder:text-[#78716C] dark:bg-[#0D1017] dark:border-white/15 dark:text-[#F6F1E7] dark:placeholder:text-[#7A8294] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#60A5FA]"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  aria-label={showCode ? 'Ascunde codul de acces' : 'Afișează codul de acces'}
                  title={showCode ? 'Ascunde codul' : 'Afișează codul'}
                  className="absolute inset-y-0 right-0 px-3 flex items-center justify-center text-[#57534E] hover:text-[#1C1917] dark:text-[#A9B0BE] dark:hover:text-[#F6F1E7] transition-colors focus-visible:outline-none"
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={checking}
              className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-[#FBF8F1] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] dark:text-[#0B0D12] text-sm sm:text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              {checking ? 'Se verifică...' : 'Intră în aplicație'}
            </button>
          </form>
        </section>
      </div>

      <div className="h-4" aria-hidden="true" />
    </main>
  );
};
