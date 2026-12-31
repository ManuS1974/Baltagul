import baltagObiectArhaicImg from '../assets/images/baltag_obiect_arhaic_1797519408183.jpg';
import type {
  ActionStage,
  AnalysisSectionData,
  AnalysisSubButton,
  AnalysisSubId,
  CharacterProfile,
  ContentBlock,
  CriticOpinion,
} from '../types';

export const INTRODUCERE_BLOCKS: ContentBlock[] = [
  {
    heading: 'Date generale și încadrare',
    paragraphs: [
      'Publicat în noiembrie 1930, în plină perioadă interbelică, romanul „Baltagul” reprezintă una dintre capodoperele prozei lui Mihail Sadoveanu și ale literaturii române. Opera este definită drept un roman realist, tradițional, mitic și inițiatic, în care observația riguroasă a vieții satului de munte se împletește cu o dimensiune arhetipală profundă.',
      'În monumentala sa „Istorie a literaturii române de la origini până în prezent” (1941), George Călinescu definește „Baltagul” drept „o transpunere în proză a baladei Miorița” și o autentică epopee a vieții pastorale, subliniind echilibrul desăvârșit al construcției și forța caracterului eroinei.',
    ],
    quote: {
      text: '„Stăpâne, stăpâne, / Mai cheamă ș-un câne...”',
      source: 'Motto-ul romanului (versuri din balada populară „Miorița”)',
    },
  },
  {
    heading: 'Repere esențiale ale operei',
    paragraphs: [
      'Romanul reconstituie universul arhaic al muntenilor de pe valea Tarcăului, guvernat de legi nescrise, datini străvechi și un simț neclintit al rânduielii cosmice și morale.',
    ],
    bullets: [
      {
        title: 'Autor și an de apariție',
        text: 'Mihail Sadoveanu — roman publicat în anul 1930 (perioada interbelică), într-un moment de deplină maturitate artistică a scriitorului.',
      },
      {
        title: 'Specie literară și caracter polivalent',
        text: 'Roman realist și tradițional cu valențe de roman mitic, monografic al lumii pastorale, roman de familie, roman cu intrigă polițistă/detectivistică și Bildungsroman (prin parcursul inițiatic al lui Gheorghiță).',
      },
      {
        title: 'Coordonate spațio-temporale',
        text: 'Acțiunea se desfășoară în zona montană a Moldovei (Măgura Tarcăului, Bicaz, Călugăreni, Farcașa, Borca, Cruci, Vatra Dornei, Broșteni, Sabasa, muntele Stânișoara, Suha), de la sfârșitul toamnei (în preajma Sfântului Andrei) până în primăvară (după 9 martie, în Postul Mare).',
      },
    ],
  },
];

export const ACTIUNE_SUMMARY_PARAGRAPHS: string[] = [
  'Acțiunea începe în satul de munte Măgura, de pe valea Tarcăului, unde Vitoria Lipan își așteaptă cu neliniște crescândă soțul, pe oierul Nechifor Lipan, plecat de peste două luni la Dorna să cumpere oi. Într-o noapte, un vis prevestitor — în care Nechifor îi apare călare, cu spatele întors, trecând spre asfințit o revărsare de ape — și semnele vremii ori ale gospodăriei (cocoșul cântând cu pliscul spre poartă) îi adâncesc bănuiala că acesta a pierit. Munteanca cere sfat preotului Daniil Milieș (care îi scrie fiului ei, Gheorghiță, aflat la iernat cu oile la Cristești, pe Jijia, alături de baciul Alexa) și vrăjitoarei satului, baba Maranda, apoi începe un post negru de douăsprezece vineri.',
  'După ce Gheorghiță se întoarce acasă de sărbători, iar Boboteaza trece fără nicio veste, Vitoria și fiul ei merg la Mănăstirea Bistrița (unde femeia se roagă la icoana Sfintei Ana și primește îndrumarea starețului Visarion) și la prefectul din Piatra, căruia îi reclamă dispariția. Convinsă că Nechifor a fost ucis, hotărăște să plece ea însăși în căutarea lui. Pregătește totul cu rânduială: îi comandă lui Gheorghiță un baltag nou pe care îl sfințește la preot, o duce pe Minodora la Mănăstirea Văratic (la mătușa Melania, ferind-o și de idila cu Ghiță Topor), lasă gospodăria în grija argatului Mitrea, se împărtășește și vinde marfă (brânză, piei de miel, păpuși afumate) negustorului David pentru a strânge banii de drum.',
  'Pe 10 martie, mama și fiul pornesc călare pe valea Bistriței, însoțiți până la Călugăreni de domnul David. Vitoria reface traseul lui Nechifor întrebând din han în han: la Bicaz (hanul lui Donea), la Călugăreni, la Farcașa (unde îl întâlnesc pe subprefectul Anastase Balmez și poposesc la fierarul moș Pricop, care își amintește de trecerea lui Lipan), apoi la Borca (unde participă la o cumătrie) și la Cruci (unde dau peste o nuntă). Ajunsă la Vatra Dornei, Vitoria află de la un slujbaș neamț, din condica de vânzări, că în luna noiembrie Nechifor a cumpărat 300 de oi de la Gheorghe Adamachi și Vasile Ursachi, apoi le-a vândut 100 de oi altor doi munteni cunoscuți, pornind împreună cu ei la vale, pe râul Neagra.',
  'Urmând traseul turmei prin Broșteni și Borca, cei doi ajung în satul Sabasa (la crâșmarul Toma), unde află că trecuseră trei călăreți, apoi urcă și trec muntele Stânișoara (pe la Crucea Talienilor) și coboară la Suha, la hanul lui Iorgu Vasiliu și al soției sale, Maria. Aici descoperă că, după trecerea ciobanilor cu oile, prin Suha au trecut doar doi stăpâni — gospodarii Calistrat Bogza și Ilie Cuțui, din valea Doi Meri —, care susțin că i-au plătit lui Nechifor partea sa pe munte și că acesta s-ar fi întors spre casă.',
  'Înțelegând că omorul s-a petrecut între Sabasa și Suha, Vitoria urzește împreună cu cucoana Maria o serie de iscodiri și îi cheamă pe cei doi la primărie, apoi se întoarce la Sabasa. Căutând din poartă în poartă împreună cu domnul Toma, îl găsește în curtea unui gospodar pe Lupu, câinele lui Nechifor, pripășit acolo din toamnă. La întoarcerea spre Suha, câinele, lăsat liber, îi conduce într-o râpă adâncă de lângă al doilea pod dinspre Sabasa, unde Gheorghiță și Vitoria găsesc osemintele lui Nechifor și ale calului său, femeia observând că țeasta soțului ei a fost spartă de baltag.',
  'Gheorghiță rămâne peste noapte să privegheze rămășițele în râpă, în timp ce Vitoria anunță autoritățile din Sabasa și îl cheamă pe subprefectul Anastase Balmez. După constatarea oficială și interogarea la Suha a lui Bogza și Cuțui (care își mențin minciuna), Vitoria pregătește o înmormântare creștinească în cimitirul din Sabasa, invitându-i atât pe subprefect și pe cucoana Maria, cât și pe cei doi gospodari din Doi Meri, împreună cu soțiile lor.',
  'La praznicul de pomenire din casa domnului Toma, Vitoria îi cere lui Calistrat Bogza baltagul ca să îl compare cu al lui Gheorghiță, i-l înmânează flăcăului și reconstituie cu o precizie tulburătoare scena crimei: în timp ce Cuțui a grăbit călare pe pisc pentru a sta de pază, Bogza a mers pe jos în urma lui Nechifor, ducându-și calul de căpăstru, l-a lovit pe la spate cu baltagul și l-a prăvălit în prăpastie cu tot cu cal. Când Vitoria rostește cuvintele că „pe baltag e scris sânge”, Bogza își pierde cumpătul, îl lovește cu pumnul pe Cuțui și se năpustește afară asupra lui Gheorghiță. Tânărul se apără și îl lovește scurt în frunte cu muchea baltagului lui Bogza, iar câinele Lupu se repede la beregata ucigașului. Ilie Cuțui se predă jandarmilor și mărturisește fapta, iar Bogza, aflat pe moarte, se spovedește preotului, recunoaște mobilul crimei și îi cere iertare Vitoriei. După împlinirea dreptății, văduva își planifică pașii următori: parastasele (de 3, 9 și 40 de zile), recuperarea turmei de la Ștefănești (Prut), drumul la Jijia la baciul Alexa și întoarcerea la Măgura, menținându-și hotărârea fermă de a nu o mărita pe Minodora cu feciorul dascălului Topor.',
];

export const ACTION_STAGES: ActionStage[] = [
  {
    id: 'magura',
    chapters: 'cap. I–V',
    place: 'Măgura Tarcăului · Mănăstirea Bistrița · Piatra',
    title: 'Neliniștea, semnele și hotărârea',
    summary:
      'Vitoria așteaptă vești de la Nechifor Lipan. Visul cu apa neagră, semnele naturii, sfaturile părintelui Dănilă și ale babei Maranda, postul de 12 vineri, rugăciunea la icoana Sfintei Ana și reclamația la prefect o conduc spre decizia fermă de a porni în căutare.',
    keyDetail: 'Îl cheamă pe Gheorghiță de la Jijia și îi făurește un baltag sfințit.',
  },
  {
    id: 'pregatiri',
    chapters: 'cap. VI–VII',
    place: 'Mănăstirea Văratic · Măgura Tarcăului',
    title: 'Rânduiala plecării',
    summary:
      'O duce pe Minodora cu zestrea la mătușa Melania la Văratic (27 februarie), lasă vitele în grija argatului Mitrea, se împărtășește la 9 martie și vinde marfa negustorului David cu 38.000 de lei.',
    keyDetail: 'Vineri, 10 martie, în zori, mama și fiul pornesc călare pe valea Bistriței.',
  },
  {
    id: 'valea-bistritei',
    chapters: 'cap. VIII–X',
    place: 'Bicaz · Călugăreni · Farcașa · Borca · Cruci · Vatra Dornei',
    title: 'Căutarea din han în han',
    summary:
      'La hanul lui Donea (Bicaz), la fierarul moș Pricop (Farcașa), la o cumătrie (Borca) și o nuntă (Cruci), Vitoria culege indicii. La Vatra Dornei, condica slujbașului neamț confirmă cumpărarea a 300 de oi și plecarea lui Nechifor spre Neagra cu alți doi oieri.',
    keyDetail: 'Urma se luminează: Nechifor a vândut 100 de oi celor doi tovarăși.',
  },
  {
    id: 'sabasa-suha',
    chapters: 'cap. XI–XII',
    place: 'Broșteni · Sabasa · Stânișoara · Suha',
    title: 'Cheia enigmei între două sate',
    summary:
      'La Sabasa (domnul Toma) erau trei călăreți; peste muntele Stânișoara, la hanul lui Iorgu Vasiliu din Suha, ajung doar doi: Calistrat Bogza și Ilie Cuțui. Împreună cu cucoana Maria, Vitoria declanșează o rețea subtilă de zvonuri și iscodiri.',
    keyDetail: 'Crima s-a petrecut între Sabasa și Suha.',
  },
  {
    id: 'rapa-priveghi',
    chapters: 'cap. XIII–XIV',
    place: 'Sabasa · Râpa de sub Crucea Talienilor',
    title: 'Regăsirea lui Lupu, descoperirea și înmormântarea',
    summary:
      'Vitoria îl găsește pe câinele Lupu în curtea unui gospodar din Sabasa. Eliberat, animalul o conduce în râpa de lângă al doilea pod, unde zac osemintele lui Lipan și ale calului său. Gheorghiță priveghează peste noapte, iar Vitoria împlinește datina înmormântării.',
    keyDetail: '„Căpățâna era spartă de baltag.”',
  },
  {
    id: 'praznicul',
    chapters: 'cap. XV',
    place: 'Casa lui domnu Toma, Sabasa',
    title: 'Reconstituirea crimei și înfăptuirea dreptății',
    summary:
      'La praznic, Vitoria reconstituie pas cu pas asasinatul. Provocat de vorbele ei, Bogza atacă, dar este lovit cu muchea propriului baltag de Gheorghiță și sfâșiat de Lupu. Înainte de moarte, mărturisește fapta și cere iertare.',
    keyDetail: 'Echilibrul lumii arhaice este restabilit.',
  },
];

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: 'vitoria',
    name: 'Vitoria Lipan',
    category: 'Personaj principal · Protagonista',
    roleSummary:
      'Munteancă din Măgura Tarcăului, soția lui Nechifor și mama Minodorei și a lui Gheorghiță. După dispariția soțului, devine păstrătoarea legilor nescrise ale muntelui și conducătoarea anchetei: cercetează cu răbdare din han în han, citește semnele și îi demască pe ucigași prin inteligență și stăpânire de sine.',
    keyMoment: 'La praznicul din Sabasa, reconstituie crima pas cu pas și îl provoacă pe Bogza să se dea de gol.',
  },
  {
    id: 'nechifor',
    name: 'Nechifor Lipan',
    category: 'Personaj absent · Axul moral al familiei',
    roleSummary:
      'Oier vrednic, mândru și priceput, respectat în satele de munte. Deși nu apare direct în prezentul acțiunii, întreaga căutare a Vitoriei și maturizarea lui Gheorghiță se construiesc în jurul amintirii, al dreptății și al înmormântării lui creștinești.',
    keyMoment: 'Plecarea la Vatra Dornei pentru 300 de oi și uciderea lui pe drumul dintre Sabasa și Suha.',
  },
  {
    id: 'gheorghita',
    name: 'Gheorghiță Lipan',
    category: 'Personaj principal · Tânărul aflat în formare',
    roleSummary:
      'Fiul Vitoriei și al lui Nechifor, chemat de la iernatul oilor de la Jijia ca să își însoțească mama. Trece de la flăcăul șovăitor și ascultător la bărbatul curajos care veghează osemintele tatălui și îndeplinește pedeapsa dreaptă cu baltagul.',
    keyMoment: 'Priveghiul de noapte în râpa de sub Crucea Talienilor și lovitura decisivă dată lui Bogza.',
  },
  {
    id: 'minodora',
    name: 'Minodora Lipan',
    category: 'Personaj secundar · Reprezentanta generației noi',
    roleSummary:
      'Fiica familiei Lipan, atrasă de noutățile de la oraș și de feciorul dascălului Topor. Prin conflictul cu mama ei, evidențiază contrastul dintre tradiția strictă a muntelui și dorința de schimbare a tinerilor.',
    keyMoment: 'Este dusă cu zestrea la Mănăstirea Văratic înainte ca Vitoria să pornească la drum.',
  },
  {
    id: 'bogza-cutui',
    name: 'Calistrat Bogza și Ilie Cuțui',
    category: 'Personaje secundare · Antagoniștii',
    roleSummary:
      'Gospodari din valea Doi Meri (Suha), tovarăși de drum cu Nechifor de la Vatra Dornei. Mânați de lăcomie pentru turma de oi, îl trădează și îl ucid pe Nechifor la asfințit, apoi încearcă să își ascundă fapta prin minciuni și aroganță.',
    keyMoment: 'La praznic, Bogza își pierde cumpătul și își mărturisește crima înainte de a muri.',
  },
  {
    id: 'lupu',
    name: 'Câinele Lupu',
    category: 'Ajutorul credincios · Simbol al loialității',
    roleSummary:
      'Câinele ciobănesc al lui Nechifor, rămas credincios stăpânului și după moarte. Pripășit la un gospodar din Sabasa, o recunoaște pe Vitoria și devine călăuza fără de care osemintele nu ar fi fost găsite.',
    keyMoment: 'O duce pe Vitoria în râpă la oseminte și se repede la beregata lui Calistrat Bogza.',
  },
  {
    id: 'danila-maranda',
    name: 'Părintele Dănilă Milieș și Baba Maranda',
    category: 'Personaje episodice · Reperele satului Măgura',
    roleSummary:
      'Întruchipează cele două fețe ale lumii din Măgura: credința și rânduiala bisericească (părintele care scrie răvașul și sfințește baltagul) față în față cu superstiția și descântecele (vrăjitoarea satului).',
    keyMoment: 'Părintele o sfătuiește să meargă la autorități, iar Vitoria respinge poveștile babei Maranda.',
  },
  {
    id: 'balmez',
    name: 'Subprefectul Anastase Balmez',
    category: 'Personaj secundar · Autoritatea statului',
    roleSummary:
      'Funcționarul oficial trimis să cerceteze cazul. Deși sigur pe procedurile sale, este depășit de intuiția și tactica Vitoriei, care îl folosește abil pentru a-i aduce pe suspecți la praznic.',
    keyMoment: 'Ascultă provocarea Vitoriei legată de „martor” și participă la demascarea finală de la Sabasa.',
  },
  {
    id: 'aliatii-drumului',
    name: 'Negustorul David, Moș Pricop, Domnul Toma și Cucoana Maria',
    category: 'Personaje secundare și episodice · Martorii și aliații',
    roleSummary:
      'Oamenii de omenie întâlniți pe traseu: negustorul David îi cumpără marfa și o însoțește până la Călugăreni, fierarul moș Pricop și crâșmarul Toma confirmă trecerea lui Nechifor, iar cucoana Maria din Suha o ajută pe Vitoria să culeagă informații despre soțiile suspecților.',
    keyMoment: 'Mărturiile lor refac pas cu pas traseul lui Nechifor și pun capăt minciunilor lui Bogza și Cuțui.',
  },
];

export const ANALYSIS_SUB_BUTTONS: AnalysisSubButton[] = [
  { id: 'realism-teorie', label: 'Realismul – date teoretice', shortDesc: 'Trăsături fundamentale' },
  { id: 'incadrare-curent', label: 'Încadrarea în curent literar', shortDesc: '2 motive exemplificate' },
  { id: 'structura', label: 'Structura', shortDesc: '15 cap. · 3 părți' },
  { id: 'tema', label: 'Tema', shortDesc: '2 secvențe ilustrative' },
  { id: 'instanta-narativa', label: 'Instanța narativă', shortDesc: 'Narator · Perspectivă · Tehnici' },
  { id: 'titlul', label: 'Titlul', shortDesc: 'Sens denotativ și conotativ' },
  { id: 'vitoria-lipan', label: 'Vitoria Lipan', shortDesc: 'Statute + 2 momente' },
  { id: 'gheorghita', label: 'Gheorghiță', shortDesc: 'Cele 3 statute' },
  { id: 'conflictul', label: 'Conflictul', shortDesc: 'Interior și exterior' },
  { id: 'modalitati-caracterizare', label: 'Modalități de caracterizare', shortDesc: 'Directă și indirectă' },
  { id: 'limbaj', label: 'Limbajul', shortDesc: 'Oralitate · Lexic · Stil' },
  { id: 'relatia-personaje', label: 'Relația dintre personaje', shortDesc: 'Evoluția legăturii' },
];

export const ANALYSIS_SECTIONS: Record<AnalysisSubId, AnalysisSectionData> = {
  'realism-teorie': {
    id: 'realism-teorie',
    title: 'Realismul – date teoretice',
    subtitle: 'Principii estetice ale curentului literar realist',
    blocks: [
      {
        heading: 'Definirea și fundamentele realismului',
        paragraphs: [
          'Realismul este curentul literar apărut în secolul al XIX-lea, în opoziție cu idealizarea romantică, având ca principiu fundamental oglindirea veridică a realității sociale, economice și psihologice.',
          'Într-o operă realistă, lumea ficțională este construită pe tiparul realității epocii și a locului, oferind cititorului iluzia vieții adevărate prin observație atentă, motivare cauzală a destinelor și absența intervențiilor fantastice neverosimile.',
        ],
        bullets: [
          {
            title: 'Verosimilitatea și veridicitatea',
            text: 'Acțiunea și personajele sunt plauzibile, ancorate într-un cadru spațio-temporal exact (toponime reale, repere calendaristice precise) și într-un mediu social recognoscibil.',
          },
          {
            title: 'Tipologiile umane în situații tipice',
            text: 'Scriitorul creează personaje reprezentative pentru categorii sociale sau morale (țăranul, oierul, negustorul, preotul, funcționarul statului), a căror conduită este determinată de mediul și statutul lor.',
          },
          {
            title: 'Motivarea socială și economică',
            text: 'Banii, averea, moștenirea sau statutul social devin motoare concrete ale conflictelor și ale comportamentului uman.',
          },
          {
            title: 'Caracterul monografic și detaliul semnificativ',
            text: 'Descrierea minuțioasă a obiceiurilor, a ocupațiilor, a portului și a instituțiilor transformă opera într-o frescă a unei comunități sau epoci.',
          },
        ],
      },
    ],
  },

  'incadrare-curent': {
    id: 'incadrare-curent',
    title: 'Încadrarea în curent literar',
    subtitle: 'Două argumente teoretice ale realismului sunt argumentate și exemplificate pe romanul „Baltagul”.',
    blocks: [
      {
        heading: 'Romanul „Baltagul” are o fundație artistică puternic ancorată în realism.',
        paragraphs: [
          '„Baltagul” de Mihail Sadoveanu este adesea definit drept un roman tradițional, mitic și inițiatic, însă fundația sa este puternic ancorată în realism. Elementele realiste conferă textului impresia de viață adevărată și transformă cartea într-o veritabilă monografie a satului românesc de munte.',
          'Încadrarea operei în curentul realist este demonstrată elocvent prin două argumente fundamentale:',
        ],
      },
      {
        heading: '1. Verosimilul acțiunii și al personajelor',
        paragraphs: [
          'Verosimilul reprezintă o trăsătură esențială a realismului și se sprijină predilect pe precizia spațio-temporală a evenimentelor. Acțiunea este plasată într-o geografie exactă, trasabilă pe hartă (Măgura Tarcăului, Bistrița, Bicaz, Călugăreni, Farcașa, Borca, Cruci, Vatra Dornei, Sabasa, Stânișoara, Suha), iar timpul este indicat atât religios (Sânmedru, Bobotează, Cei 40 de mucenici, Postul Mare), cât și calendaristic (27 februarie, 9 și 10 martie).',
          'În aceeași sferă a veridicității se înscriu caracterul monografic al romanului (ocupațiile — păstoritul, comerțul — și marile evenimente ale vieții: botezul de la Borca, nunta de la Cruci, datinile înmormântării de la Sabasa), motivarea pur economică a crimei (lăcomia pentru turma de oi și bani, tranzacția fiind consemnată oficial în condica de la Vatra Dornei) și intriga detectivistică bazată pe deducție logică și probe materiale.',
        ],
        quote: {
          text: '„Satul risipit pe râpi sub pădurea de brad, căsuțele șindrilite între garduri de răzlogi, pârâul Tarcăului care fulgera devale între stânci erau căzute într-o negură de noapte.” · „Joi, în 9 martie, părintele Daniil a făcut frumoasa slujbă la biserică pentru cei patruzeci de sfinți mucenici din Sevasta.”',
        },
        bullets: [
          {
            title: 'Caracterul monografic al operei ilustrează viața autentică a satului prin datinile fundamentale.',
            text: 'Vitoria respectă cu sfințenie legile nescrise ale comunității chiar și în călătoria ei îndurerată, oferind daruri la cumătria de la Borca și închinând la nunta de la Cruci, apoi rânduind minuțios sulurile de pânză pentru poduri, vinul și găina neagră la înmormântarea lui Nechifor.',
          },
          {
            title: 'Motivarea economică a crimei și deducția logică conferă acțiunii rigoare realistă.',
            text: 'Nechifor nu este victima unor forțe fantastice, ci a lăcomiei umane: „Am făcut fapta asta, ca să-i luăm oile”. Vitoria anchetează realist: compară numărul celor trei călăreți de la Sabasa cu cel al celor doi ajunși la Suha, coroborează mărturiile și reconstituie exact lovitura de baltag.',
          },
        ],
      },
      {
        heading: '2. Prezența tipologiilor umane și a reprezentanților instituțiilor statului',
        paragraphs: [
          'Conform esteticii realiste, romanul construiește personaje tipice care acționează în situații tipice. Sadoveanu aduce în prim-plan o paletă amplă de categorii sociale ale lumii românești: oierul vrednic și aprig (Nechifor Lipan), munteanca tenace și păstrătoare a datinii (Vitoria), crâșmarul (Donea, Toma, Iorgu Vasiliu), preotul satului (părintele Daniil Milieș), negustorul evreu (domnul David), alături de reprezentanții administrației moderne.',
          'Funcționarul de stat, subprefectul Anastase Balmez, ilustrează autoritatea birocratică și oficială, rece și sigură de procedurile ei, dar depășită în fapt de inteligența practică, răbdarea și viclenia superioară a femeii de la munte.',
        ],
        quote: {
          text: '„— Lasă martorul, femeie. Datoria mea e să strâng în chingi pe cei doi. Oricât de vicleni ar fi, cu mine nu se pot pune. Am descoperit eu cazuri mai grele. Vitoria își strânse umerii și buzele: — Dumneavoastră, domnule subprefect, veți face cum veți crede că-i mai bine...”',
        },
      },
    ],
  },

  structura: {
    id: 'structura',
    title: 'Structura',
    subtitle: '',
    blocks: [
      {
        heading: 'Arhitectura compozițională',
        paragraphs: [
          'Romanul „Baltagul” este alcătuit din 15 cap. numerotate, fără titluri individuale. Narațiunea urmează un fir predominant cronologic, de la toamna târzie până în primăvara anului următor, dar este completată de numeroase retrospecții (amintirile Vitoriei despre tinerețea alături de Nechifor, despre copiii pierduți și despre întâmplările din trecut).',
          'Din punct de vedere compozițional, acțiunea se organizează simetric în trei mari secvențe narative:',
        ],
        bullets: [
          {
            title: 'Partea I — cap. 1–7: Așteptarea și pregătirea',
            text: 'Se desfășoară în Măgura Tarcăului (cu drumul pregătitor la Mănăstirea Bistrița, Piatra și Văratic). Vitoria trăiește zbuciumul întârzierii lui Nechifor, descifrează semnele și visele, cere sfat părintelui Daniil, babei Maranda și starețului Visarion, ține post negru douăsprezece vineri, își pune la adăpost fiica și gospodăria, își vinde marfa și sfințește baltagul lui Gheorghiță.',
          },
          {
            title: 'Partea a II-a — cap. 8–12: Căutarea propriu-zisă',
            text: 'Urmărește călătoria inițiatică și detectivistică a Vitoriei și a lui Gheorghiță, refăcând pas cu pas drumul lui Nechifor Lipan din han în han: Bicaz, Călugăreni, Farcașa, Borca, Cruci, Vatra Dornei, Broșteni, Sabasa, Stânișoara și Suha. Aici se află vânzarea celor 300 de oi din condica de la Dorna, se identifică cei doi suspecți (Bogza și Cuțui) și este regăsit câinele Lupu.',
          },
          {
            title: 'Partea a III-a — cap. 13–15: Descoperirea crimei și înfăptuirea dreptății',
            text: 'Cuprinde coborârea în râpa de sub Crucea Talienilor și descoperirea osemintelor, priveghiul solitar al lui Gheorghiță, constatarea autorităților, înmormântarea creștinească din Sabasa și praznicul de pomenire, unde Vitoria demască crima, iar Gheorghiță și Lupu împlinesc pedeapsa, restabilind rânduiala lumii.',
          },
        ],
      },
    ],
  },

  tema: {
    id: 'tema',
    title: 'Tema',
    subtitle: '',
    blocks: [
      {
        heading: 'Înfăptuirea dreptății și restabilirea echilibrului cosmic și moral',
        paragraphs: [
          'Romanul „Baltagul” este povestea restabilirii unui echilibru cosmic și moral profund. Tema operei constă în înfăptuirea dreptății la sfârșitul unei călătorii dificile.',
          'În viziunea arhaică a Vitoriei Lipan, uciderea soțului ei a rupt o rânduială a lumii, iar sufletul mortului nu își poate găsi odihna până când adevărul nu iese la lumină, osemintele nu primesc înhumare creștinească, iar vinovații nu sunt pedepsiți. Pentru munteancă, justiția oficială a statului este insuficientă și secundară; adevărata dreptate este dictată de legile nescrise ale muntelui, în care natura, divinitatea și datina se unesc.',
        ],
      },
      {
        heading: 'O primă secvență ilustrativă pentru tema dreptății o constituie momentul în care Vitoria întinde capcana și preia controlul asupra anchetei.',
        paragraphs: [
          'Aflată la primăria din Suha după descoperirea osemintelor (cap. 14), Vitoria discută cu subprefectul Anastase Balmez. Deși autoritatea statului este prezentă, Vitoria conduce subtil întreaga anchetă: îi invită pe ucigașii bănuiți, Calistrat Bogza și Ilie Cuțui, împreună cu soțiile lor și cu subprefectul, la înmormântarea și la praznicul din Sabasa.',
          'Secvența demonstrează că dreptatea nu înseamnă pentru Vitoria doar arestarea formală de către jandarmi, ci o confruntare ritualică și comunitară în fața mortului. Ea folosește prezența subprefectului ca simplu decor pentru a-i intimida pe făptași, arătând că legea scrisă devine secundară în fața rânduielilor ancestrale.',
        ],
        quote: {
          text: '„Acuma, după ce a fost aflat, să veniți să fiți față când l-om pune în lăcașul de veci. [...] Vă poftesc și pe dumneavoastră, dacă nu vi-i cu supărare. Parcă așa nu vor fi subt ochii dumneavoastră?”',
          source: 'cap. 13–14',
        },
      },
      {
        heading: 'A doua secvență ilustrativă pentru împlinirea dreptății o reprezintă reconstituirea crimei la praznic și aplicarea pedepsei finale.',
        paragraphs: [
          'La praznicul de după înmormântare (cap. 15), Vitoria îl supune pe Calistrat Bogza unei presiuni psihologice implacabile, reconstituind cu o precizie uluitoare desfășurarea asasinatului din asfințit. Pretinzând că este chiar vocea mortului („Mi-a spus Lipan cât am stat cu dânsul, atâtea nopți, în râpă”), ea îi dărâmă aroganța și îl aduce la disperare.',
          'Când Vitoria îndreaptă atenția fiului asupra armei („mi se pare că pe baltag e scris sânge”), provocarea declanșează confruntarea fizică: Bogza atacă, Gheorghiță îl lovește în frunte cu muchea baltagului ucigașului, iar câinele Lupu i se repede la beregată. Dreptatea absolută se împlinește simetric după legea talionului, iar înainte de a muri, Bogza își mărturisește fapta și cere iertare.',
        ],
        quote: {
          text: '„Părinte... eu am pălit într-adevăr pe Nechifor Lipan... Mă duc și eu după Nechifor Lipan și trebuie să mă ierți.” · „— Dumnezeu să te ierte, îi zise Vitoria.”',
          source: 'cap. 15',
        },
      },
    ],
  },

  'instanta-narativa': {
    id: 'instanta-narativa',
    title: 'Instanța narativă',
    subtitle: 'Tipul de narator, perspectiva narativă și tehnicile narative',
    blocks: [
      {
        heading: 'Narator și perspectivă narativă',
        paragraphs: [
          'Romanul se remarcă printr-o construcție narativă complexă, care îmbină tradiția orală cu rigoarea unui roman modern.',
          'Naratorul este extradiegetic (neimplicat în acțiune ca personaj), omniscient și omniprezent, relatând evenimentele la persoana a III-a („aveau”, „se chema”, „ea”, „îl”, „sa”).',
          'Perspectiva narativă este predominant obiectivă, relatând faptele cu echilibru și sobrietate. Totuși, la o lectură atentă se deslușește o subtilă empatie față de drama Vitoriei și o admirație discretă pentru tăria ei: faptele sunt adesea filtrate prin conștiința și trăirile protagonistei, cititorul descoperind adevărul treptat, odată cu ea.',
        ],
        quote: {
          text: '„Cu grabă, dar fără lacrimi, femeia făcu cea dintâi rânduială... Flăcăul plângea ca un copil mic, cu ochii mititei și buzele răsfrânte.”',
          source: 'cap. 13',
        },
      },
      {
        heading: 'Tehnicile narative',
        paragraphs: [
          'Sadoveanu apelează la procedee narative variate care conferă profunzime mitică și suspans modern operei:',
        ],
        bullets: [
          {
            title: 'Inserția legendei (prologul mitic)',
            text: 'Romanul se deschide cu legenda populară despre facerea lumii și darurile împărțite de Dumnezeu neamurilor — povestită de Nechifor la petreceri — fixând destinul aspru, dar cu „inimă ușoară”, al muntenilor.',
          },
          {
            title: 'Tehnica anticipării',
            text: 'Deznodământul tragic este pregătit prin vise premonitorii (Nechifor trecând o „apă neagră” spre asfințit), semne ale gospodăriei (cocoșul cântând spre poartă) și schimbările vântului.',
          },
          {
            title: 'Retrospecția (analepsa)',
            text: 'Amintirile Vitoriei reconstituie trecutul familiei: dragostea din tinerețe, schimbarea numelui lui Gheorghiță în Nechifor, copiii pierduți și curajul soțului în fața hoților.',
          },
          {
            title: 'Monologul interior și dedublarea gândirii',
            text: 'Vitoria ascunde intențiile față de străini, dialogând în taină cu soțul absent sau răspunzându-și doar în gând: „A lui Lipan, a mortului, dar răspunse numai pentru sine”.',
          },
          {
            title: 'Tehnica anchetei detectivistice',
            text: 'A doua parte a romanului urmează rigorile investigației: culegerea probelor din han în han, verificarea registrelor comerciale, întrebările-capcană și reconstituirea publică a crimei la praznic.',
          },
        ],
      },
    ],
  },

  titlul: {
    id: 'titlul',
    title: 'Titlul',
    subtitle: '',
    blocks: [
      {
        heading: 'Structură și dublă semnificație',
        paragraphs: [
          'Titlul „Baltagul” este de tip sintetic, alcătuit dintr-un substantiv comun articulat hotărât, și concentrează axul simbolic al întregii opere, putând fi interpretat pe două niveluri de semnificație:',
        ],
        media: {
          src: baltagObiectArhaicImg,
          alt: 'Baltag tradițional românesc din fier forjat cu tăiș curbat, cioc ascuțit și coadă lungă din lemn crestat',
          caption:
            'Baltagul — obiect arhaic specific muntenilor și păstorilor din Carpați: fier forjat cu tăiș curbat și muchie/cioc ascuțit, montat pe coadă lungă de lemn.',
        },
        bullets: [
          {
            title: 'Sensul denotativ (propriu)',
            text: 'Desemnează unealta tradițională din zonele montane, cu coadă lungă și două tăișuri (topor mic cu vârf ascuțit), folosită pentru apărarea de fiarele sălbatice sau la drum. În roman există două baltage: cel vechi al ucigașului Calistrat Bogza și cel nou, făurit și sfințit, purtat la brâu de Gheorghiță.',
          },
          {
            title: 'Sensul conotativ (figurat și simbolic)',
            text: 'Baltagul devine un simbol ambivalent al vieții și al morții, al crimei și al justiției. Arma cu care Bogza îl lovește mișelește pe Nechifor („Căpățâna era spartă de baltag”) tulbură rânduiala lumii arhaice; în final, exact același baltag al ucigașului devine instrumentul legii talionului prin care Gheorghiță restabilește echilibrul moral.',
          },
          {
            title: 'Simbol al inițierii lui Gheorghiță',
            text: 'Baltagul nou, făurit de fierar și blagoslovit de părintele Daniil, nu este pătat de sânge, ci simbolizează autoritatea, protecția și responsabilitatea bărbăției. Momentul în care tânărul lovește cu muchea baltagului ucigașului marchează moartea simbolică a copilului și nașterea noului cap al familiei Lipan.',
          },
        ],
        quote: {
          text: '„Mâni dau făurului o bucată de fier să bată din el baltag și sfinția ta vei face un bine, să-l blagoslovești.”',
          source: 'cap. 6',
        },
      },
    ],
  },

  'vitoria-lipan': {
    id: 'vitoria-lipan',
    title: 'Vitoria Lipan',
    subtitle: 'Statutele personajului + trăsătura morală dominantă exemplificată prin 2 momente comentate',
    blocks: [
      {
        heading: 'Statutele protagonistei',
        paragraphs: [
          'Personaj principal și protagonistă absolută a romanului, Vitoria Lipan întruchipează femeia de la munte, păstrătoare a datinilor și a ordinii morale străvechi.',
        ],
        bullets: [
          {
            title: 'Statutul social',
            text: 'Este o munteancă din satul Măgura Tarcăului, soția unui oier înstărit (Nechifor Lipan) și mamă a doi copii care i-au mai trăit (Minodora și Gheorghiță). După dispariția soțului, devine practic capul familiei, preluând toate responsabilitățile gospodăriei și administrând cu pricepere banii, oile și bunurile rămase.',
          },
          {
            title: 'Statutul psihologic',
            text: 'Este o fire extrem de puternică și profund intuitivă, care parcurge un drum al transformării interioare de la așteptarea neliniștită la certitudinea tragică a morții. Se ghidează după semnele naturii și visele premonitorii, dar în fața lumii dovedește o stăpânire de sine absolută și o capacitate remarcabilă de disimulare.',
          },
          {
            title: 'Statutul moral',
            text: 'Personaj pozitiv și model etic de tenacitate, curaj, luciditate și devotament. Acțiunile ei sunt dictate de un simț suprem al datoriei creștine (aflarea adevărului și înmormântarea creștinească a soțului), împletit uman cu dorința de a-i pedepsi pe ucigași, transferând execuția fizică asupra lui Gheorghiță („Mănâncă zdravăn și te întărește, nu atât pentru tine, cât pentru baltag”).',
          },
        ],
      },
      {
        heading: 'Trăsătura morală dominantă: Inteligența nativă ascuțită, dublată de diplomație și viclenie tactică',
        paragraphs: [
          'Individualizantă pentru Vitoria Lipan este inteligența ei practică, pătrunzătoare, completată de arta disimulării și de o strategie psihologică impecabilă. Două momente comentate din roman pun în lumină această trăsătură:',
        ],
        bullets: [
          {
            title: 'Momentul 1 — Discuția de la hanul din Suha cu domnul Iorgu Vasiliu (cap. 10–11)',
            text: 'Când negustorul din Suha confirmă din registre că oile au ajuns acolo, Vitoria nu se trădează și nu își arată tulburarea, ci conduce abil conversația spre numărul exact al stăpânilor. Aflând că prin Suha au trecut doar doi oieri (Calistrat Bogza și Ilie Cuțui), și nu trei câți trecuseră prin Sabasa, ea deduce logic că Nechifor a fost ucis între cele două localități. Își maschează șocul și cere doar numele celor doi, pregătind în taină ancheta personală împreună cu cucoana Maria.',
          },
          {
            title: 'Momentul 2 — Praznicul de pomenire de la Sabasa și reconstituirea crimei (cap. 15)',
            text: 'După ce îl manipulase deja pe subprefectul Anastase Balmez (prefăcându-se o femeie simplă, „cu minte slabă”, dar inventând existența unui „martor” care ar fi văzut numărătoarea banilor), Vitoria își etalează geniul psihologic la praznicul din casa domnului Toma. Ea reconstituie crima pas cu pas — plecarea pe pisc a lui Cuțui, mersul pe jos al lui Bogza, lovitura pe la spate în asfințit, prăvălirea în râpă și lupta câinelui Lupu — aducându-l pe Bogza la capătul nervilor. Când rostește că „pe baltag e scris sânge”, ucigașul cedează, atacă și își mărturisește fapta.',
          },
        ],
        quote: {
          text: '„Gheorghiță, vorbi cu mirare femeia, mi se pare că pe baltag e scris sânge și acesta-i omul care a lovit pe tatu-tău.”',
          source: 'cap. 15',
        },
      },
    ],
  },

  gheorghita: {
    id: 'gheorghita',
    title: 'Gheorghiță',
    subtitle: 'Caracterizarea personajului prin cele trei statute',
    blocks: [
      {
        heading: 'Cele trei statute ale personajului Gheorghiță Lipan',
        paragraphs: [
          'Fiul Vitoriei și al lui Nechifor Lipan parcurge în roman un drum accelerat al maturizării, transformându-se din flăcăul șovăitor de la început în sprijinul de nădejde al familiei.',
        ],
        bullets: [
          {
            title: '1. Statutul social',
            text: 'Gheorghiță este fiul lui Nechifor și al Vitoriei Lipan, aparținând unei familii înstărite de oieri din Măgura Tarcăului. La începutul romanului este un tânăr oier (flăcău) aflat cu oile la iernat în bălțile Jijiei, la Cristești, alături de baciul Alexa. Deși neexperimentat, odată cu dispariția tatălui devine formal capul familiei — așa cum îi transmite mama sa în scrisoare („fiind acuma tu singur bărbat la gospodărie”) — asumându-și alături de Vitoria misiunea justițiară.',
          },
          {
            title: '2. Statutul psihologic',
            text: 'Personajul străbate un veritabil drum al inițierii, având rolul central într-un Bildungsroman. Inițial este ancorat în preocupările vârstei (somnul, mâncarea, șezătorile, gândul la fete) și depășit de complexitatea planurilor mamei („Gheorghiță nu înțelegea tocmai bine”), manifestând un caracter fragil și ezitant. Pe parcursul călătoriei trece prin confuzie, oboseală și spaimă — culminând cu noaptea priveghiului solitar din râpa de sub Crucea Talienilor („nu înțelegea din toate decât o frică strecurată din pământ în el”) — dar contactul cu asprimea lumii și cu moartea îi călește firea, dându-i tăria interioară să acționeze decisiv în final.',
          },
          {
            title: '3. Statutul moral',
            text: 'Este un tânăr pur, lipsit de viclenia lumii și incapabil de disimulare, trăsătura sa morală dominantă fiind ascultarea și devotamentul filial. Se caracterizează prin candoare („o privea cu aceeași mirare”), sensibilitate (la vederea osemintelor plânge „ca un copil mic, cu ochii mititei și buzele răsfrânte”) și un curaj dobândit treptat — prefigurat încă de la bătălia cu troianul de zăpadă și împlinit deplin la praznicul din Sabasa. El nu lovește din ură sau instinct criminal, ci devine brațul curat al dreptății morale și divine, simțind crescând în el „o putere mai mare și mai dreaptă decât a ucigașului”.',
          },
        ],
      },
    ],
  },

  conflictul: {
    id: 'conflictul',
    title: 'Conflictul',
    subtitle: '',
    blocks: [
      {
        heading: 'Conflictul interior',
        paragraphs: [
          'Conflictul interior se desfășoară în sufletul Vitoriei Lipan, sfâșiată între speranța (sau autoamăgirea) că soțul ei întârzie din pricini lumești — o petrecere prelungită sau o femeie cu ochi verzi — și certitudinea sumbră, alimentată de visul prevestitor și de tăcerea prelungită, că Nechifor a fost ucis. Bănuiala devine un „vierme neadormit” care o rupe treptat de veselia și sărbătorile satului până la aflarea adevărului.',
        ],
        quote: {
          text: '„În închipuirea ei, bănuiala care intrase într-însa era un vierme neadormit. Se desfăcuse încet-încet de lume și intrase oarecum în sine. [...] Ea însă se socotea moartă, ca și omul ei care nu era lângă dânsa.”',
          source: 'cap. 5',
        },
      },
      {
        heading: 'Conflictele exterioare',
        paragraphs: [
          'Pe plan exterior, romanul pune în scenă tensiuni sociale, morale și de generație care susțin intriga:',
        ],
        bullets: [
          {
            title: 'Conflictul între generații și mentalități (Vitoria vs. Minodora)',
            text: 'Vitoria apără cu strășnicie rânduiala tradițională a portului și a obiceiurilor, opunându-se dorinței Minodorei de a adopta moda orășenească (coc, bluză, valț nemțesc) și respingând idila ei cu Ghiță Topor, feciorul dascălului.',
            quote:
              '„Nici eu, nici bunică-ta, nici bunică-mea n-am știut de acestea — și-n legea noastră trebuie să trăiești și tu.” (cap. 1)',
          },
          {
            title: 'Conflictul principal: Vitoria și Gheorghiță vs. Calistrat Bogza și Ilie Cuțui',
            text: 'Este conflictul justițiar central al romanului, declanșat de uciderea lui Nechifor Lipan din lăcomie. Tensiunea acumulează indicii pe tot parcursul investigației și explodează în punctul culminant de la praznicul din Sabasa, unde inteligența Vitoriei și brațul lui Gheorghiță obțin mărturisirea și pedepsirea ucigașilor.',
          },
        ],
      },
    ],
  },

  'modalitati-caracterizare': {
    id: 'modalitati-caracterizare',
    title: 'Modalități de caracterizare',
    subtitle: 'Procedee directe și indirecte de conturare a personajelor',
    blocks: [
      {
        heading: 'Caracterizarea directă',
        paragraphs: [
          'Naratorul omniscient și alte personaje conturează trăsăturile fizice și morale în mod explicit, cu sobrietate și economie de mijloace:',
        ],
        bullets: [
          {
            title: 'Direct de către narator',
            text: 'Portretul Vitoriei fixează de la început frumusețea matură și privirea pătrunzătoare: „Ochii ei căprii, în care parcă se răsfrângea lumina castanie a părului, erau duși departe” (cap. 1); „...nu mai era tânără, dar avea o frumuseță neobișnuită în privire” (cap. 6). Despre Gheorghiță aflăm că era „un flăcău sprâncenat ș-avea ochii ei”, cu „un zâmbet frumos ca de fată” (cap. 5).',
          },
          {
            title: 'Direct de către alte personaje',
            text: 'Subprefectul Anastase Balmez îi intuiește abilitatea tactică: „...o judeca destul de vicleană și ascunsă” (cap. 13); slujbașul neamț de la Dorna se minunează de „asemenea muiere ciudată” (cap. 9); Gheorghiță o percepe uneori ca pe o „fărmecătoare” care „cunoaște gândul omului” (cap. 5).',
          },
        ],
      },
      {
        heading: 'Caracterizarea indirectă',
        paragraphs: [
          'Trăsăturile profunde ale personajelor reies mai ales indirect, din fapte, vorbe, gesturi, relația cu ceilalți și mediul în care trăiesc:',
        ],
        bullets: [
          {
            title: 'Prin fapte și atitudini',
            text: 'Hotărârea Vitoriei de a porni în plină iarnă peste munți, rânduiala vânzării mărfii către domnul David, găsirea lui Lupu și organizarea înmormântării îi dovedesc tenacitatea și autocontrolul. Pentru Gheorghiță, lupta cu troianul de zăpadă, priveghiul din râpă și lovitura finală de baltag relevă evoluția spre bărbăție.',
          },
          {
            title: 'Prin limbaj și viclenie disimulată',
            text: 'Vitoria își adaptează registrul verbal în funcție de interlocutor: vorbește umil și blând în fața autorităților sau a soțiilor de suspecți pentru a le „trage de limbă” („Am și eu vorbe potrivite [...] să le ațâț și să le otrăvesc, ca să le fac să lepede din ele tot”), dar devine tăioasă și neînduplecată în fața vinovatului la praznic.',
          },
          {
            title: 'Prin nume și simboluri asociate',
            text: 'Numele „Vitoria” trimite spre victorie/biruință, iar „Gheorghiță” — numele real de botez al lui Nechifor — marchează continuitatea dintre tată și fiu. Porecla lui Bogza („Iepure”, de la buza despicată) sugerează o trăsătură fizică memorabilă ce ajută la identificare.',
          },
        ],
      },
    ],
  },

  limbaj: {
    id: 'limbaj',
    title: 'Limbajul',
    subtitle: '',
    blocks: [
      {
        heading: 'Trăsăturile stilului sadovenian în „Baltagul”',
        paragraphs: [
          'Limbajul lui Mihail Sadoveanu îmbină sobrietatea clasică cu o muzicalitate solemnă a frazei, recreând autentic atmosfera arhaică a satului moldovenesc de munte. Stilul se distinge prin oralitate elevată, ton ceremonios și un lexic expresiv, ancorat în vorbirea populară.',
        ],
        bullets: [
          {
            title: 'Prologul cu accente de mit și legendă',
            text: 'Tonul solemn, de cronică veche, se fixează încă din primele rânduri ale legendei cosmogonice despre rânduiala neamurilor: „Domnul Dumnezeu, după ce a alcătuit lumea, a pus rânduială și semn fiecărui neam...”.',
          },
          {
            title: 'Regionalisme, arhaisme și expresii populare',
            text: 'Lexicul localizează precis acțiunea și conferă savoare etnografică: „catrință”, „zloată”, „tărhat” (bagaj), „poclăzi”, „baltag”, „crâșmă”, „opinci”, „tohoarcă”, „boftori”, „chimir”, alături de expresii plastice precum „a trage de limbă” sau „a pune la cale”.',
          },
          {
            title: 'Proverbe și înțelepciune gnomică',
            text: 'Personajele se exprimă concis, sentențios, prin zicători cu valoare de adevăr general: „Nimene nu poate sări peste umbra lui”, „Cel ce spune multe știe putine”, „Cine nu cearcă, nu izbândește”.',
          },
          {
            title: 'Mărcile oralității',
            text: 'Textul păstrează vibrația vorbirii vii prin dialoguri alerte, interogații și exclamații retorice, dativ etic și formule de adresare tradiționale: „— Care-i acolo? — Noi suntem, părinte Dănilă. — Aha! dumneata ești, Vitorie.”',
          },
        ],
      },
    ],
  },

  'relatia-personaje': {
    id: 'relatia-personaje',
    title: 'Relația dintre personaje',
    subtitle: '',
    blocks: [
      {
        heading: 'O legătură care se schimbă pe drumul maturizării',
        paragraphs: [
          'Relația dintre Vitoria și Gheorghiță se clădește într-o călătorie aspră de câteva săptămâni, între iarnă și primăvară, sub presiunea dispariției tatălui și a legilor nescrise ale muntelui. Fără gesturi de alint sau vorbe de dragoste rostite deschis, legătura lor se bazează pe datorie, rânduială și încredere câștigată prin fapte, trecând treptat de la ascultarea oarbă la sprijinul reciproc.',
        ],
        bullets: [
          {
            title: '1. Ascultarea deplină față de mamă (plecarea și începutul drumului)',
            text: 'La început, Vitoria hotărăște totul singură, iar legătura merge într-un singur sens: mama poruncește, fiul ascultă. Deși îl cheamă acasă ca „singur bărbat” al gospodăriei, îl vede încă neîncercat și copilăros („mintea ta e-n cărți și-n slove. Mai bine ar fi să fie la tine în cap”). Gheorghiță se supune fără să comenteze, dar se simte descumpănit și chiar speriat de asprimea ei („se uita numai cu supărare și i-au crescut țepi de aricioaică”; „Mama asta trebuie să fie fărmecătoare, cunoaște gândul omului”).',
          },
          {
            title: '2. Îndrumarea severă și învățarea pe drum (călătoria și iscodirea)',
            text: 'Pe drum, Vitoria îl ia sub îndrumarea ei severă și îl călește atât trupește, cât și sufletește. Îl obligă să asculte discuțiile ei dibace cu crâșmarii și cu oamenii legii (la Sabasa, Suha și Vatra Dornei), uimindu-l prin felul în care își ascunde gândurile („Uneori îi era lehamite să se mai uite la obrazul maică-sa”). Nu îi îngăduie să se plângă de foame ori de oboseală, ci îl pregătește pentru încercarea de la capătul drumului: „Mănâncă zdravăn și te întărește, nu atât pentru tine, cât pentru baltag.”',
          },
          {
            title: '3. Desprinderea de copilărie și trecerea prin frică (râpa de sub Crucea Talienilor)',
            text: 'Găsirea osemintelor din râpă este clipa care schimbă totul între ei. Deosebirea este limpede: Vitoria rămâne stăpână pe ea și își face rânduiala („fără lacrimi, femeia făcu cea dintâi rânduială”), în timp ce Gheorghiță plânge „ca un copil mic”. Când îl lasă singur peste noapte în prăpastie să păzească rămășițele tatălui („Vai, băiete... cum nu înțelegi tu o datorie ca asta!”), mama îi retrage ocrotirea și îl obligă să își învingă spaima ca să devină om în toată firea.',
          },
          {
            title: '4. Sprijinul reciproc și acțiunea împreună (împlinirea dreptății la praznic)',
            text: 'În scena finală, mama și fiul lucrează ca o echipă unită: Vitoria este mintea limpede care pune la cale demascarea ucigașului prin vorbe meșteșugite, iar Gheorghiță devine brațul care face dreptate. La îndemnurile ei scurte („Ce te uiți, Gheorghiță, așa la baltag?”; „Dă drumul cânelui!”), flăcăul nu mai șovăie, simte în el „o putere mai mare și mai dreaptă decât a ucigașului” și îl doboară pe Bogza. La sfârșit, Vitoria reia grija gospodăriei, dar își privește fiul ca pe un sprijin de nădejde și adevărat cap al casei.',
          },
        ],
      },
    ],
  },
};

export const OPINII_CRITICE: CriticOpinion[] = [
  {
    id: 'calinescu',
    critic: 'George Călinescu',
    era: 'veche',
    eraLabel: 'Analiză clasică',
    work: 'Istoria literaturii române de la origini până în prezent (1941)',
    thesis: '„O Mioriță în dimensiuni mari” și Vitoria Lipan — un „Hamlet feminin”',
    summary:
      'George Călinescu vede în „Baltagul” o transpunere epică a baladei populare „Miorița”, transformată într-o epopee a lumii pastorale și într-o frescă a civilizației arhaice de la munte. Criticul remarcă luciditatea neobișnuită a Vitoriei Lipan, considerând-o un exponent al speței și comparând-o cu un „Hamlet feminin” care bănuiește cu metodă, cercetează cu disimulare și regizează demascarea vinovaților, admirând totodată „repeziciunea și desăvârșitul echilibru al expresiei”.',
    keyQuote:
      '„Vitoria e un Hamlet feminin, care bănuiește cu metodă, cercetează cu disimulație, pune la cale reprezentațiuni trădătoare și când dovada s-a făcut dă drumul răzbunării.”',
  },
  {
    id: 'lovinescu',
    critic: 'Eugen Lovinescu',
    era: 'veche',
    eraLabel: 'Analiză clasică',
    work: 'Istoria literaturii române contemporane (1937)',
    thesis: 'Alchimia dintre concretul realist-etnografic și proiecția mitică',
    summary:
      'Deși adept al modernismului sincronist, Eugen Lovinescu a salutat valoarea excepțională a romanului, subliniind capacitatea artei sadoveniene de a desprinde elementul realist din contingent și de a-l înălța într-o zonă mitică și universală. În viziunea sa, „Baltagul” realizează o sinteză memorabilă a sufletului pastoral românesc.',
  },
  {
    id: 'vianu',
    critic: 'Tudor Vianu',
    era: 'veche',
    eraLabel: 'Analiză clasică',
    work: 'Arta prozatorilor români (1941)',
    thesis: 'Stilul oral elevat și echilibrul clasic al expresiei',
    summary:
      'Analizând opera din perspectivă stilistică, Tudor Vianu îl apropie pe Mihail Sadoveanu de Ion Creangă prin finețea notării vorbirii populare moldovenești. Criticul evidențiază economia mijloacelor artistice, muzicalitatea solemnă și stilul oral elevat care conferă narațiunii aspectul unei cronici arhaice de o rară unitate.',
  },
  {
    id: 'perpessicius',
    critic: 'Perpessicius',
    era: 'veche',
    eraLabel: 'Analiză clasică',
    work: 'Mențiuni critice (1931)',
    thesis: 'Puritatea de timbru mioritic și paralela Vitoria – Antigona',
    summary:
      'Încă de la apariția romanului, Perpessicius a remarcat legătura organică cu „Miorița”, afirmând că Sadoveanu păstrează „toată puritatea de timbru a baladei și tot conturul ei astral”. Criticul o compară pe Vitoria Lipan cu Antigona din tragedia antică, ambele fiind animate de datoria sacră, neînduplecată, de a-și înmormânta mortul după datină, sfidând orice obstacol.',
  },
  {
    id: 'constantinescu',
    critic: 'Pompiliu Constantinescu',
    era: 'veche',
    eraLabel: 'Analiză clasică',
    work: 'Vremea (1931) · Scrieri (1970)',
    thesis: 'Rapsodul straturilor arhaice ale existenței rurale',
    summary:
      'Pompiliu Constantinescu observă că universul din „Baltagul” fixează viața țărănească în fundamentele ei etnice și etice perene. Sadoveanu apare ca un mare rapsod care coboară în straturile adânci ale timpului, acolo unde gesturile cotidiene au greutatea ritualului.',
  },
  {
    id: 'paleologu',
    critic: 'Alexandru Paleologu',
    era: 'noua',
    eraLabel: 'Analiză modernă',
    work: 'Treptele lumii sau calea către sine a lui Mihail Sadoveanu (1978)',
    thesis: '„Anti-Miorița” și mitul egiptean al lui Isis și Osiris',
    summary:
      'Într-o lectură polemică față de critica interbelică, Alexandru Paleologu respinge reducerea romanului la o simplă rescriere a „Mioriței”. El demonstrează că „Baltagul” se află la antipodul baladei: moartea nu este acceptată cu seninătate pastorală, ci este o crimă profanatoare care cere cercetare și justiție. Criticul propune o paralelă celebră cu mitul lui Isis (Vitoria) în căutarea trupului dezmembrat al lui Osiris (Nechifor Lipan) pentru a-i reda unitatea și odihna sacră.',
  },
  {
    id: 'manolescu',
    critic: 'Nicolae Manolescu',
    era: 'noua',
    eraLabel: 'Analiză modernă',
    work: 'Sadoveanu sau Utopia cărții (1976) · Arca lui Noe (1980)',
    thesis: '„Roman polițist cu o structură mitică” și parcurs inițiatic',
    summary:
      'Nicolae Manolescu oferă o interpretare naratologică modernă, definind „Baltagul” drept un „roman polițist cu o structură mitică”. Intriga urmează pașii unei investigații criminalistice (dispariție, anchetă, probe, reconstituire, demascare), dar inovația constă în faptul că detectivul (Vitoria) se ghidează după semne arhaice și rânduieli sacre, iar ancheta este dublată de labirintul inițierii și maturizării pentru fiul ei, Gheorghiță.',
  },
  {
    id: 'crohmalniceanu',
    critic: 'Ov. S. Crohmălniceanu',
    era: 'noua',
    eraLabel: 'Analiză modernă',
    work: 'Literatura română între cele două războaie mondiale (1972)',
    thesis: 'Armonia dintre realismul etnografic și misterul cosmic',
    summary:
      'Criticul plasează „Baltagul” printre capodoperele literaturii universale, subliniind sinteza rară dintre precizia observației realiste (topografie exactă, relații economice, obiceiuri) și deschiderea spre misterul cosmic și destin.',
  },
  {
    id: 'regman',
    critic: 'Cornel Regman',
    era: 'noua',
    eraLabel: 'Analiză modernă',
    work: 'Confluențe literare (1966)',
    thesis: 'Triumful rânduielilor tradiționale și simbolismul justițiar',
    summary:
      'Cornel Regman interpretează romanul ca pe o victorie simbolică a lumii tradiționale și a codului ei moral implacabil. Baltagul nu este doar o unealtă sau o armă, ci emblema justiției care restaurează ordinea încălcată prin lăcomie.',
  },
];
