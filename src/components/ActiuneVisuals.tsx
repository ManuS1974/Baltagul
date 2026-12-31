import React, { useState } from 'react';
import { Compass, GitBranch, MapPin, Users } from 'lucide-react';
import { DictText } from './DictionaryText';

interface RouteStop {
  id: string;
  order: number;
  name: string;
  chapters: string;
  phase: 'pregatire' | 'cautare' | 'descoperire';
  x: number;
  y: number;
  labelDx?: number;
  labelDy?: number;
  labelAnchor?: 'start' | 'middle' | 'end';
  role: string;
  detail: string;
  characters: string;
}

const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'magura',
    order: 1,
    name: 'Măgura Tarcăului',
    chapters: 'cap. I–VII',
    phase: 'pregatire',
    x: 220,
    y: 448,
    labelDx: 0,
    labelDy: 24,
    labelAnchor: 'middle',
    role: 'Punctul de plecare și întoarcerea finală',
    detail:
      'Gospodăria familiei Lipan, cu căsuțe șindrilite între garduri de răzlogi sub pădurea de brad. Vitoria descifrează visul prevestitor, ține post negru 12 vineri, vinde marfa domnului David (38.000 lei) și pornește pe 10 martie alături de Gheorghiță.',
    characters: 'Vitoria, Gheorghiță, Minodora, Pr. Dănilă, Baba Maranda, Mitrea',
  },
  {
    id: 'bistrita-piatra',
    order: 2,
    name: 'Măn. Bistrița · Piatra',
    chapters: 'cap. IV–V',
    phase: 'pregatire',
    x: 472,
    y: 444,
    labelDx: 14,
    labelDy: 14,
    labelAnchor: 'start',
    role: 'Popas de pregătire spirituală și administrativă',
    detail:
      'Vitoria se roagă la icoana Sfintei Ana, primește sfatul starețului Visarion și reclamă dispariția prefectului din Piatra; tot în pregătire o duce pe Minodora la Mănăstirea Văratic (pentru adăpost temporar la mătușa Melania pe durata căutării, fără intenția de a se călugări).',
    characters: 'Vitoria, Gheorghiță, Starețul Visarion, Prefectul din Piatra',
  },
  {
    id: 'bicaz',
    order: 3,
    name: 'Bicaz',
    chapters: 'cap. VII',
    phase: 'cautare',
    x: 330,
    y: 382,
    labelDx: -14,
    labelDy: 12,
    labelAnchor: 'end',
    role: 'Primul popas pe valea Bistriței',
    detail:
      'La hanul lui Donea, Vitoria află că Nechifor Lipan a trecut în toamnă călare pe cal bun, mergând în sus spre Dorna.',
    characters: 'Vitoria, Gheorghiță, Domnul David, Donea hangiul',
  },
  {
    id: 'calugareni',
    order: 4,
    name: 'Călugăreni',
    chapters: 'cap. VII',
    phase: 'cautare',
    x: 286,
    y: 332,
    labelDx: 14,
    labelDy: 4,
    labelAnchor: 'start',
    role: 'Găzduirea lângă Piatra Teiului și Ceahlău',
    detail:
      'Acasă la negustorul David, în umbra albăstrie a Ceahlăului și lângă stânca solitară Piatra Teiului, soția acestuia confirmă că Nechifor a plecat singur spre Dorna asupra nopții, având bani asupra lui.',
    characters: 'Vitoria, Gheorghiță, Domnul David și soția sa',
  },
  {
    id: 'farcasa',
    order: 5,
    name: 'Farcașa',
    chapters: 'cap. VIII',
    phase: 'cautare',
    x: 248,
    y: 278,
    labelDx: -14,
    labelDy: 4,
    labelAnchor: 'end',
    role: 'Popasul din viscol și mărturia potcovarului',
    detail:
      'Îl întâlnesc pe subprefectul Anastase Balmez și poposesc la fierarul moș Pricop, care își amintește omul cu căciulă brumărie pe cal negru țintat în frunte.',
    characters: 'Subprefectul Anastase Balmez, Moș Pricop și baba Dochia',
  },
  {
    id: 'borca',
    order: 6,
    name: 'Borca',
    chapters: 'cap. IX–X',
    phase: 'cautare',
    x: 222,
    y: 224,
    labelDx: -14,
    labelDy: 4,
    labelAnchor: 'end',
    role: 'Cumătria și răscrucea spre Sabasa',
    detail:
      'La urcare participă la o cumătrie (punând dar rodin). La întoarcerea pe urma oilor, din Borca turma și cei trei călăreți cotesc „spre stânga”, părăsind apa Bistriței către Sabasa.',
    characters: 'Vitoria, Gheorghiță, preotul, lăhuza și nașii',
  },
  {
    id: 'cruci',
    order: 7,
    name: 'Cruci',
    chapters: 'cap. IX',
    phase: 'cautare',
    x: 162,
    y: 120,
    labelDx: -14,
    labelDy: 2,
    labelAnchor: 'end',
    role: 'Întâlnirea cu alaiul de nuntă',
    detail:
      'Pe gheața Bistriței dau peste săniile nuntașilor care păstrează „călindarul cel vechi”. Vitoria închină cu plosca și întreabă de călărețul cu căciulă brumărie.',
    characters: 'Vitoria, Gheorghiță, vorniceii și nuntașii',
  },
  {
    id: 'vatra-dornei',
    order: 8,
    name: 'Vatra Dornei',
    chapters: 'cap. IX',
    phase: 'cautare',
    x: 112,
    y: 72,
    labelDx: 14,
    labelDy: -6,
    labelAnchor: 'start',
    role: 'Proba scrisă din condica de vânzări',
    detail:
      'Sub străjile Rarăului și ale Pietrelor Doamnei, slujbașul neamț verifică registrul: în noiembrie, Nechifor a cumpărat 300 de oi de la Adamachi și Ursachi, apoi le-a vândut 100 altor doi munteni, pornind cu ei pe râul Neagra.',
    characters: 'Vitoria, Gheorghiță, slujbașul neamț',
  },
  {
    id: 'brosteni',
    order: 9,
    name: 'Broșteni',
    chapters: 'cap. X',
    phase: 'cautare',
    x: 198,
    y: 166,
    labelDx: 14,
    labelDy: 4,
    labelAnchor: 'start',
    role: 'Confluența Râului Neagra cu Bistrița',
    detail:
      'Urmând oile pe Neagra (prin Păltiniș și Dârmoxa), stăpânul neamț al hanului mare confirmă trecerea turmei cu baciul și a celor trei oameni călări, între care cel cu căciulă brumărie.',
    characters: 'Vitoria, Gheorghiță, hangiul neamț din Broșteni',
  },
  {
    id: 'sabasa',
    order: 10,
    name: 'Sabasa',
    chapters: 'cap. X, XII, XIV–XV',
    phase: 'descoperire',
    x: 408,
    y: 206,
    labelDx: 0,
    labelDy: -16,
    labelAnchor: 'middle',
    role: 'Trei călăreți, regăsirea lui Lupu și praznicul final',
    detail:
      'La crâșmarul Toma află că trecuseră trei călăreți. Revenită de la Suha, îl găsește aici pe câinele Lupu („Pripas”), îngroapă osemintele după datină și demască ucigașii la praznic.',
    characters: 'Domnu Toma, Catrina, Lupu, Bogza, Cuțui, Subprefectul Balmez',
  },
  {
    id: 'stanisoara-rapa',
    order: 11,
    name: 'Stânișoara · Râpa',
    chapters: 'cap. X, XIII',
    phase: 'descoperire',
    x: 575,
    y: 178,
    labelDx: 0,
    labelDy: -22,
    labelAnchor: 'middle',
    role: 'Crucea Talienilor și locul descoperirii crimei',
    detail:
      'Pe drumul șerpuit cu poduri de piatră, sub al doilea pod dinspre Sabasa, câinele Lupu îi conduce în râpă la osemintele lui Nechifor și ale calului său. Gheorghiță priveghează rămășițele peste noapte.',
    characters: 'Vitoria, Gheorghiță, Lupu, Nechifor Lipan (rămășițele)',
  },
  {
    id: 'suha',
    order: 12,
    name: 'Suha (Doi Meri)',
    chapters: 'cap. X–XI, XIV',
    phase: 'descoperire',
    x: 745,
    y: 222,
    labelDx: 0,
    labelDy: 24,
    labelAnchor: 'middle',
    role: 'Doi călăreți și identificarea ucigașilor',
    detail:
      'Spre valea Moldovei, la hanul lui Iorgu Vasiliu și al cucoanei Maria, Vitoria află că peste munte au coborât doar doi stăpâni: Calistrat Bogza și Ilie Cuțui. Urzește iscodirile și chemarea la primărie.',
    characters: 'Iorgu Vasiliu, Cucoana Maria, Calistrat Bogza, Ilie Cuțui, Ileana, Gafița',
  },
];

export const VitoriaRouteMap: React.FC = () => {
  const [selectedStopId, setSelectedStopId] = useState<string>('vatra-dornei');
  const activeStop = ROUTE_STOPS.find((s) => s.id === selectedStopId) ?? ROUTE_STOPS[0];

  const phaseLabel: Record<RouteStop['phase'], string> = {
    pregatire: 'Etapa I · Pregătirea',
    cautare: 'Etapa a II-a · Căutarea din han în han',
    descoperire: 'Etapa a III-a · Descoperirea și dreptatea',
  };

  return (
    <section
      aria-label="Harta drumului Vitoriei Lipan"
      className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/25 dark:bg-[#1B2438] dark:border-[#60A5FA]/45 p-4 sm:p-5 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-base font-bold text-center text-[#1D4ED8] dark:text-[#93C5FD] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Harta geografică a drumului Vitoriei Lipan</span>
          </div>
          <p className="text-base leading-[1.7] text-justify indent-7 text-[#44403C] dark:text-[#D8DEE8]">
            Selectați orice popas de pe hartă sau din lista de mai jos pentru a urmări relieful, apele și indiciile adunate.
          </p>
        </div>

        {/* Map Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#44403C] dark:text-[#E5E0D5] shrink-0">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-5 h-0.5 border-t-2 border-dotted border-[#57534E] dark:border-[#9CA3B0]" />
            <span>Pregătirea</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-5 h-0.5 border-t-2 border-dashed border-[#1D4ED8] dark:border-[#60A5FA]" />
            <span>Urcarea spre Dorna</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-5 h-0.5 bg-[#9A3412] dark:bg-[#E07A5F]" />
            <span>Urma oilor &amp; Sabasa–Suha</span>
          </span>
        </div>
      </div>

      {/* Geographically Realistic Topographic Route SVG */}
      <div className="rounded-xl bg-[#F2EBDC] border border-[#1C1917]/12 dark:bg-[#0B0E15] dark:border-white/24 overflow-hidden">
        <svg
          viewBox="0 0 920 500"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Harta geografică a itinerarului parcurs de Vitoria Lipan pe Valea Bistriței, Râul Neagra, Sabasa, Muntele Stânișoara și Suha"
        >
          <defs>
            <marker
              id="arrow-up-dorna"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            </marker>
            <marker
              id="arrow-sheep-trail"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" className="fill-[#9A3412] dark:fill-[#E07A5F]" />
            </marker>
          </defs>

          {/* Topographic Elevation Contours & Carpathian Relief Shading */}
          <g className="stroke-[#1C1917]/8 dark:stroke-white/6" fill="none" strokeWidth="1">
            <path d="M 35 120 Q 170 40 380 88 T 870 95" />
            <path d="M 20 240 Q 145 190 340 230 T 885 180" />
            <path d="M 25 365 Q 190 310 380 365 T 870 330" />
            <path d="M 45 450 Q 260 405 510 445 T 880 420" />
          </g>

          {/* Mountain Relief Massifs */}
          {/* 1. Rarău & Pietrele Doamnei (NE of Vatra Dornei) */}
          <g>
            <path
              d="M 225 90 L 265 44 L 288 60 L 306 32 L 325 56 L 358 90 Z"
              className="fill-[#1C1917]/7 stroke-[#1C1917]/22 dark:fill-white/5 dark:stroke-white/15"
              strokeWidth="1"
            />
            {/* Pietrele Doamnei limestone towers */}
            <path
              d="M 297 46 L 302 25 L 307 46 M 308 48 L 313 28 L 318 48"
              className="fill-[#1D4ED8]/20 stroke-[#1D4ED8]/60 dark:fill-[#60A5FA]/18 dark:stroke-[#60A5FA]/55"
              strokeWidth="1"
            />
            <text
              x="295"
              y="102"
              textAnchor="middle"
              className="fill-[#57534E] dark:fill-[#9CA3B0] text-[9.5px] font-medium"
            >
              Rarău · Pietrele Doamnei
            </text>
          </g>

          {/* 2. Masivul Ceahlău (West of Călugăreni & Bicaz) */}
          <g>
            <path
              d="M 55 352 L 95 282 L 136 276 L 156 290 L 185 352 Z"
              className="fill-[#1C1917]/8 stroke-[#1C1917]/25 dark:fill-white/6 dark:stroke-white/16"
              strokeWidth="1.1"
            />
            {/* Eastern cliff face shading */}
            <path
              d="M 136 276 L 146 352 L 185 352 L 156 290 Z"
              className="fill-[#1C1917]/6 dark:fill-white/4"
            />
            {/* Ridge hatching */}
            <path
              d="M 98 286 L 106 310 M 115 283 L 122 315 M 132 281 L 136 312"
              className="stroke-[#1C1917]/15 dark:stroke-white/12"
              strokeWidth="0.9"
            />
            <text
              x="120"
              y="366"
              textAnchor="middle"
              className="fill-[#57534E] dark:fill-[#9CA3B0] text-[10px] font-medium"
            >
              Masivul Ceahlău
            </text>
          </g>

          {/* Piatra Teiului solitary crag near Călugăreni */}
          <g>
            <path
              d="M 248 332 L 256 312 L 264 332 Z"
              className="fill-[#57534E]/35 stroke-[#1C1917]/40 dark:fill-[#9CA3B0]/35 dark:stroke-white/30"
              strokeWidth="1"
            />
            <text
              x="244"
              y="314"
              textAnchor="end"
              className="fill-[#57534E] dark:fill-[#9CA3B0] text-[8.5px] italic"
            >
              Piatra Teiului
            </text>
          </g>

          {/* 3. Muntele Stânișoara (between Sabasa & Suha) */}
          <g>
            <path
              d="M 480 232 L 542 150 L 575 166 L 615 138 L 672 232 Z"
              className="fill-[#1C1917]/7 stroke-[#1C1917]/22 dark:fill-white/5 dark:stroke-white/15"
              strokeWidth="1.1"
            />
            {/* Slope relief hachures */}
            <path
              d="M 544 156 L 530 190 M 558 164 L 546 196 M 614 144 L 626 184 M 628 166 L 642 204"
              className="stroke-[#1C1917]/15 dark:stroke-white/12"
              strokeWidth="0.9"
            />
            {/* Râpa ravine contour below 2nd bridge on Sabasa slope */}
            <path
              d="M 505 212 Q 528 232 552 214"
              fill="none"
              className="stroke-[#9A3412]/70 dark:stroke-[#E07A5F]/75"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <text
              x="524"
              y="238"
              textAnchor="middle"
              className="fill-[#9A3412] dark:fill-[#E07A5F] text-[9px] font-semibold"
            >
              Râpa (al 2-lea pod)
            </text>
            {/* Crucea Talienilor symbol at peak */}
            <path
              d="M 575 118 V138 M 567 125 H583"
              className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="575"
              y="112"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] text-[9px] font-medium"
            >
              Crucea Talienilor
            </text>
            <text
              x="605"
              y="246"
              textAnchor="middle"
              className="fill-[#57534E] dark:fill-[#9CA3B0] text-[10px] font-medium"
            >
              Muntele Stânișoara
            </text>
          </g>

          {/* 4. Munții Tarcăului ridge near Măgura */}
          <g>
            <path
              d="M 105 466 L 142 422 L 170 438 L 195 416 L 235 466 Z"
              className="fill-[#1C1917]/6 stroke-[#1C1917]/18 dark:fill-white/4 dark:stroke-white/12"
              strokeWidth="1"
            />
          </g>

          {/* Spruce / Fir forest motifs (Codri de brad) */}
          <g className="fill-[#3E5C46]/50 dark:fill-[#5E8268]/45">
            {[
              [142, 434], [154, 438], [166, 432],
              [82, 318], [94, 326], [174, 322],
              [194, 240], [202, 248],
              [256, 62], [268, 68], [336, 70],
              [508, 178], [520, 172], [636, 176], [648, 184],
            ].map(([tx, ty], i) => (
              <path
                key={i}
                d={`M ${tx} ${ty - 10} L ${tx - 4.5} ${ty} H ${tx + 4.5} Z M ${tx} ${ty - 15} L ${tx - 3.5} ${ty - 7} H ${tx + 3.5} Z`}
              />
            ))}
          </g>

          {/* Geographic Rivers */}
          <g fill="none" strokeLinecap="round">
            {/* Valea Bistriței (NW -> SE) */}
            <path
              d="M 86 42 C 134 90, 184 140, 212 198 C 234 252, 266 306, 312 362 C 350 406, 415 432, 558 468"
              className="stroke-[#3B7A9E]/42 dark:stroke-[#5B8FB9]/42"
              strokeWidth="5"
            />
            {/* Râul Neagra (SW of Dorna -> Broșteni) */}
            <path
              d="M 112 72 C 88 118, 96 164, 146 174 C 172 178, 186 172, 198 166"
              className="stroke-[#3B7A9E]/35 dark:stroke-[#5B8FB9]/35"
              strokeWidth="3"
            />
            {/* Pârâul Tarcăului (Măgura -> Gura Tarcăului) */}
            <path
              d="M 185 466 C 228 446, 298 426, 370 408"
              className="stroke-[#3B7A9E]/35 dark:stroke-[#5B8FB9]/35"
              strokeWidth="2.8"
            />
            {/* Pârâul Sabasa (Stânișoara -> Borca) */}
            <path
              d="M 520 198 C 456 202, 340 212, 222 224"
              className="stroke-[#3B7A9E]/28 dark:stroke-[#5B8FB9]/28"
              strokeWidth="2"
            />
            {/* Valea Moldovei (east of Suha) */}
            <path
              d="M 845 78 C 824 162, 818 250, 834 358"
              className="stroke-[#3B7A9E]/35 dark:stroke-[#5B8FB9]/35"
              strokeWidth="4"
            />
          </g>

          {/* Water & Valley Labels */}
          <text
            x="298"
            y="366"
            transform="rotate(42 298 366)"
            className="fill-[#2C5E8A]/80 dark:fill-[#7BA9CE]/80 text-[10px] italic"
          >
            Valea Bistriței
          </text>
          <text
            x="96"
            y="186"
            className="fill-[#2C5E8A]/80 dark:fill-[#7BA9CE]/80 text-[9.5px] italic"
          >
            Râul Neagra
          </text>
          <text
            x="292"
            y="444"
            transform="rotate(-14 292 444)"
            className="fill-[#2C5E8A]/80 dark:fill-[#7BA9CE]/80 text-[9.5px] italic"
          >
            Pârâul Tarcăului
          </text>
          <text
            x="844"
            y="260"
            transform="rotate(86 844 260)"
            className="fill-[#2C5E8A]/80 dark:fill-[#7BA9CE]/80 text-[10px] italic"
          >
            Valea Moldovei
          </text>

          {/* Novel-Specific Cultural & Landscape Motifs */}
          {/* Traditional cottages at Măgura */}
          <g className="stroke-[#1E40AF]/65 fill-[#1E40AF]/15 dark:stroke-[#60A5FA]/65 dark:fill-[#60A5FA]/15" strokeWidth="1">
            <path d="M 184 446 L 190 439 L 196 446 V453 H184 Z" />
            <path d="M 199 448 L 204 442 L 209 448 V453 H199 Z" />
          </g>

          {/* Monastery landmark at Măn. Văratic (NE of Piatra) */}
          <g>
            <path
              d="M 548 386 L 555 376 L 562 386 V395 H548 Z M 555 369 V376 M 552 372 H558"
              className="fill-[#1D4ED8]/15 stroke-[#1D4ED8]/75 dark:fill-[#60A5FA]/15 dark:stroke-[#60A5FA]/75"
              strokeWidth="1.1"
            />
            <text
              x="568"
              y="386"
              className="fill-[#57534E] dark:fill-[#9CA3B0] text-[9.5px]"
            >
              Măn. Văratic (Minodora)
            </text>
          </g>

          {/* Monastery cross symbol near Măn. Bistrița */}
          <path
            d="M 472 418 V429 M 467 422 H477"
            className="stroke-[#1D4ED8]/80 dark:stroke-[#60A5FA]/80"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Tiny sheep flock silhouettes along Neagra–Broșteni–Borca trail */}
          <g className="fill-[#1C1917]/45 dark:fill-[#F6F1E7]/55">
            <ellipse cx="148" cy="164" rx="4" ry="2.5" />
            <ellipse cx="158" cy="166" rx="3.5" ry="2.3" />
            <ellipse cx="167" cy="163" rx="3.8" ry="2.4" />
            <ellipse cx="305" cy="204" rx="4" ry="2.5" />
            <ellipse cx="315" cy="206" rx="3.5" ry="2.2" />
          </g>

          {/* Two stone arched bridges on Stânișoara pass */}
          <g className="stroke-[#57534E]/80 dark:stroke-[#A9B0BE]/75" fill="none" strokeWidth="1.3">
            <path d="M 476 196 Q 483 189 490 196" />
            <path d="M 522 192 Q 529 185 536 192" />
          </g>

          {/* Compass Rose */}
          <g transform="translate(866, 48)">
            <circle
              cx="0"
              cy="0"
              r="18"
              className="fill-[#FBF8F1]/85 stroke-[#1C1917]/15 dark:fill-[#13161E]/85 dark:stroke-white/15"
              strokeWidth="1"
            />
            <path d="M0 -12 L3 0 L0 12 L-3 0 Z" className="fill-[#1D4ED8] dark:fill-[#60A5FA]" />
            <path d="M-10 0 L0 -2.5 L10 0 L0 2.5 Z" className="fill-[#1C1917]/30 dark:fill-white/30" />
            <text
              x="0"
              y="-22"
              textAnchor="middle"
              className="fill-[#1D4ED8] dark:fill-[#60A5FA] text-[10px] font-semibold"
            >
              N
            </text>
          </g>

          {/* 1. Preparatory side trip: Măgura <-> Măn. Bistrița / Piatra <-> Măn. Văratic */}
          <path
            d="M 220 448 Q 345 456 472 444"
            fill="none"
            className="stroke-[#57534E]/60 dark:stroke-[#9CA3B0]/55"
            strokeWidth="1.6"
            strokeDasharray="3 4"
          />
          <path
            d="M 472 444 Q 515 412 548 392"
            fill="none"
            className="stroke-[#57534E]/45 dark:stroke-[#9CA3B0]/40"
            strokeWidth="1.3"
            strokeDasharray="2 4"
          />

          {/* 2. Outward journey up Bistrița: Măgura -> Bicaz -> Călugăreni -> Farcașa -> Borca -> Cruci -> Vatra Dornei */}
          <path
            d="M 220 448 L 330 382 L 286 332 L 248 278 L 222 224 L 162 120 L 112 72"
            fill="none"
            className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
            strokeWidth="2.4"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerMid="url(#arrow-up-dorna)"
            markerEnd="url(#arrow-up-dorna)"
          />

          {/* 3. Sheep & Vitoria's search route: Vatra Dornei -> Râul Neagra -> Broșteni -> Borca -> Sabasa -> Stânișoara -> Suha */}
          <path
            d="M 112 72 C 92 122, 108 164, 198 166 L 222 224 L 408 206 Q 486 196 575 178 L 745 222"
            fill="none"
            className="stroke-[#9A3412] dark:stroke-[#E07A5F]"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerMid="url(#arrow-sheep-trail)"
            markerEnd="url(#arrow-sheep-trail)"
          />

          {/* 4. Final return arc: Suha -> Râpa -> Sabasa */}
          <path
            d="M 745 222 Q 595 278 408 206"
            fill="none"
            className="stroke-[#9A3412]/60 dark:stroke-[#E07A5F]/60"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            markerEnd="url(#arrow-sheep-trail)"
          />

          {/* Interactive Stop Nodes */}
          {ROUTE_STOPS.map((stop) => {
            const isSelected = stop.id === selectedStopId;
            const isDiscovery = stop.phase === 'descoperire';
            const fillActive = isDiscovery
              ? 'fill-[#9A3412] dark:fill-[#E07A5F]'
              : 'fill-[#1D4ED8] dark:fill-[#60A5FA]';
            const strokeClass = isDiscovery
              ? 'stroke-[#9A3412] dark:stroke-[#E07A5F]'
              : 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]';

            return (
              <g
                key={stop.id}
                role="button"
                tabIndex={0}
                aria-label={`Popas ${stop.order}: ${stop.name} (${stop.chapters})`}
                onClick={() => setSelectedStopId(stop.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStopId(stop.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected && (
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r="16"
                    className={`${strokeClass} fill-transparent opacity-40`}
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={isSelected ? '11' : '9'}
                  className={
                    isSelected
                      ? `${fillActive} stroke-[#FBF8F1] dark:stroke-[#0B0D12]`
                      : `fill-[#FBF8F1] dark:fill-[#151923] ${strokeClass}`
                  }
                  strokeWidth="2"
                />
                <text
                  x={stop.x}
                  y={stop.y + 3.5}
                  textAnchor="middle"
                  className={`text-[10px] font-bold pointer-events-none ${
                    isSelected
                      ? 'fill-[#FBF8F1] dark:fill-[#0B0D12]'
                      : 'fill-[#1C1917] dark:fill-[#F6F1E7]'
                  }`}
                >
                  {stop.order}
                </text>
                <text
                  x={stop.x + (stop.labelDx ?? 0)}
                  y={stop.y + (stop.labelDy ?? -15)}
                  textAnchor={stop.labelAnchor ?? 'middle'}
                  className={`text-[11px] pointer-events-none ${
                    isSelected
                      ? 'fill-[#1C1917] dark:fill-[#F6F1E7] font-bold'
                      : 'fill-[#44403C] dark:fill-[#CFC8BA] font-medium'
                  }`}
                >
                  {stop.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick Stop Selector Buttons */}
      <div className="flex flex-wrap gap-2">
        {ROUTE_STOPS.map((stop) => {
          const active = stop.id === selectedStopId;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => setSelectedStopId(stop.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold text-center border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                active
                  ? 'bg-[#1D4ED8] text-[#FBF8F1] border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#0B0D12] dark:border-[#60A5FA]'
                  : 'bg-[#F3EDE0]/85 text-[#292524] border-[#1C1917]/12 hover:border-[#1D4ED8]/45 dark:bg-[#24304A] dark:text-[#E5E0D5] dark:border-white/25 dark:hover:border-[#60A5FA]/45'
              }`}
            >
              {stop.name}
            </button>
          );
        })}
      </div>

      {/* Selected Stop Detail Card */}
      <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#151D2D] dark:border-white/24 p-4 space-y-2 min-w-0">
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{phaseLabel[activeStop.phase]}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">{activeStop.chapters}</span>
        </div>
        <h4 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7] pb-1 border-b border-[#1C1917]/10 dark:border-white/24 break-words">
          {activeStop.name} — {activeStop.role}
        </h4>
        <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
          <DictText text={activeStop.detail} />
        </p>
        <p className="text-base leading-[1.7] text-justify text-[#44403C] dark:text-[#D8DEE8] pt-1.5 border-t border-[#1C1917]/10 dark:border-white/24 break-words">
          <span className="font-semibold text-[#1E40AF] dark:text-[#93C5FD]">Personaje: </span>
          {activeStop.characters}
        </p>
      </div>
    </section>
  );
};

/* ---------- Character Relationship Schema ---------- */

type RelationType = 'familie' | 'conflict' | 'sprijin' | 'autoritate';

interface CharacterNode {
  id: string;
  name: string;
  role: string;
  group: 'familie' | 'sat' | 'aliati' | 'antagonisti';
  x: number;
  y: number;
}

interface CharacterLink {
  from: string;
  to: string;
  type: RelationType;
  shortLabel: string;
  description: string;
}

const CHARACTER_NODES: CharacterNode[] = [
  {
    id: 'vitoria',
    name: 'Vitoria Lipan',
    role: 'Protagonista · soția justițiară',
    group: 'familie',
    x: 430,
    y: 220,
  },
  {
    id: 'nechifor',
    name: 'Nechifor Lipan',
    role: 'Oierul dispărut · victima',
    group: 'familie',
    x: 430,
    y: 78,
  },
  {
    id: 'gheorghita',
    name: 'Gheorghiță',
    role: 'Fiul · inițiere spre bărbăție',
    group: 'familie',
    x: 245,
    y: 120,
  },
  {
    id: 'minodora',
    name: 'Minodora',
    role: 'Fiica · atracția spre modern',
    group: 'familie',
    x: 135,
    y: 225,
  },
  {
    id: 'danila',
    name: 'Pr. Dănilă & Alexa',
    role: 'Sprijin duhovnicesc și pastoral',
    group: 'sat',
    x: 145,
    y: 345,
  },
  {
    id: 'maranda',
    name: 'Baba Maranda',
    role: 'Vrăjitoarea satului (superstiție)',
    group: 'sat',
    x: 320,
    y: 385,
  },
  {
    id: 'lupu',
    name: 'Câinele Lupu',
    role: 'Loialitate instinctuală & ghid',
    group: 'aliati',
    x: 610,
    y: 105,
  },
  {
    id: 'aliati',
    name: 'Cucoana Maria · Toma · David',
    role: 'Gazde, martori și iscodire',
    group: 'aliati',
    x: 560,
    y: 380,
  },
  {
    id: 'balmez',
    name: 'Subprefect Balmez',
    role: 'Autoritatea statului',
    group: 'aliati',
    x: 725,
    y: 335,
  },
  {
    id: 'bogza-cutui',
    name: 'Calistrat Bogza & Ilie Cuțui',
    role: 'Ucigașii (gospodari din Doi Meri)',
    group: 'antagonisti',
    x: 720,
    y: 190,
  },
];

const CHARACTER_LINKS: CharacterLink[] = [
  {
    from: 'vitoria',
    to: 'nechifor',
    type: 'familie',
    shortLabel: 'Devotament conjugal',
    description:
      'Iubire statornică de peste 20 de ani și datorie creștină absolută: Vitoria nu își găsește liniștea până nu îl îngroapă creștinește și nu îi răzbună moartea.',
  },
  {
    from: 'vitoria',
    to: 'gheorghita',
    type: 'familie',
    shortLabel: 'Inițiere & parteneriat',
    description:
      'Relație dinamică: evoluează de la subordonare și mentorat aspru la un tandem complementar — Vitoria este „mintea tactică”, iar Gheorghiță devine „brațul justițiar”.',
  },
  {
    from: 'gheorghita',
    to: 'nechifor',
    type: 'familie',
    shortLabel: 'Continuitate filială',
    description:
      'Poartă adevăratul nume de botez al tatălui („Gheorghiță”), priveghează osemintele în râpă și preia locul de cap al familiei.',
  },
  {
    from: 'vitoria',
    to: 'minodora',
    type: 'conflict',
    shortLabel: 'Conflict tradiție–modern',
    description:
      'Dezacord între generații: Vitoria respinge moda orășenească și legătura cu Ghiță Topor, încredințând-o pe fată surorii sale Melania (la Văratic) spre pază și disciplină pe timpul absenței de acasă, fără gând de călugărie.',
  },
  {
    from: 'vitoria',
    to: 'danila',
    type: 'sprijin',
    shortLabel: 'Încredere și rânduială',
    description:
      'Părintele Dănilă îi scrie răvașul și jalba și îi sfințește baltagul lui Gheorghiță; baciul Alexa păzește oile la Jijia.',
  },
  {
    from: 'vitoria',
    to: 'maranda',
    type: 'autoritate',
    shortLabel: 'Distanțare lucidă',
    description:
      'Deși îi cere sfatul, Vitoria nu se lasă amăgită de povestea „femeii cu ochi verzi”, preferând credința, visul prevestitor și investigația rațională.',
  },
  {
    from: 'vitoria',
    to: 'aliati',
    type: 'sprijin',
    shortLabel: 'Alianță & iscodire',
    description:
      'Domnul David o însoțește până la Călugăreni, moș Pricop și domnul Toma confirmă trecerea lui Nechifor, iar cucoana Maria (Suha) colaborează activ la iscodirea soțiilor ucigașilor (Ileana și Gafița).',
  },
  {
    from: 'vitoria',
    to: 'balmez',
    type: 'autoritate',
    shortLabel: 'Manipulare subtilă',
    description:
      'Relație ierarhică răsturnată discret: Vitoria se preface umilă, dar îl dirijează pe subprefect (inventând un „martor”) să îi convoace pe suspecți la înmormântare.',
  },
  {
    from: 'vitoria',
    to: 'bogza-cutui',
    type: 'conflict',
    shortLabel: 'Conflict justițiar',
    description:
      'Confruntare psihologică și morală: prin întrebări-capcană și reconstituirea crimei la praznic, Vitoria îl determină pe Bogza să se trădeze.',
  },
  {
    from: 'gheorghita',
    to: 'bogza-cutui',
    type: 'conflict',
    shortLabel: 'Pedeapsa cu baltagul',
    description:
      'În punctul culminant, Gheorghiță îl lovește pe Bogza în frunte cu muchea propriului său baltag, împlinind legea talionului.',
  },
  {
    from: 'nechifor',
    to: 'bogza-cutui',
    type: 'conflict',
    shortLabel: 'Trădare & omor',
    description:
      'Foști tovarăși de drum din Vatra Dornei, Bogza și Cuțui îl ucid mișelește pe Nechifor sub Crucea Talienilor din lăcomie pentru turma de oi.',
  },
  {
    from: 'lupu',
    to: 'nechifor',
    type: 'sprijin',
    shortLabel: 'Loialitate neclintită',
    description:
      'Câinele își apără stăpânul în momentul atacului, veghează râpa până iarna și păstrează legătura dintre mort și cei vii.',
  },
  {
    from: 'lupu',
    to: 'vitoria',
    type: 'sprijin',
    shortLabel: 'Călăuză spre adevăr',
    description:
      'Recunoscându-și stăpâna la Sabasa, Lupu o conduce direct în râpa cu oseminte, iar la final se repede la beregata lui Calistrat Bogza.',
  },
];

const RELATION_STYLE: Record<
  RelationType,
  { label: string; strokeClass: string; badgeClass: string; dash?: string }
> = {
  familie: {
    label: 'Familie și inițiere',
    strokeClass: 'stroke-[#1D4ED8] dark:stroke-[#60A5FA]',
    badgeClass: 'text-[#1D4ED8] dark:text-[#93C5FD]',
  },
  conflict: {
    label: 'Conflict, trădare și justiție',
    strokeClass: 'stroke-[#9A3412] dark:stroke-[#E07A5F]',
    badgeClass: 'text-[#9A3412] dark:text-[#F09A84]',
    dash: '6 4',
  },
  sprijin: {
    label: 'Sprijin, alianță și loialitate',
    strokeClass: 'stroke-[#2C5E8A] dark:stroke-[#6CA6D9]',
    badgeClass: 'text-[#2C5E8A] dark:text-[#86B8E4]',
    dash: '2 4',
  },
  autoritate: {
    label: 'Autoritate și strategie tactică',
    strokeClass: 'stroke-[#57534E] dark:stroke-[#9CA3B0]',
    badgeClass: 'text-[#57534E] dark:text-[#DCE2EC]',
    dash: '10 3 2 3',
  },
};

export const CharacterRelationsSchema: React.FC = () => {
  const [selectedCharId, setSelectedCharId] = useState<string>('vitoria');
  const [typeFilter, setTypeFilter] = useState<'toate' | RelationType>('toate');

  const selectedChar =
    CHARACTER_NODES.find((c) => c.id === selectedCharId) ?? CHARACTER_NODES[0];

  const matchingLinks = CHARACTER_LINKS.filter((link) => {
    const involvesSelected = link.from === selectedCharId || link.to === selectedCharId;
    const matchesFilter = typeFilter === 'toate' || link.type === typeFilter;
    return involvesSelected && matchesFilter;
  });

  const getNodeById = (id: string) => CHARACTER_NODES.find((n) => n.id === id);

  return (
    <section
      aria-label="Schema relațiilor dintre personaje"
      className="rounded-xl bg-[#FBF8F1] border border-[#1D4ED8]/25 dark:bg-[#1B2438] dark:border-[#60A5FA]/45 p-4 sm:p-5 space-y-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-base font-bold text-center text-[#1D4ED8] dark:text-[#93C5FD] pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
            <GitBranch className="w-4 h-4 shrink-0" />
            <span>Schema personajelor și tipurile de relații</span>
          </div>
          <p className="text-base leading-[1.7] text-justify indent-7 text-[#44403C] dark:text-[#D8DEE8]">
            Apăsați pe un personaj sau filtrați după tipul legăturii pentru a evidenția raporturile din roman.
          </p>
        </div>

        {/* Relation Type Filter */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFE8DA] border border-[#1C1917]/10 dark:bg-[#151D2D] dark:border-white/24">
          <button
            type="button"
            onClick={() => setTypeFilter('toate')}
            className={`px-3 py-1.5 rounded-md text-sm font-semibold text-center whitespace-nowrap transition-colors ${
              typeFilter === 'toate'
                ? 'bg-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:text-[#0B0D12]'
                : 'text-[#44403C] hover:text-[#1C1917] dark:text-[#D8DEE8] dark:hover:text-[#F6F1E7]'
            }`}
          >
            Toate relațiile
          </button>
          {(Object.keys(RELATION_STYLE) as RelationType[]).map((relType) => (
            <button
              key={relType}
              type="button"
              onClick={() => setTypeFilter(relType)}
              className={`px-3 py-1.5 rounded-md text-sm font-semibold text-center whitespace-nowrap transition-colors ${
                typeFilter === relType
                  ? 'bg-[#1D4ED8] text-[#FBF8F1] dark:bg-[#60A5FA] dark:text-[#0B0D12]'
                  : 'text-[#44403C] hover:text-[#1C1917] dark:text-[#D8DEE8] dark:hover:text-[#F6F1E7]'
              }`}
            >
              {RELATION_STYLE[relType].label.split(',')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#44403C] dark:text-[#E5E0D5]">
        {(Object.keys(RELATION_STYLE) as RelationType[]).map((relType) => {
          const st = RELATION_STYLE[relType];
          return (
            <span key={relType} className="inline-flex items-center gap-2 whitespace-nowrap">
              <svg width="26" height="8" viewBox="0 0 26 8" aria-hidden="true">
                <line
                  x1="1"
                  y1="4"
                  x2="25"
                  y2="4"
                  className={st.strokeClass}
                  strokeWidth="2.2"
                  strokeDasharray={st.dash}
                  strokeLinecap="round"
                />
              </svg>
              <span>{st.label}</span>
            </span>
          );
        })}
      </div>

      {/* Interactive Network SVG */}
      <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#0C0F16] dark:border-white/24 overflow-hidden">
        <svg
          viewBox="0 0 860 440"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Schemă interactivă cu personajele romanului Baltagul și tipul relațiilor dintre ele"
        >
          {/* Connection lines & inline labels */}
          {CHARACTER_LINKS.map((link, idx) => {
            const fromNode = getNodeById(link.from);
            const toNode = getNodeById(link.to);
            if (!fromNode || !toNode) return null;

            const isConnectedToSelected =
              link.from === selectedCharId || link.to === selectedCharId;
            const matchesFilter = typeFilter === 'toate' || link.type === typeFilter;
            const emphasized = isConnectedToSelected && matchesFilter;
            const st = RELATION_STYLE[link.type];

            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;

            return (
              <g
                key={`${link.from}-${link.to}-${idx}`}
                opacity={matchesFilter ? (emphasized ? 1 : 0.25) : 0.08}
              >
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  className={st.strokeClass}
                  strokeWidth={emphasized ? '2.4' : '1.4'}
                  strokeDasharray={st.dash}
                  strokeLinecap="round"
                />
                {emphasized && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x="-58"
                      y="-10"
                      width="116"
                      height="18"
                      rx="4"
                      className="fill-[#FBF8F1]/95 stroke-[#1C1917]/15 dark:fill-[#151923]/95 dark:stroke-white/15"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="2.5"
                      textAnchor="middle"
                      className="fill-[#1C1917] dark:fill-[#F6F1E7] text-[9.5px] font-medium"
                    >
                      {link.shortLabel}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Character Nodes */}
          {CHARACTER_NODES.map((node) => {
            const isSelected = node.id === selectedCharId;
            const isNeighbor = CHARACTER_LINKS.some(
              (l) =>
                (typeFilter === 'toate' || l.type === typeFilter) &&
                ((l.from === selectedCharId && l.to === node.id) ||
                  (l.to === selectedCharId && l.from === node.id))
            );
            const dimmed = !isSelected && !isNeighbor;

            const boxWidth = node.name.length > 22 ? 196 : node.name.length > 14 ? 160 : 136;
            const halfW = boxWidth / 2;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.name} — ${node.role}`}
                onClick={() => setSelectedCharId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCharId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                opacity={dimmed ? 0.45 : 1}
              >
                <rect
                  x={node.x - halfW}
                  y={node.y - 23}
                  width={boxWidth}
                  height="46"
                  rx="8"
                  className={
                    isSelected
                      ? 'fill-[#1D4ED8] stroke-[#1D4ED8] dark:fill-[#60A5FA] dark:stroke-[#60A5FA]'
                      : node.group === 'antagonisti'
                        ? 'fill-[#FBF8F1] stroke-[#9A3412]/55 dark:fill-[#161A24] dark:stroke-[#E07A5F]/55'
                        : 'fill-[#FBF8F1] stroke-[#1C1917]/20 dark:fill-[#161A24] dark:stroke-[#60A5FA]/30'
                  }
                  strokeWidth={isSelected ? '2' : '1.2'}
                />
                <text
                  x={node.x}
                  y={node.y - 3}
                  textAnchor="middle"
                  className={`text-[11.5px] font-semibold pointer-events-none ${
                    isSelected
                      ? 'fill-[#FBF8F1] dark:fill-[#0B0D12]'
                      : 'fill-[#1C1917] dark:fill-[#F6F1E7]'
                  }`}
                >
                  {node.name}
                </text>
                <text
                  x={node.x}
                  y={node.y + 13}
                  textAnchor="middle"
                  className={`text-[9.5px] pointer-events-none ${
                    isSelected
                      ? 'fill-[#FAF4E8]/90 dark:fill-[#0B0D12]/80'
                      : 'fill-[#57534E] dark:fill-[#9CA3B0]'
                  }`}
                >
                  {node.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Character Relationship Breakdown */}
      <div className="rounded-xl bg-[#F3EDE0] border border-[#1C1917]/10 dark:bg-[#151D2D] dark:border-white/24 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-center gap-2 pb-1 border-b border-[#1C1917]/10 dark:border-white/24">
          <Users className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
          <h4 className="text-base font-bold text-center text-[#1C1917] dark:text-[#F6F1E7]">
            {selectedChar.name}
          </h4>
          <span aria-hidden="true" className="text-[#57534E] dark:text-[#D8DEE8]">·</span>
          <span className="text-sm font-medium text-[#57534E] dark:text-[#D8DEE8]">{selectedChar.role}</span>
        </div>

          {matchingLinks.length === 0 ? (
            <p className="text-base leading-[1.7] text-justify indent-7 text-[#57534E] dark:text-[#D5DBE5]">
              Nu există relații directe în această categorie pentru personajul selectat. Alegeți „Toate relațiile” sau alt personaj.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matchingLinks.map((link, idx) => {
                const otherId = link.from === selectedCharId ? link.to : link.from;
                const otherNode = getNodeById(otherId);
                const st = RELATION_STYLE[link.type];
                return (
                  <button
                    key={`${otherId}-${idx}`}
                    type="button"
                    onClick={() => setSelectedCharId(otherId)}
                    className="text-left rounded-lg bg-[#FBF8F1] hover:bg-white border border-[#1C1917]/10 hover:border-[#1D4ED8]/45 dark:bg-[#1D263B] dark:hover:bg-[#283552] dark:border-white/24 dark:hover:border-[#60A5FA]/45 p-3.5 space-y-1.5 transition-colors min-w-0"
                  >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className={`font-bold ${st.badgeClass}`}>
                      {link.shortLabel}
                    </span>
                    <span className="text-[#57534E] dark:text-[#D8DEE8]">
                      cu {otherNode?.name}
                    </span>
                  </div>
                  <p className="text-base leading-[1.7] text-justify indent-7 text-[#292524] dark:text-[#DDD6C8] break-words">
                    <DictText text={link.description} />
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
