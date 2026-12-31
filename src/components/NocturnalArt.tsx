import React from 'react';

export const CarpathianNightBackdrop: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
    {/* Soft moonlight / warm daylight ambient glow only (no mountains behind buttons) */}
    <div
      className="hidden dark:block absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-25 blur-3xl"
      style={{
        background:
          'radial-gradient(circle, rgba(96,165,250,0.20) 0%, rgba(30,41,59,0.28) 45%, rgba(11,13,18,0) 75%)',
      }}
    />
    <div
      className="dark:hidden block absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-35 blur-3xl"
      style={{
        background:
          'radial-gradient(circle, rgba(29,78,216,0.14) 0%, rgba(219,234,254,0.35) 45%, rgba(248,244,236,0) 75%)',
      }}
    />
  </div>
);

export const VillageVisualVignette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
    {/* Night moon / sun arc & stars */}
    <circle cx="132" cy="20" r="8" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.2" strokeOpacity="0.85" />
    <circle cx="135" cy="18" r="6.5" className="fill-[#FBF8F1] dark:fill-[#13161E]" />
    <circle cx="28" cy="18" r="1" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" fillOpacity="0.7" />
    <circle cx="58" cy="12" r="1.2" className="fill-[#44403C] dark:fill-[#F1ECE2]" fillOpacity="0.45" />
    <circle cx="98" cy="24" r="1" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" fillOpacity="0.6" />
    {/* Pine trees */}
    <path d="M18 76L26 48L34 76H18Z" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.55" strokeWidth="1.1" />
    <path d="M124 76L134 42L144 76H124Z" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.55" strokeWidth="1.1" />
    <path d="M110 76L117 54L124 76H110Z" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.45" strokeWidth="1" />
    {/* Traditional mountain cottage (shingled roof + lit window) */}
    <path d="M48 54L74 36L100 54" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="53" y="54" width="42" height="22" className="stroke-[#44403C] dark:stroke-[#E5DDD0]" strokeOpacity="0.75" strokeWidth="1.1" />
    <rect x="64" y="60" width="9" height="9" className="fill-[#1D4ED8]/20 dark:fill-[#60A5FA]/28 stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1" />
    <rect x="79" y="61" width="8" height="15" className="stroke-[#44403C] dark:stroke-[#E5DDD0]" strokeOpacity="0.6" strokeWidth="1" />
    {/* Fence & river line */}
    <path d="M10 76H150" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeOpacity="0.4" strokeWidth="1" />
    <path d="M20 84C48 80 72 88 100 84C120 81 134 85 148 83" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const BaltagTrailVignette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
    {/* Mountain ridge & winding trail */}
    <path
      d="M12 72L48 34L78 56L114 26L148 72"
      className="stroke-[#78716C] dark:stroke-[#9CA3B0]"
      strokeOpacity="0.55"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M28 84C54 78 62 66 78 62C96 57 104 45 128 38"
      className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeOpacity="0.55"
      strokeWidth="1.1"
      strokeDasharray="3 3"
    />
    {/* Traditional Baltag (axe) silhouette */}
    <g transform="translate(80, 48) rotate(-28)">
      <rect
        x="-2"
        y="-32"
        width="4"
        height="66"
        rx="1.5"
        className="fill-[#EDE5D7] dark:fill-[#1C212E] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.2"
      />
      <path
        d="M2 -24L20 -29C22 -22 22 -12 18 -7L2 -11V-24Z"
        className="fill-[#1D4ED8]/20 dark:fill-[#60A5FA]/22 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M-2 -21L-12 -18L-2 -14"
        className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </g>
    {/* Cross at Stanisoara */}
    <path d="M114 14V24M110 18H118" className="stroke-[#44403C] dark:stroke-[#E5DDD0]" strokeOpacity="0.7" strokeWidth="1.1" />
  </svg>
);

export const AuthorChronicleVignette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 160 96" className={className} fill="none" aria-hidden="true">
    {/* Open book / chronicle */}
    <path
      d="M32 68C48 63 64 64 80 72C96 64 112 63 128 68V30C112 25 96 26 80 34C64 26 48 25 32 30V68Z"
      className="stroke-[#44403C] dark:stroke-[#E5DDD0]"
      strokeOpacity="0.72"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M80 34V72" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeOpacity="0.6" strokeWidth="1" />
    {/* Text lines inside pages */}
    <path d="M42 40H68M42 47H66M42 54H62" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
    <path d="M92 40H118M92 47H116M92 54H110" className="stroke-[#78716C] dark:stroke-[#9CA3B0]" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
    {/* Quill pen */}
    <path
      d="M84 52C95 36 112 20 128 14C124 28 112 42 94 50L84 52Z"
      className="fill-[#1D4ED8]/20 dark:fill-[#60A5FA]/20 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M80 57L84 52" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const SheepSymbol: React.FC<{ className?: string; flipped?: boolean }> = ({
  className = 'w-7 h-5',
  flipped = false,
}) => (
  <svg
    viewBox="0 0 36 26"
    fill="none"
    aria-hidden="true"
    className={`${className} ${flipped ? '-scale-x-100' : ''}`}
  >
    {/* Tail tuft */}
    <circle
      cx="5.5"
      cy="13.2"
      r="1.8"
      className="fill-[#1D4ED8]/18 dark:fill-[#60A5FA]/22 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.15"
    />
    {/* Legs */}
    <path
      d="M10.5 17.5V22.8M13.2 17.8V22.8M18.6 17.8V22.8M21.2 17.5V22.8"
      className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    {/* Woolly fleece body */}
    <path
      d="M9.5 17.5C7 17.5 5.6 15.6 6.2 13.4C5.4 11.4 6.6 8.9 9 8.7C9.9 6.7 12.6 6.1 14.5 7.1C16.5 5.7 19.6 6.2 21 8C23.1 7.9 24.5 9.7 24.1 11.8C25.1 13.4 24.2 16.5 22 17.2C20.5 17.8 18.4 17.7 16.8 17.4C14.7 17.9 11.6 17.8 9.5 17.5Z"
      className="fill-[#1D4ED8]/16 dark:fill-[#60A5FA]/20 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Head & ear facing right */}
    <path
      d="M23.6 10.6C25.4 9.5 28.4 9.9 29.9 11.7C30.8 12.8 30.6 14.4 29.3 15.1C27.6 16 25 15.6 23.6 14.1"
      className="fill-[#1D4ED8]/28 dark:fill-[#60A5FA]/32 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Ear */}
    <path
      d="M24.4 10.3C23.3 9.2 21.8 9.5 21.5 10.6C22.2 11.3 23.3 11.2 24.1 10.8"
      className="fill-[#1D4ED8]/32 dark:fill-[#60A5FA]/35 stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Eye */}
    <circle cx="27.3" cy="12.1" r="0.8" className="fill-[#1C1917] dark:fill-[#F6F1E7]" />
  </svg>
);

interface FlockSheepItem {
  leftPercent: number;
  scale: number;
  delay: string;
  yOffset: number;
  coat: 'white' | 'black';
}

interface FlockShepherdItem {
  leftPercent: number;
  scale: number;
  delay: string;
  yOffset: number;
  cloakTone: 'light' | 'dark';
}

interface FlockDogItem {
  leftPercent: number;
  scale: number;
  delay: string;
  yOffset: number;
  coatTone: 'grey' | 'amber' | 'pied';
}

const FLOCK_SHEEP_OFFSETS: FlockSheepItem[] = [
  { leftPercent: 3, scale: 0.9, delay: '0s', yOffset: 3, coat: 'white' },
  { leftPercent: 20, scale: 1.02, delay: '0.35s', yOffset: 0, coat: 'black' },
  { leftPercent: 28, scale: 0.8, delay: '0.7s', yOffset: 4, coat: 'white' },
  { leftPercent: 36, scale: 0.98, delay: '0.2s', yOffset: 1, coat: 'white' },
  { leftPercent: 54, scale: 1.06, delay: '0.55s', yOffset: 0, coat: 'black' },
  { leftPercent: 63, scale: 0.84, delay: '0.9s', yOffset: 3, coat: 'white' },
  { leftPercent: 72, scale: 0.95, delay: '0.45s', yOffset: 1, coat: 'black' },
  { leftPercent: 91, scale: 0.88, delay: '0.15s', yOffset: 2, coat: 'white' },
];

const FLOCK_SHEPHERDS: FlockShepherdItem[] = [
  { leftPercent: 10, scale: 0.96, delay: '0.1s', yOffset: 1, cloakTone: 'light' },
  { leftPercent: 43, scale: 1.02, delay: '0.5s', yOffset: 0, cloakTone: 'dark' },
  { leftPercent: 80, scale: 0.98, delay: '0.8s', yOffset: 2, cloakTone: 'light' },
];

const FLOCK_DOGS: FlockDogItem[] = [
  { leftPercent: 14.5, scale: 0.95, delay: '0.25s', yOffset: 2, coatTone: 'grey' },
  { leftPercent: 48, scale: 1.0, delay: '0.65s', yOffset: 1, coatTone: 'amber' },
  { leftPercent: 85.5, scale: 0.92, delay: '0.4s', yOffset: 2, coatTone: 'pied' },
];

const PastureSheep: React.FC<{ coat: 'white' | 'black'; className?: string }> = ({
  coat,
  className = 'w-9 h-7 sm:w-10 sm:h-8',
}) => {
  const isWhite = coat === 'white';
  const fleeceFill = isWhite ? '#FFFFFF' : '#181B20';
  const fleeceStroke = isWhite ? '#2E3A2D' : '#D8D4CA';
  const headFill = isWhite ? '#F3EFE6' : '#101216';
  const limbStroke = isWhite ? '#E5DFD3' : '#CFCAC0';
  const eyeFill = isWhite ? '#181B20' : '#F8FAFC';

  return (
    <svg viewBox="0 0 36 26" fill="none" aria-hidden="true" className={className}>
      {/* Tail tuft */}
      <circle
        cx="5.5"
        cy="13.2"
        r="1.9"
        fill={fleeceFill}
        stroke={fleeceStroke}
        strokeWidth="1.2"
      />
      {/* Legs */}
      <path
        d="M10.5 17.5V22.8M13.2 17.8V22.8M18.6 17.8V22.8M21.2 17.5V22.8"
        stroke={limbStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Woolly fleece body */}
      <path
        d="M9.5 17.5C7 17.5 5.6 15.6 6.2 13.4C5.4 11.4 6.6 8.9 9 8.7C9.9 6.7 12.6 6.1 14.5 7.1C16.5 5.7 19.6 6.2 21 8C23.1 7.9 24.5 9.7 24.1 11.8C25.1 13.4 24.2 16.5 22 17.2C20.5 17.8 18.4 17.7 16.8 17.4C14.7 17.9 11.6 17.8 9.5 17.5Z"
        fill={fleeceFill}
        stroke={fleeceStroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Head facing right */}
      <path
        d="M23.6 10.6C25.4 9.5 28.4 9.9 29.9 11.7C30.8 12.8 30.6 14.4 29.3 15.1C27.6 16 25 15.6 23.6 14.1"
        fill={headFill}
        stroke={fleeceStroke}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ear */}
      <path
        d="M24.4 10.3C23.3 9.2 21.8 9.5 21.5 10.6C22.2 11.3 23.3 11.2 24.1 10.8"
        fill={headFill}
        stroke={fleeceStroke}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eye */}
      <circle cx="27.3" cy="12.1" r="0.9" fill={eyeFill} />
    </svg>
  );
};

const PastureDog: React.FC<{ coatTone: 'grey' | 'amber' | 'pied'; className?: string }> = ({
  coatTone,
  className = 'w-9 h-7 sm:w-10 sm:h-8',
}) => {
  const bodyFill =
    coatTone === 'grey' ? '#78716C' : coatTone === 'amber' ? '#A16227' : '#EFE8DA';
  const bodyStroke = coatTone === 'pied' ? '#292524' : '#E7E0D3';
  const patchFill = coatTone === 'pied' ? '#3F372E' : '#44403C';
  const muzzleFill = coatTone === 'amber' ? '#78461B' : '#292524';

  return (
    <svg viewBox="0 0 38 28" fill="none" aria-hidden="true" className={className}>
      {/* Bushy curved tail */}
      <path
        d="M8.5 15C5.2 13.8 3.6 10.6 5.2 8.2C6.4 9.5 7.8 11 9.5 12.6"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Trotting legs */}
      <path
        d="M11 18.5L9.5 24.5M14.2 18.8L15.2 24.5M21.5 18.8L20.5 24.5M24.5 18.5L26.2 24.5"
        stroke={bodyStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Muscular shepherd dog torso */}
      <path
        d="M9 14.2C9 12 11.4 11 14.5 11.2H22.2C24.5 11.2 26 12.6 26.2 14.6C26.4 16.8 25 18.6 22.8 18.8H12C9.8 18.8 8.8 16.8 9 14.2Z"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Saddle / fur patch */}
      <path
        d="M13.5 11.3C15.5 11.2 18.5 11.2 20.5 11.5C20 13.8 18.2 15.2 16 15C14.2 14.8 13.3 13 13.5 11.3Z"
        fill={patchFill}
        opacity="0.7"
      />
      {/* Neck & chest ruff */}
      <path
        d="M23.5 11.6L26.8 8.6L29.6 10.6L26.5 15.5"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Pointed ears */}
      <polygon
        points="25.2,9.2 25.8,5 28,8.5"
        fill={patchFill}
        stroke={bodyStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points="27.5,8.9 28.6,5.3 29.8,9"
        fill={patchFill}
        stroke={bodyStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Snout & nose */}
      <path
        d="M28.6 9.8L33.4 11.2C34 11.5 34 12.6 33.2 13L28.5 13.2"
        fill={muzzleFill}
        stroke={bodyStroke}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="33.3" cy="11.6" r="0.85" fill="#0B0D12" />
      <circle cx="29.1" cy="10.4" r="0.8" fill="#FDE68A" />
      {/* Collar */}
      <path d="M24.2 12.2L26.8 14.6" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

const PastureShepherd: React.FC<{ cloakTone: 'light' | 'dark'; className?: string }> = ({
  cloakTone,
  className = 'w-9 h-12 sm:w-10 sm:h-14',
}) => {
  const isLight = cloakTone === 'light';
  const cloakFill = isLight ? '#EFE8D8' : '#3E2F23';
  const cloakStroke = isLight ? '#44403C' : '#D4A853';
  const capFill = isLight ? '#2C241E' : '#1E1B18';

  return (
    <svg viewBox="0 0 38 48" fill="none" aria-hidden="true" className={className}>
      {/* Tall wooden shepherd crook (bâtă ciobănească) */}
      <path
        d="M29 44V13C29 9.5 33.5 9.5 33.5 13"
        stroke="#D4A853"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Walking legs & opinci */}
      <path
        d="M15 35L12.5 44M21 35L23.5 44"
        stroke="#E7E0D3"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M11 44H14.5M22 44H25.5"
        stroke="#292524"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Shepherd cojoc / sumăn cloak */}
      <path
        d="M12.5 19C12.5 16.8 14.8 15.5 18 15.5C21.2 15.5 23.5 16.8 23.5 19L25 35H11L12.5 19Z"
        fill={cloakFill}
        stroke={cloakStroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Belt / chimir */}
      <path d="M12 26.5H24" stroke="#8C5E1A" strokeWidth="2.2" />
      {/* Arm holding the crook */}
      <path
        d="M22 20L28.5 24.5"
        stroke={cloakFill}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M22 20L28.5 24.5"
        stroke={cloakStroke}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="18" cy="11.5" r="3.4" fill="#F3D6B6" stroke="#44403C" strokeWidth="1" />
      {/* Traditional mountain căciulă */}
      <path
        d="M13.5 10.2C14 6 16.2 4.5 18.4 4.5C20.5 4.5 22.3 6.2 22.6 10.2H13.5Z"
        fill={capFill}
        stroke="#D4A853"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const FlockBand: React.FC = () => (
  <div className="relative w-1/2 h-full shrink-0">
    {FLOCK_SHEPHERDS.map((shepherd, idx) => (
      <div
        key={`shepherd-${idx}`}
        className="absolute bottom-3 sm:bottom-4 animate-sheep-bob"
        style={{
          left: `${shepherd.leftPercent}%`,
          animationDelay: shepherd.delay,
        }}
      >
        <div
          style={{
            transform: `translateY(${shepherd.yOffset}px) scale(${shepherd.scale})`,
            transformOrigin: 'bottom center',
          }}
        >
          <PastureShepherd cloakTone={shepherd.cloakTone} />
        </div>
      </div>
    ))}
    {FLOCK_DOGS.map((dog, idx) => (
      <div
        key={`dog-${idx}`}
        className="absolute bottom-3 sm:bottom-4 animate-sheep-bob"
        style={{
          left: `${dog.leftPercent}%`,
          animationDelay: dog.delay,
        }}
      >
        <div
          style={{
            transform: `translateY(${dog.yOffset}px) scale(${dog.scale})`,
            transformOrigin: 'bottom center',
          }}
        >
          <PastureDog coatTone={dog.coatTone} />
        </div>
      </div>
    ))}
    {FLOCK_SHEEP_OFFSETS.map((item, idx) => (
      <div
        key={`sheep-${idx}`}
        className="absolute bottom-3 sm:bottom-4 animate-sheep-bob"
        style={{
          left: `${item.leftPercent}%`,
          animationDelay: item.delay,
        }}
      >
        <div
          style={{
            transform: `translateY(${item.yOffset}px) scale(${item.scale})`,
            transformOrigin: 'bottom center',
          }}
        >
          <PastureSheep coat={item.coat} />
        </div>
      </div>
    ))}
  </div>
);

export const PastoralFlockFooter: React.FC = () => (
  <footer
    aria-hidden="true"
    className="relative z-10 w-full mt-8 sm:mt-10 h-32 sm:h-36 overflow-hidden pointer-events-none select-none border-t border-[#1C1917]/10 dark:border-white/25"
  >
    {/* Mountains, fir trees & green meadow / pasture exclusively in footer */}
    <svg
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
    >
      {/* Distant tall Carpathian mountain peaks */}
      <path
        d="M0,110 L95,62 L195,92 L310,28 L430,86 L565,18 L700,78 L830,16 L965,80 L1100,26 L1235,88 L1345,42 L1440,84 L1440,180 L0,180 Z"
        className="fill-[#DFD4C1] dark:fill-[#1F2D45] stroke-[#1D4ED8]/25 dark:stroke-[#93B4D8]/45 transition-colors duration-200"
        strokeWidth="1.5"
      />
      {/* Mid mountain ridge */}
      <path
        d="M0,126 L125,84 L250,108 L385,56 L515,102 L650,48 L785,96 L915,44 L1045,98 L1185,58 L1315,104 L1440,78 L1440,180 L0,180 Z"
        className="fill-[#EAE1D0] dark:fill-[#162530] stroke-[#6B645C]/30 dark:stroke-[#6FA38A]/45 transition-colors duration-200"
        strokeWidth="1.4"
      />
      {/* Distant meadow ridge */}
      <path
        d="M0,112 C240,82 460,124 720,96 C980,68 1210,114 1440,88 L1440,180 L0,180 Z"
        className="fill-[#5A7D52] dark:fill-[#264E31] stroke-[#3D5C3A]/35 dark:stroke-[#6BB880]/50 transition-colors duration-200"
        strokeWidth="1.4"
      />
      {/* Fir trees (brazi) standing clearly along the mountain foothills & pasture */}
      <g className="fill-[#2E4F2B] dark:fill-[#1B492A] stroke-[#1F371D]/65 dark:stroke-[#6BB880]/65" strokeWidth="1.15">
        {[
          [56, 108, 36], [84, 104, 44], [116, 108, 32],
          [238, 104, 34], [268, 98, 42], [298, 102, 30],
          [442, 108, 38], [474, 104, 44],
          [672, 98, 46], [704, 102, 36], [734, 96, 30],
          [888, 92, 42], [920, 96, 34], [952, 96, 40],
          [1168, 102, 44], [1198, 106, 34], [1232, 106, 38],
          [1378, 96, 40], [1408, 94, 32],
        ].map(([tx, ty, th], idx) => (
          <g key={idx}>
            <polygon points={`${tx},${ty - th} ${tx - th * 0.28},${ty - th * 0.44} ${tx + th * 0.28},${ty - th * 0.44}`} />
            <polygon points={`${tx},${ty - th * 0.66} ${tx - th * 0.36},${ty} ${tx + th * 0.36},${ty}`} />
          </g>
        ))}
      </g>
      {/* Mid pasture slope */}
      <path
        d="M0,130 C290,106 560,142 860,116 C1110,96 1280,130 1440,114 L1440,180 L0,180 Z"
        className="fill-[#43663D] dark:fill-[#1E4027] stroke-[#294425]/30 dark:stroke-[#5BA470]/40 transition-colors duration-200"
        strokeWidth="1.2"
      />
      {/* Foreground deep meadow grass band */}
      <path
        d="M0,148 C320,134 640,158 960,142 C1180,132 1320,150 1440,144 L1440,180 L0,180 Z"
        className="fill-[#2F4E2B] dark:fill-[#17341F] transition-colors duration-200"
      />
    </svg>

    {/* Continuously drifting flock of sheep and moving shepherds along the pasture */}
    <div className="absolute inset-x-0 bottom-0 h-16 sm:h-[72px] flex w-[200%] animate-flock-march">
      <FlockBand />
      <FlockBand />
    </div>
  </footer>
);


