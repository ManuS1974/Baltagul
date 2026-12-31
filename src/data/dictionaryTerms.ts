export interface DictionaryTerm {
  term: string;
  definition: string;
  targetSection: 'introducere' | 'actiune' | 'personaje' | 'analiza' | 'opinii-critice';
  targetSubSection?: string;
  contextSnippet: string;
}

export const DICTIONARY_TERMS: DictionaryTerm[] = [
  {
    term: 'baci',
    definition: 'cioban fruntaș, cu multă experiență, care conduce o stână și coordonează ceilalți ciobani.',
    targetSection: 'personaje',
    contextSnippet: 'În lumea pastorală a Măgurei, baciul Alexa conduce oile spre iernat la Jijia.',
  },
  {
    term: 'baltag',
    definition: 'mic topor cu coadă lungă, folosit în Munții Apuseni și Carpați ca unealtă și armă de apărare.',
    targetSection: 'introducere',
    contextSnippet: 'Baltagul devine simbolul inițierii și al dreptății în romanul lui Mihail Sadoveanu.',
  },
  {
    term: 'chimir',
    definition: 'curea lată din piele, cusută cu buzunare, purtată la brâu de munteni pentru bani și unelte.',
    targetSection: 'personaje',
    contextSnippet: 'Gheorghiță poartă chimirul tatălui său și baltagul blagoslovit la plecarea spre Dorna.',
  },
  {
    term: 'cojoc',
    definition: 'haină lungă din blană de oaie, purtată cu lâna pe interior pentru protecție împotriva frigului.',
    targetSection: 'introducere',
    contextSnippet: 'Muntenii poartă cojoace grele în drumul lor prin zăpezile Stânișoarei.',
  },
  {
    term: 'hogeag',
    definition: 'coș de fum sau vatră largă în gospodăriile tradiționale de munte.',
    targetSection: 'actiune',
    contextSnippet: 'Cocoșul porumbac urcă pe scară spre hogeag și cântă prelung semne de plecare.',
  },
  {
    term: 'a iniția',
    definition: 'a introduce pe cineva într-un domeniu nou de cunoaștere sau într-o etapă superioară a vieții.',
    targetSection: 'analiza',
    targetSubSection: 'vitoria-lipan',
    contextSnippet: 'Gheorghiță parcurge un drum inițiatic maturizându-se sub îndrumarea mamei.',
  },
  {
    term: 'a investiga',
    definition: 'a cerceta cu atenție faptele, indiciile și probele pentru a descoperi adevărul.',
    targetSection: 'analiza',
    targetSubSection: 'vitoria-lipan',
    contextSnippet: 'Vitoria investighează cu abilitate și discreție dispariția soțului ei.',
  },
  {
    term: 'mitologie',
    definition: 'ansamblul de mituri, credințe și legende populare specifice unei culturi.',
    targetSection: 'introducere',
    contextSnippet: 'Universul romanului valorifică mitologia mioritică și credințele arhaice.',
  },
  {
    term: 'motive',
    definition: 'idei, teme sau imagini artistice care se repetă în operă și subliniază semnificațiile ei.',
    targetSection: 'analiza',
    targetSubSection: 'tema',
    contextSnippet: 'Motivul labirintului și motivul căutării sunt centrale în structura narativă.',
  },
  {
    term: 'narativ',
    definition: 'caracteristic povestirii sau acțiunii desfășurate de un narator.',
    targetSection: 'analiza',
    targetSubSection: 'instanta-narativa',
    contextSnippet: 'Perspectiva narativă îmbină tonul obiectiv cu focalizarea internă.',
  },
  {
    term: 'neologic',
    definition: 'termen nou pătruns în limbă dintr-o altă limbă sau creat prin derivare.',
    targetSection: 'analiza',
    targetSubSection: 'limbaj',
    contextSnippet: 'Stilul sadovenian îmbină arhaismele pitorești cu termeni din lexicul general.',
  },
  {
    term: 'opincă',
    definition: 'încălțăminte tradițională din piele de vită sau porc, strânsă pe picior cu ațe sau curele.',
    targetSection: 'actiune',
    contextSnippet: 'Vitoria parcurge sute de kilometri încălțată în opinci pe drumurile de munte.',
  },
  {
    term: 'pășune',
    definition: 'teren agricol acoperit cu iarbă unde turmele de oi își găsesc hrana în perioada caldă.',
    targetSection: 'actiune',
    contextSnippet: 'Turmele coboară de pe pășunile alpine în toamnă, înainte de venirea iernii.',
  },
  {
    term: 'prag',
    definition: 'piesa de lemn sau piatră de la intrarea într-o casă sau încăpere.',
    targetSection: 'actiune',
    contextSnippet: 'Cocoșul se așază în prag cu secera cozii spre foc și pliscul spre poartă.',
  },
  {
    term: 'răvaș',
    definition: 'scrisoare sau bilet trimis prin intermediul unui sol sau al unui negustor.',
    targetSection: 'actiune',
    contextSnippet: 'Vitoria trimite răvaș prin poștă și prin negustorul David către Gheorghiță la Cristești.',
  },
  {
    term: 'realism',
    definition: 'curent literar orientat spre reflectarea fidelă, veridică a realității sociale.',
    targetSection: 'analiza',
    targetSubSection: 'realism-teorie',
    contextSnippet: 'Romanul se înscrie în realismul mitic prin precizia topografică.',
  },
  {
    term: 'stână',
    definition: 'locul de adăpost și gospodărire a turmelor de oi pe munte în timpul verii.',
    targetSection: 'personaje',
    contextSnippet: 'Nechifor Lipan își petrece verile la stână și coboară la Dorna pentru achiziția oilor.',
  },
  {
    term: 'suman',
    definition: 'haină bărbătească lungă din dimie sau postav gros de lână neagră sau albă.',
    targetSection: 'personaje',
    contextSnippet: 'Oamenii din munte poartă sumane groase împotriva viscolului din toamnă.',
  },
  {
    term: 'simbolism',
    definition: 'folosirea unor semne sau obiecte cu sens dublu pentru a exprima idei profunde.',
    targetSection: 'analiza',
    targetSubSection: 'titlul',
    contextSnippet: 'Simbolismul baltagului trimite la ideea de dreptate și restabilire a ordinii.',
  },
  {
    term: 'tradiționalism',
    definition: 'orientare culturală care pune preț pe valorile eterne ale satului și pe datini.',
    targetSection: 'analiza',
    targetSubSection: 'incadrare-curent',
    contextSnippet: 'Dimensiunea tradițională se manifestă prin conservarea obiceiurilor pastorale.',
  },
  {
    term: 'Văratic',
    definition: 'mănăstire din județul Neamț unde Minodora rămâne temporar în grija mătușii Melania pe durata căutării.',
    targetSection: 'actiune',
    contextSnippet: 'Minodora este adăpostită temporar la Mănăstirea Văratic, la mătușa Melania, pe durata căutării (fără intenția de a se călugări).',
  },
  {
    term: 'veridicitate',
    definition: 'însușirea a ceea ce pare adevărat și convingător în operă.',
    targetSection: 'analiza',
    targetSubSection: 'realism-teorie',
    contextSnippet: 'Veridicitatea este asigurată prin toponime reale de pe valea Bistriței.',
  },
];
