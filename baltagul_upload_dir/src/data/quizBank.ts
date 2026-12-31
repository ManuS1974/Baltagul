import type { Difficulty, GeneratedQuestion, QuizOption, QuizQuestion } from '../types';

export const QUIZ_BANK: QuizQuestion[] = [
  // ==================== NIVEL UȘOR (16 itemi) ====================
  {
    id: 'u1',
    difficulty: 'Ușor',
    prompt: 'Unde plecase Nechifor Lipan de acasă, fără să se mai întoarcă până în preajma Sfântului Andrei?',
    options: [
      { id: 'a', text: 'La Dorna, ca să cumpere niște oi', isCorrect: true },
      { id: 'b', text: 'La Galați, ca să vândă plute de brad', isCorrect: false },
      { id: 'c', text: 'La Cristești, pe Jijia, să plătească simbriile ciobanilor', isCorrect: false },
      { id: 'd', text: 'La Mănăstirea Văratic, să o ducă pe Minodora', isCorrect: false },
      { id: 'e', text: 'La București, pentru un proces cu primarul', isCorrect: false },
    ],
    justification:
      'Încă din debutul romanului se precizează că Nechifor Lipan plecase de acasă la Dorna după niște oi și, apropiindu-se ziua Sfântului Andrei, încă nu se întorsese.',
    source: 'cap. 1, p. 1',
  },
  {
    id: 'u2',
    difficulty: 'Ușor',
    prompt: 'Ce vede Vitoria Lipan în primul său vis prevestitor de rău, către zori?',
    options: [
      { id: 'a', text: 'Pe Nechifor călare, cu spatele întors către ea, trecând spre asfințit o revărsare de ape', isCorrect: true },
      { id: 'b', text: 'Pe Gheorghiță rătăcit într-o pădure de brazi în flăcări', isCorrect: false },
      { id: 'c', text: 'O turmă de oi albe fugind de o haită de lupi pe Ceahlău', isCorrect: false },
      { id: 'd', text: 'Un baltag înfipt în pragul bisericii din Măgura', isCorrect: false },
      { id: 'e', text: 'Pe baba Maranda aruncând cărțile în pârâul Tarcăului', isCorrect: false },
    ],
    justification:
      'Tulburată de lipsa veștilor, Vitoria are un vis prevestitor în care Nechifor îi apare călare, cu spatele întors, trecând spre asfințit o revărsare de ape.',
    source: 'cap. 1, p. 3',
  },
  {
    id: 'u3',
    difficulty: 'Ușor',
    prompt: 'Care sunt cei doi copii ai Vitoriei și ai lui Nechifor Lipan care le-au rămas în viață?',
    options: [
      { id: 'a', text: 'Minodora', isCorrect: true },
      { id: 'b', text: 'Gheorghiță', isCorrect: true },
      { id: 'c', text: 'Ghitișor', isCorrect: false },
      { id: 'd', text: 'Neculaieș', isCorrect: false },
      { id: 'e', text: 'Jănică', isCorrect: false },
    ],
    justification:
      'Din șapte prunci cu cât îi binecuvântase Dumnezeu, cinci muriseră de pojar ori de difterie și mai rămăseseră doi: fata cea mare, Minodora, și flăcăuașul Gheorghiță.',
    source: 'cap. 1, p. 2',
  },
  {
    id: 'u4',
    difficulty: 'Ușor',
    prompt: 'Cum îl cheamă pe argatul gospodăriei Lipan, care coboară oile și vacile din poieni înainte de vreme?',
    options: [
      { id: 'a', text: 'Mitrea', isCorrect: true },
      { id: 'b', text: 'Alexa', isCorrect: false },
      { id: 'c', text: 'Pricop', isCorrect: false },
      { id: 'd', text: 'Donea', isCorrect: false },
      { id: 'e', text: 'Toma', isCorrect: false },
    ],
    justification:
      'Argatul gospodăriei este Mitrea, un om scund, fără vârstă și cu ochii șterși, care coboară vitele din poieni presimțind că are să vremuiască.',
    source: 'cap. 2, p. 4',
  },
  {
    id: 'u5',
    difficulty: 'Ușor',
    prompt: 'Ce semn rău observă Vitoria în comportamentul cocoșului cel mare porumbac?',
    options: [
      { id: 'a', text: 'Se așază în prag cu secera cozii spre foc și cu pliscul spre poartă și cântă prelung', isCorrect: true },
      { id: 'b', text: 'Zboară pe acoperișul grajdului și își pierde penele', isCorrect: false },
      { id: 'c', text: 'Se ascunde în cotruța de sub horn și nu mai iese trei zile', isCorrect: false },
      { id: 'd', text: 'Atacă pe argatul Mitrea când acesta urcă pe scară la hogeag', isCorrect: false },
      { id: 'e', text: 'Cântă la miezul nopții cu pliscul întors spre icoane', isCorrect: false },
    ],
    justification:
      'Cocoșul porumbac se așază în prag cu secera cozii spre focul din horn și cu pliscul spre poartă, cântând prelung — semn interpretat de Vitoria drept „semn de plecare” că Nechifor nu mai vine.',
    source: 'cap. 2, p. 5',
  },
  {
    id: 'u6',
    difficulty: 'Ușor',
    prompt: 'Către cine apelează Vitoria în sat pentru sfat, scrierea răvașului și interpretarea semnelor?',
    options: [
      { id: 'a', text: 'Părintele Daniil Milieș, preotul satului', isCorrect: true },
      { id: 'b', text: 'Baba Maranda, vrăjitoarea satului', isCorrect: true },
      { id: 'c', text: 'Domnul Iorgu Vasiliu, negustorul din Suha', isCorrect: false },
      { id: 'd', text: 'Starețul Visarion de la Bistrița', isCorrect: false },
      { id: 'e', text: 'Subprefectul Anastase Balmez', isCorrect: false },
    ],
    justification:
      'În Măgura Tarcăului, Vitoria merge mai întâi la părintele Daniil Milieș să îi scrie răvaș către Gheorghiță și să se sfătuiască, iar după înserare trece pe la baba Maranda.',
    source: 'cap. 3–4, p. 7–10',
  },
  {
    id: 'u7',
    difficulty: 'Ușor',
    prompt: 'Unde se afla Gheorghiță cu oile la iernat atunci când Vitoria îi trimite scrisoare?',
    options: [
      { id: 'a', text: 'Într-o baltă a Jijiei, la Cristești, aproape de Iași', isCorrect: true },
      { id: 'b', text: 'Pe muntele Rarău, la Pietrele Doamnei', isCorrect: false },
      { id: 'c', text: 'La Vatra Dornei, în târgul de vite', isCorrect: false },
      { id: 'd', text: 'În valea Doi Meri, lângă Suha', isCorrect: false },
      { id: 'e', text: 'La Galați, în portul Dunării', isCorrect: false },
    ],
    justification:
      'Gheorghiță coborâse cu ciobanii (în frunte cu baciul Alexa), cu oile, asinii și dulăii la iernat într-o baltă a Jijiei, la Cristești, nu departe de târgul Iași.',
    source: 'cap. 1, p. 2',
  },
  {
    id: 'u8',
    difficulty: 'Ușor',
    prompt: 'Ce pregătește Vitoria la făurar (fierar) pentru Gheorghiță înainte de plecarea la drum?',
    options: [
      { id: 'a', text: 'Un baltag bătut din fier, pe care îl blagoslovește părintele Dănilă', isCorrect: true },
      { id: 'b', text: 'O pușcă nouă cu două țevi și o curea de piele', isCorrect: false },
      { id: 'c', text: 'O sanie largă cu oplene pentru doi cai roibi', isCorrect: false },
      { id: 'd', text: 'Un toiag de corn ferecat cu alamă', isCorrect: false },
      { id: 'e', text: 'O zgardă cu ținte pentru câinele Lupu', isCorrect: false },
    ],
    justification:
      'Vitoria îi spune părintelui Dănilă că a doua zi dă făurarului o bucată de fier să bată din el baltag pentru Gheorghiță, rugându-l pe preot să-l blagoslovească.',
    source: 'cap. 5, p. 17',
  },
  {
    id: 'u9',
    difficulty: 'Ușor',
    prompt: 'Unde o duce Vitoria pe Minodora înainte de a porni în căutarea lui Nechifor?',
    options: [
      { id: 'a', text: 'La Mănăstirea Văraticului, la mătușa ei, maica Melania', isCorrect: true },
      { id: 'b', text: 'La Mănăstirea Bistrița, la maica stareță', isCorrect: false },
      { id: 'c', text: 'La sora ei mai mare, în târgul Piatra', isCorrect: false },
      { id: 'd', text: 'La casa cucoanei preotese Aglaia', isCorrect: false },
      { id: 'e', text: 'La Iași, la rudele învățătorului Mironescu', isCorrect: false },
    ],
    justification:
      'În ziua de 27 februarie, Vitoria încarcă în sanie zestrea Minodorei și o duce la Mănăstirea Văraticului, în grija surorii mamei sale, maica Melania.',
    source: 'cap. 5, p. 17',
  },
  {
    id: 'u10',
    difficulty: 'Ușor',
    prompt: 'Cine o însoțește pe Vitoria și pe Gheorghiță de la Măgura până la Călugăreni, cumpărându-le și marfa?',
    options: [
      { id: 'a', text: 'Negustorul evreu domnu David', isCorrect: true },
      { id: 'b', text: 'Crâșmarul domnu Iordan', isCorrect: false },
      { id: 'c', text: 'Fierarul moș Pricop', isCorrect: false },
      { id: 'd', text: 'Subprefectul Anastase Balmez', isCorrect: false },
      { id: 'e', text: 'Baciul Alexa cel bătrân', isCorrect: false },
    ],
    justification:
      'Negustorul David de la Călugăreni cumpără brânza, păpușile afumate și pieile de miel de la Vitoria (pentru 38.000 de lei) și merge tovărășie cu ei până la casa lui.',
    source: 'cap. 6, p. 20–21',
  },
  {
    id: 'u11',
    difficulty: 'Ușor',
    prompt: 'Cum îl cheamă pe câinele credincios al lui Nechifor Lipan, care își conduce stăpâna la locul crimei?',
    options: [
      { id: 'a', text: 'Lupu', isCorrect: true },
      { id: 'b', text: 'Bujor', isCorrect: false },
      { id: 'c', text: 'Ursu', isCorrect: false },
      { id: 'd', text: 'Corbu', isCorrect: false },
      { id: 'e', text: 'Zmeu', isCorrect: false },
    ],
    justification:
      'Dulăul sur și flocos al lui Nechifor se numește Lupu (în Sabasa fusese botezat „Pripas” de gospodarul care îl adăpostise peste iarnă).',
    source: 'cap. 12, p. 40–41',
  },
  {
    id: 'u12',
    difficulty: 'Ușor',
    prompt: 'Cine sunt cei doi ucigași ai lui Nechifor Lipan?',
    options: [
      { id: 'a', text: 'Calistrat Bogza', isCorrect: true },
      { id: 'b', text: 'Ilie Cuțui', isCorrect: true },
      { id: 'c', text: 'Gheorghe Adamachi', isCorrect: false },
      { id: 'd', text: 'Vasile Ursachi', isCorrect: false },
      { id: 'e', text: 'Spiru Gheorghiu', isCorrect: false },
    ],
    justification:
      'Cei doi gospodari din valea Doi Meri care l-au însoțit pe Nechifor de la Vatra Dornei și l-au ucis între Sabasa și Suha sunt Calistrat Bogza și Ilie Cuțui.',
    source: 'cap. 10–11 și 15, p. 35–36, 56',
  },
  {
    id: 'u13',
    difficulty: 'Ușor',
    prompt: 'Ce își dorește Gheorghiță, cu acordul mamei sale, să facă la Mănăstirea Bistrița Vitoria înainte de drumul cel mare?',
    options: [
      { id: 'a', text: 'Să se închine la icoana Sfintei Ana și să ceară sfat starețului Visarion', isCorrect: true },
      { id: 'b', text: 'Să vândă oile rămase călugărilor', isCorrect: false },
      { id: 'c', text: 'Să o lase pe Minodora la școală', isCorrect: false },
      { id: 'd', text: 'Să îl caute pe Ghiță Topor la cazarmă', isCorrect: false },
      { id: 'e', text: 'Să cumpere o căruță nouă cu doi boi', isCorrect: false },
    ],
    justification:
      'Vitoria îngenunchează la icoana Sfintei Ana, îi dăruiește o năframă cu un ban de argint legat într-un colț și cere sfatul arhimandritului Visarion.',
    source: 'cap. 4, p. 14',
  },
  {
    id: 'u14',
    difficulty: 'Ușor',
    prompt: 'Unde găsesc Vitoria și Gheorghiță osemintele lui Nechifor Lipan?',
    options: [
      { id: 'a', text: 'Într-o râpă adâncă de lângă al doilea pod dinspre Sabasa, pe drumul Stânișoarei', isCorrect: true },
      { id: 'b', text: 'Pe malul râului Bistrița, la Piatra Teiului', isCorrect: false },
      { id: 'c', text: 'Într-o pădure de lângă Broșteni, aproape de râul Neagra', isCorrect: false },
      { id: 'd', text: 'În curtea gospodăriei lui Ilie Cuțui din Doi Meri', isCorrect: false },
      { id: 'e', text: 'Pe culmea Ceahlăului, sub o stâncă', isCorrect: false },
    ],
    justification:
      'Coborând de pe muntele Stânișoara la al doilea pod al văii dinspre Sabasa, câinele Lupu îi conduce în râpa unde zăceau osemintele lui Nechifor și scheletul calului său.',
    source: 'cap. 12, p. 43–44',
  },
  {
    id: 'u15',
    difficulty: 'Ușor',
    prompt: 'Cine îi dă lovitura decisivă lui Calistrat Bogza în scena finală de la praznic?',
    options: [
      { id: 'a', text: 'Gheorghiță, cu muchea baltagului lui Bogza', isCorrect: true },
      { id: 'b', text: 'Câinele Lupu, care se repede la beregata ucigașului', isCorrect: true },
      { id: 'c', text: 'Subprefectul Anastase Balmez, cu pistolul de serviciu', isCorrect: false },
      { id: 'd', text: 'Domnul Toma, cu toiagul de corn', isCorrect: false },
      { id: 'e', text: 'Ilie Cuțui, ca să se salveze pe sine', isCorrect: false },
    ],
    justification:
      'Când Bogza se năpustește asupra lui Gheorghiță, flăcăul îl lovește scurt în frunte cu muchea baltagului lui Bogza, iar câinele Lupu i se repede la beregată.',
    source: 'cap. 15, p. 56',
  },
  {
    id: 'u16',
    difficulty: 'Ușor',
    prompt: 'Ce își propune Vitoria pentru sora lui Gheorghiță, Minodora, în ultimele replici ale romanului?',
    options: [
      { id: 'a', text: 'Să o aducă de la Văratic la parastasul de 40 de zile și să nu o mărite cu feciorul dăscăliței Topor', isCorrect: true },
      { id: 'b', text: 'Să o lase călugăriță la mănăstire pentru tot restul vieții', isCorrect: false },
      { id: 'c', text: 'Să îi aprobe imediat căsătoria cu Ghiță Topor', isCorrect: false },
      { id: 'd', text: 'Să o trimită la Iași, la liceu, cu Jănică Mironescu', isCorrect: false },
      { id: 'e', text: 'Să o lase stăpână în Sabasa, în casa domnului Toma', isCorrect: false },
    ],
    justification:
      'Vitoria îi spune lui Gheorghiță că la 40 de zile o vor aduce pe Minodora de la Văratic ca să cunoască mormântul, dar „nici c-un chip nu mă pot învoi ca s-o dau dupa feciorul acela nalt și cu nasul mare al dăscăliței lui Topor”.',
    source: 'cap. 15, p. 57',
  },

  // ==================== NIVEL MEDIU (16 itemi) ====================
  {
    id: 'm1',
    difficulty: 'Mediu',
    prompt: 'Care era numele real de botez al lui Nechifor Lipan și în ce împrejurare i-a fost schimbat?',
    options: [
      { id: 'a', text: 'Gheorghiță — i-a fost schimbat la patru ani, când era grav bolnav de hidropică', isCorrect: true },
      { id: 'b', text: 'I-a fost schimbat de țiganca cea bătrână a lui Lazăr Cobzaru, cumpărându-l pe fereastră cu un bănuț de aramă', isCorrect: true },
      { id: 'c', text: 'Dumitru — i-a fost schimbat de baciul cel bătrân din Basarabia', isCorrect: false },
      { id: 'd', text: 'I-a fost schimbat la căsătorie de părintele Daniil Milieș', isCorrect: false },
      { id: 'e', text: 'Vasile — i-a fost schimbat ca să scape de slujba milităriei', isCorrect: false },
    ],
    justification:
      'Numele adevărat de botez al lui Nechifor era Gheorghiță; îmbolnăvindu-se de hidropică la patru ani, mama lui l-a vândut pe fereastră țigăncii lui Lazăr Cobzaru pe un bănuț de aramă, iar aceasta i-a schimbat numele ca să nu-l mai cunoască bolile și moartea.',
    source: 'cap. 1, p. 2',
  },
  {
    id: 'm2',
    difficulty: 'Mediu',
    prompt: 'Ce dar îi promite Vitoria părintelui Daniil Milieș dacă se va ruga pentru ea și îi va scrie răvașul?',
    options: [
      { id: 'a', text: 'Un bărbăcuț cu coada groasă adus din Basarabia, la întoarcerea turmelor', isCorrect: true },
      { id: 'b', text: 'Douăzeci de burdufuri de brânză afumată și zece piei de miel', isCorrect: false },
      { id: 'c', text: 'O năframă cusută cu fluturi de aur pentru preoteasa Aglaia', isCorrect: false },
      { id: 'd', text: 'Trei sute de lei din cofăielul cu cenușă', isCorrect: false },
      { id: 'e', text: 'Un căluț pag din gospodăria de la Măgura', isCorrect: false },
    ],
    justification:
      'Părintele Daniil refuză banii și îi mărturisește Vitoriei că i-ar fi mulțumitor pentru „un bărbăcuț cu coada groasă, de care a adus Nechifor din Basarabia”, iar Vitoria îi făgăduiește darul.',
    source: 'cap. 3, p. 8–9',
  },
  {
    id: 'm3',
    difficulty: 'Mediu',
    prompt: 'Ce i-a adus Vitoria babei Maranda și ce explicație îi oferă vrăjitoarea pentru întârzierea lui Nechifor?',
    options: [
      { id: 'a', text: 'O garafioară verde cu o litră de rachiu de cel bun de la domnu Iordan', isCorrect: true },
      { id: 'b', text: 'Baba susține că la Dorna i s-a pus în cale o femeie cu ochii verzi și sprâncenele îmbinate', isCorrect: true },
      { id: 'c', text: 'Un harzob de păstrăvi afumați și făină de păpușoi', isCorrect: false },
      { id: 'd', text: 'Baba îi dezvăluie încă de atunci că Nechifor a căzut într-o râpă la Stânișoara', isCorrect: false },
      { id: 'e', text: 'Un coștei de zahăr și o basma roșie', isCorrect: false },
    ],
    justification:
      'Vitoria îi duce babei Maranda o litră de rachiu bun de la crâșma lui Iordan, iar baba, întinzând cărțile, spune că o femeie cu ochii verzi și sprâncene îmbinate îl ține pe Nechifor la Dorna.',
    source: 'cap. 4, p. 10–11',
  },
  {
    id: 'm4',
    difficulty: 'Mediu',
    prompt: 'De câte zile lipsea Nechifor Lipan de acasă atunci când Vitoria ajunge în audiență la prefectul din Piatra?',
    options: [
      { id: 'a', text: 'De șaptezeci și trei de zile', isCorrect: true },
      { id: 'b', text: 'De douăzeci de zile', isCorrect: false },
      { id: 'c', text: 'De patruzeci de zile', isCorrect: false },
      { id: 'd', text: 'De o sută douăzeci de zile', isCorrect: false },
      { id: 'e', text: 'De treizeci și opt de zile', isCorrect: false },
    ],
    justification:
      'În fața prefectului din Piatra, Vitoria declară precis: „Mi-a plecat soțul de-acasă acu șaptezeci și trei de zile și încă nu s-a întors.”',
    source: 'cap. 5, p. 15',
  },
  {
    id: 'm5',
    difficulty: 'Mediu',
    prompt: 'Ce sumă încasează Vitoria de la negustorul David pentru marfa vândută și cui i-o încredințează peste noapte?',
    options: [
      { id: 'a', text: 'Treizeci și opt de mii de lei (38.000 lei)', isCorrect: true },
      { id: 'b', text: 'O încredințează în tașca de piele părintelui Daniil Milieș până a doua zi dimineață', isCorrect: true },
      { id: 'c', text: 'Douăzeci și cinci de mii de lei (25.000 lei)', isCorrect: false },
      { id: 'd', text: 'O ascunde în cofăielul cu cenușă de sub laviță', isCorrect: false },
      { id: 'e', text: 'I-o dă în păstrare crâșmarului Iordan', isCorrect: false },
    ],
    justification:
      'Domnul David îi numără 38.000 de lei, pe care Vitoria îi pune în tașca de piele și o roagă pe sfinția sa părintele Daniil să i-o păstreze până a doua zi dimineață.',
    source: 'cap. 6, p. 20–21',
  },
  {
    id: 'm6',
    difficulty: 'Mediu',
    prompt: 'Ce incident are loc în gospodăria Vitoriei în noaptea dinaintea plecării la drum (9 spre 10 martie)?',
    options: [
      { id: 'a', text: 'Un lup dă năvală la scroafele din sură, fiind doborât de Mitrea cu parul și de dulăi', isCorrect: true },
      { id: 'b', text: 'Vitoria trage un foc cu pușca lui Lipan și alungă două umbre omenești din dosul casei', isCorrect: true },
      { id: 'c', text: 'Arde șura cu fân din pricina unei scântei de la hogeag', isCorrect: false },
      { id: 'd', text: 'Ghiță Topor încearcă să o răpească pe Minodora din odaie', isCorrect: false },
      { id: 'e', text: 'Caii cei pagi fug spre Bistrița speriați de viscol', isCorrect: false },
    ],
    justification:
      'În noaptea aceea un lup sare peste tohoarca lui Mitrea la scroafe și este doborât de argat, iar Vitoria deschide ușa cu pușca cu două țevi a lui Lipan și trage un foc, punând pe fugă două umbre omenești venite după bani.',
    source: 'cap. 6, p. 21',
  },
  {
    id: 'm7',
    difficulty: 'Mediu',
    prompt: 'De ce întârzie domnul David plecarea de sâmbătă dimineața de la Bicaz spre Călugăreni?',
    options: [
      { id: 'a', text: 'Fiind sâmbătă, după legea mozaică nu are voie să călătorească pe uscat, așa că așteaptă să curgă apa sub sanie din dezgheț', isCorrect: true },
      { id: 'b', text: 'Așteaptă un transport de piei și brânză de la Piatra', isCorrect: false },
      { id: 'c', text: 'Unul dintre caii roibi își pierduse potcoava la hanul lui Donea', isCorrect: false },
      { id: 'd', text: 'Așteaptă să sosească subprefectul Balmez cu autorizația de drum', isCorrect: false },
      { id: 'e', text: 'Se temea de un viscol puternic pornit dinspre Ceahlău', isCorrect: false },
    ],
    justification:
      'Domnul David explică Vitoriei că sâmbăta evreii nu au voie să umble pe drum decât dacă se află pe apă, așa că a așteptat să se topească omătul și să curgă streșinile sub sanie.',
    source: 'cap. 7, p. 24',
  },
  {
    id: 'm8',
    difficulty: 'Mediu',
    prompt: 'Ce detalii vestimentare și de comportament ale lui Nechifor Lipan își amintește fierarul moș Pricop din Farcașa?',
    options: [
      { id: 'a', text: 'Purta căciulă brumărie, cojoc în clinuri de miel negru și botfori, având un cal negru țintat în frunte', isCorrect: true },
      { id: 'b', text: 'A plecat spre noapte, pe lună, cântând din solz ca să nu-i fie urât', isCorrect: true },
      { id: 'c', text: 'Era însoțit deja de Calistrat Bogza și de Ilie Cuțui', isCorrect: false },
      { id: 'd', text: 'Avea cu el o sanie plină cu burdufuri de brânză', isCorrect: false },
      { id: 'e', text: 'Și-a uitat baltagul la covalia din Farcașa', isCorrect: false },
    ],
    justification:
      'Moș Pricop își amintește că toamna a potcovit calul negru țintat în frunte al unui om cu căciulă brumărie, cojoc de miel negru și botfori, care a plecat asupra nopții cântând din solz.',
    source: 'cap. 8, p. 28',
  },
  {
    id: 'm9',
    difficulty: 'Mediu',
    prompt: 'Ce află Vitoria de la slujbașul neamț de la cancelaria din Vatra Dornei, după cercetarea condicii?',
    options: [
      { id: 'a', text: 'În duminica întâi din noiembrie, Nechifor a cumpărat 300 de oi de la Gheorghe Adamachi și Vasile Ursachi', isCorrect: true },
      { id: 'b', text: 'Nechifor a vândut 100 de oi altor doi munteni și a pornit cu ei la vale pe râul Neagra', isCorrect: true },
      { id: 'c', text: 'Nechifor și-a vândut calul la iarmaroc și a plecat cu trenul la Iași', isCorrect: false },
      { id: 'd', text: 'Nechifor nu a ajuns deloc la târgul din Vatra Dornei în acea toamnă', isCorrect: false },
      { id: 'e', text: 'Oile au fost confiscate de jandarmi pentru neplata taxelor', isCorrect: false },
    ],
    justification:
      'Slujbașul neamț citește din condică faptul că Gheorghe Adamachi și Vasile Ursachi i-au vândut 300 de oi lui Nechifor Lipan, iar acesta le-a cedat 100 de capete altor doi munteni, plecând împreună pe Neagra.',
    source: 'cap. 9, p. 30–31',
  },
  {
    id: 'm10',
    difficulty: 'Mediu',
    prompt: 'Ce fapt decisiv descoperă Vitoria la hanul din Suha al lui Iorgu Vasiliu, care îi confirmă locul crimei?',
    options: [
      { id: 'a', text: 'La Suha ajunseseră doar doi stăpâni călări (Bogza și Cuțui), nu trei ca la Sabasa', isCorrect: true },
      { id: 'b', text: 'Nechifor Lipan nu mai era printre ei dincolo de muntele Stânișoara', isCorrect: true },
      { id: 'c', text: 'Ciobanii lăsaseră turma la Suha și fugiseră cu banii', isCorrect: false },
      { id: 'd', text: 'Calul negru țintat al lui Lipan fusese vândut crâșmarului Vasiliu', isCorrect: false },
      { id: 'e', text: 'Subprefectul Balmez găsise deja căciula brumărie în curtea primăriei', isCorrect: false },
    ],
    justification:
      'Domnul Iorgu Vasiliu îi confirmă categoric că după ciobani au sosit doar doi stăpâni călări (Bogza și Cuțui). Vitoria deduce astfel că între Sabasa și Suha se află cheia dispariției lui Nechifor.',
    source: 'cap. 10, p. 35',
  },
  {
    id: 'm11',
    difficulty: 'Mediu',
    prompt: 'Cum reacționează Vitoria când un drumeț înalt și deșirat se ține după ea spre Vatra Dornei și îi șoptește ceva pe furiș?',
    options: [
      { id: 'a', text: 'Îi poruncește tăios lui Gheorghiță: „Trage baltagul și pălește-l!”', isCorrect: true },
      { id: 'b', text: 'Îl poftește să bea împreună o ulcica de rachiu din ploscă', isCorrect: false },
      { id: 'c', text: 'Oprește calul și îi plătește ca să le fie călăuză până la târg', isCorrect: false },
      { id: 'd', text: 'Îl predă primului jandarm întâlnit pe drum', isCorrect: false },
      { id: 'e', text: 'Îl întreabă dacă nu cumva e fratele lui Calistrat Bogza', isCorrect: false },
    ],
    justification:
      'Când străinul îi șoptește ceva pe furiș, Vitoria bate calul în grumaz și îi aruncă fiului porunca „Trage baltagul și pălește-l”, făcându-l pe bărbat să sară șanțul și să fugă.',
    source: 'cap. 9, p. 30',
  },
  {
    id: 'm12',
    difficulty: 'Mediu',
    prompt: 'Cine este Neculaieș și ce rol are în călătoria Vitoriei și a lui Gheorghiță?',
    options: [
      { id: 'a', text: 'Feciorul crâșmarului Toma din Sabasa, care îi călăuzește peste muntele Stânișoara până la Suha', isCorrect: true },
      { id: 'b', text: 'Un argat al lui Iorgu Vasiliu trimis să îi cheme pe Bogza și Cuțui la primărie', isCorrect: false },
      { id: 'c', text: 'Unul dintre ciobanii care au dus turma lui Nechifor la iernat', isCorrect: false },
      { id: 'd', text: 'Băiatul învățătorului din Măgura care îi scrie scrisori Minodorei', isCorrect: false },
      { id: 'e', text: 'Unul dintre jucătorii de noroc prinși de subprefect la Farcașa', isCorrect: false },
    ],
    justification:
      'Neculaieș, feciorul crâșmarului Toma din Sabasa, le servește drept călăuză peste muntele Stânișoara, pe la Crucea Talienilor, până la marginea satului Suha.',
    source: 'cap. 10, p. 34',
  },
  {
    id: 'm13',
    difficulty: 'Mediu',
    prompt: 'De ce are porecla „Iepure” unul dintre gospodarii de la Doi Meri, conform lămuririlor din Suha?',
    options: [
      { id: 'a', text: 'Calistrat Bogza este poreclit „Iepure” pentru că are buza de sus despicată și i se văd dinții', isCorrect: true },
      { id: 'b', text: 'Ilie Cuțui este poreclit „Iepure” pentru că fuge repede din fața autorităților', isCorrect: false },
      { id: 'c', text: 'Ambii frați poartă numele de familie Iepure în condica satului', isCorrect: false },
      { id: 'd', text: 'Nechifor Lipan i-a pus această poreclă la târgul din Dorna', isCorrect: false },
      { id: 'e', text: 'Porecla aparține lui Ghitișor, argatul negustorului Vasiliu', isCorrect: false },
    ],
    justification:
      'Cucoana Maria își corectează soțul explicând că „Iepure e porecla tot a lui Bogza, pentru că i se văd dinții de sus prin despicatura buzei”, iar celălalt se numește Ilie Cuțui.',
    source: 'cap. 11, p. 36',
  },
  {
    id: 'm14',
    difficulty: 'Mediu',
    prompt: 'Ce explică Vitoria că a observat asupra rămășițelor lui Nechifor atunci când vorbește cu subprefectul Balmez în râpă?',
    options: [
      { id: 'a', text: 'În tașcă s-au aflat ceva parale și chimirul nu fusese desprins de pe el', isCorrect: true },
      { id: 'b', text: 'Țeasta era spartă de lovitura unui baltag, nu de o cădere accidentală', isCorrect: true },
      { id: 'c', text: 'Lipseau toate hainele și boftorii din picioare', isCorrect: false },
      { id: 'd', text: 'Calul fusese împușcat cu o armă cu două țevi', isCorrect: false },
      { id: 'e', text: 'În buzunar se găsea chitanța semnată de Bogza și Cuțui', isCorrect: false },
    ],
    justification:
      'Vitoria îi arată subprefectului că în tașcă au rămas ceva parale și chimirul n-a fost desprins — dovedind că i-au fost luați banii din mână — și subliniază urma loviturii de baltag pe căpățână.',
    source: 'cap. 12–13, p. 44, 47',
  },
  {
    id: 'm15',
    difficulty: 'Mediu',
    prompt: 'Cum reacționează Calistrat Bogza la înmormântarea din Sabasa când carul cu sicriul deschis este urcat din râpă?',
    options: [
      { id: 'a', text: 'Întinde gâtul pe deasupra altor capete, vrând cu orice preț să vadă dacă pe țeasta mortului se cunoaște lovitura de fier', isCorrect: true },
      { id: 'b', text: 'Se prăbușește în genunchi lângă sicriu și își mărturisește imediat crima', isCorrect: false },
      { id: 'c', text: 'Fuge înapoi spre Suha înainte să înceapă slujba preoților', isCorrect: false },
      { id: 'd', text: 'Aruncă cu pumnul de țărână înaintea Vitoriei și cere să fie îngropat repede', isCorrect: false },
      { id: 'e', text: 'Îi oferă Vitoriei o sută de lei pentru datina podurilor', isCorrect: false },
    ],
    justification:
      'Bogza stă ca într-o fierbințeală bolnavă și întinde gâtul să vadă țeasta mortului, sperând că nu se cunoaște lovitura de baltag și că lumea va crede într-un accident la beție.',
    source: 'cap. 14, p. 52',
  },
  {
    id: 'm16',
    difficulty: 'Mediu',
    prompt: 'Ce nume strigă Vitoria în clipa despărțirii finale de lângă sicriul lui Nechifor, la cimitirul din Sabasa?',
    options: [
      { id: 'a', text: '„Gheorghiță! de ce m-ai lăsat!” — strigându-și soțul pe numele lui tainic de botez', isCorrect: true },
      { id: 'b', text: '„Nechifor, cine ți-a spart căpățâna?”', isCorrect: false },
      { id: 'c', text: '„Mitre, adu caii să ne întoarcem la Măgura!”', isCorrect: false },
      { id: 'd', text: '„Sfântă Ană, arată-mi pe cel cu buza crăpată!”', isCorrect: false },
      { id: 'e', text: '„Minodora, vino să-ți plângi părintele!”', isCorrect: false },
    ],
    justification:
      'În clipa despărțirii, Vitoria își dă broboada pe ceafă și strigă sfâșietor „Gheorghiță! de ce m-ai lăsat!”, adresându-se soțului ei cu numele lui adevărat de botez.',
    source: 'cap. 14, p. 52',
  },

  // ==================== NIVEL DIFICIL (16 itemi) ====================
  {
    id: 'd1',
    difficulty: 'Dificil',
    prompt: 'Cine este băiatul din sat la care se gândește Minodora să apeleze pentru a-i scrie răspunsul către Ghiță Topor, și ce îi place la el?',
    options: [
      { id: 'a', text: 'Jănică, băiatul învățătorului Mironescu, elev în clasa a patra de liceu la Iași', isCorrect: true },
      { id: 'b', text: 'Îi place că scrie repede și frumos, cu cerneala și hârtia lui, fără să adauge vorbe străine în scrisoare', isCorrect: true },
      { id: 'c', text: 'Ghițișor, argatul de la prăvălia din Suha', isCorrect: false },
      { id: 'd', text: 'Neculaieș, feciorul crâșmarului de la Sabasa', isCorrect: false },
      { id: 'e', text: 'Unul dintre cei șase băieți ai părintelui Daniil Milieș', isCorrect: false },
    ],
    justification:
      'În lipsa mamei, Minodora plănuiește să îl cheme pe Jănică al lui domnu Mironescu (elev de liceu la Iași), apreciind că scrie frumos și o lasă să pună propriile ei versuri în scrisoare.',
    source: 'cap. 2, p. 6',
  },
  {
    id: 'd2',
    difficulty: 'Dificil',
    prompt: 'De ce renunță Vitoria la serviciile jalbarului de la prefectura din Piatra și cum procedează?',
    options: [
      { id: 'a', text: 'Jalbarul este disprețuitor față de prețul de zece lei și miroase a crâșmă, așa că îi lasă cinci lei și hotărăște să scrie jalba părintele Dănilă', isCorrect: true },
      { id: 'b', text: 'Aprodul îi cere o sută de lei timbru și Vitoria nu are bani mărunți la ea', isCorrect: false },
      { id: 'c', text: 'Prefectul îi spune că nu are nevoie de niciun fel de hârtie scrisă', isCorrect: false },
      { id: 'd', text: 'Gheorghiță își dă seama că jalbarul e rudă cu Calistrat Bogza', isCorrect: false },
      { id: 'e', text: 'Jalbarul plecase deja la Dorna după niște procese', isCorrect: false },
    ],
    justification:
      'Văzând atitudinea fudulă și disprețuitoare a jalbarului (adus de la crâșmă de aprod), Vitoria îi lasă cinci lei ca să scape de el și hotărăște să îl roage pe părintele Dănilă să întocmească jalba.',
    source: 'cap. 5, p. 16–17',
  },
  {
    id: 'd3',
    difficulty: 'Dificil',
    prompt: 'Care este semnificația „călăuzei logice” pe care o expune domnul David Vitoriei pe drumul spre Bicaz (pilda celor șapte case)?',
    options: [
      { id: 'a', text: 'Toate lucrurile de pe lume au nume, glas și semn (fumul din cele șapte hogeaguri arată gospodarii la vatră), astfel încât nici o moarte de om nu poate rămâne ascunsă', isCorrect: true },
      { id: 'b', text: 'Cele șapte case reprezintă cele șapte săptămâni de post ale Vitoriei', isCorrect: false },
      { id: 'c', text: 'Negustorul vrea să o convingă să cumpere cele șapte turme de oi de la Călugăreni', isCorrect: false },
      { id: 'd', text: 'Este o legendă despre cele șapte neamuri din povestea lui Nechifor', isCorrect: false },
      { id: 'e', text: 'Indică numărul de hanuri pe care le mai au de străbătut până la Dorna', isCorrect: false },
    ],
    justification:
      'Arătând spre șapte case din ale căror hogeaguri iese fum, domnul David explică faptul că totul în natură dă semn și că o moarte de om nu se poate ascunde (o arată corbii, apa, fântâna secată sau lupul).',
    source: 'cap. 7, p. 22–23',
  },
  {
    id: 'd4',
    difficulty: 'Dificil',
    prompt: 'Cum se numesc cei doi gălățeni fără acte judecați de subprefectul Anastase Balmez la Farcașa?',
    options: [
      { id: 'a', text: 'Spiru Gheorghiu', isCorrect: true },
      { id: 'b', text: 'Ilancu Neculau', isCorrect: true },
      { id: 'c', text: 'Gheorghe Adamachi', isCorrect: false },
      { id: 'd', text: 'Dumitru Macovei', isCorrect: false },
      { id: 'e', text: 'Vasile Ursachi', isCorrect: false },
    ],
    justification:
      'Cei doi „pantalonari” de la Galați prinși la crâșmă înșelând sătenii cu o mușama cu numere și zaruri se numesc Spiru Gheorghiu și Ilancu Neculau.',
    source: 'cap. 8, p. 26',
  },
  {
    id: 'd5',
    difficulty: 'Dificil',
    prompt: 'Ce gest simbolic face Vitoria la hanul lui moș Pricop înainte de a bea paharul de rachiu, după ce află că Nechifor a trecut pe acolo?',
    options: [
      { id: 'a', text: 'Leapădă o picătură din păhăruț pentru sufletul mortului înainte de a bea', isCorrect: true },
      { id: 'b', text: 'Pune o bancnotă de o sută de lei sub talpa paharului', isCorrect: false },
      { id: 'c', text: 'Sparge paharul verde de pragul vetrei', isCorrect: false },
      { id: 'd', text: 'Îi cere babei Dochia să citească în drojdia rachiului', isCorrect: false },
      { id: 'e', text: 'Refuză să bea și varsă tot rachiul în cenușa din horn', isCorrect: false },
    ],
    justification:
      'Auzind confirmarea de la moș Pricop, Vitoria șoptește „El a fost într-adevăr” și „lepădă o picătură din păhăruț înainte de a bea rachiul” — gest ritualic pentru cel trecut dincolo.',
    source: 'cap. 8, p. 28',
  },
  {
    id: 'd6',
    difficulty: 'Dificil',
    prompt: 'De ce nuntașii întâlniți la Cruci făceau nuntă în plin post (după calendarul oficial)?',
    options: [
      { id: 'a', text: 'Muntenii țineau cu „calendarul cel vechi”, refuzând schimbarea cu treisprezece zile a calendarului nou', isCorrect: true },
      { id: 'b', text: 'Primiseră dezlegare specială de la episcopul de la Piatra', isCorrect: false },
      { id: 'c', text: 'Nunta fusese amânată din pricina viscolului din ianuarie', isCorrect: false },
      { id: 'd', text: 'Preotul satului uitase data începerii Postului Mare', isCorrect: false },
      { id: 'e', text: 'Mireasa era din părțile Bucovinei și avea alt obicei', isCorrect: false },
    ],
    justification:
      'Nuntașii îi strigă Vitoriei că ei nu vor să fie mai bătrâni cu treisprezece zile și țin cu „călindarul cel vechi”, forțându-și și preotul să rămână în legea veche.',
    source: 'cap. 9, p. 29',
  },
  {
    id: 'd7',
    difficulty: 'Dificil',
    prompt: 'Ce gest al lui Nechifor Lipan la crâșma lui Dumitru Macovei (lângă Dorna) i-a rămas întipărit crâșmarului în amintire?',
    options: [
      { id: 'a', text: 'L-a poftit pe părintele Vasile să facă o cetanie și agheasmă ca să stropească turma de oi', isCorrect: true },
      { id: 'b', text: 'Înainte de a încăleca, a cerut o bucată de pâine și și-a hrănit cu mâna lui câinele', isCorrect: true },
      { id: 'c', text: 'A scris o scrisoare lungă către Vitoria și i-a lăsat-o crâșmarului s-o pună la poștă', isCorrect: false },
      { id: 'd', text: 'A jucat zaruri cu doi negustori veniți de la Galați', isCorrect: false },
      { id: 'e', text: 'Și-a cumpărat o căciulă nouă de astrahan de la prăvălia vecină', isCorrect: false },
    ],
    justification:
      'Dumitru Macovei relatează că omul cu căciula brumărie l-a chemat pe părintele Vasile să facă agheasmă pentru oi, iar la plecare a cerut o bucată de pâine ca să-și hrănească câinele cu mâna lui.',
    source: 'cap. 10, p. 33',
  },
  {
    id: 'd8',
    difficulty: 'Dificil',
    prompt: 'Cum se numesc soțiile celor doi ucigași din valea Doi Meri și ce intrigă stârnește cucoana Maria între ele?',
    options: [
      { id: 'a', text: 'Ileana (soția lui Bogza) și Gafița (soția lui Cutui)', isCorrect: true },
      { id: 'b', text: 'Cucoana Maria o ațâță pe Gafița spunându-i că Ileana ar bârfi-o pe seama vizitelor nocturne când Cutui e dus cu oile', isCorrect: true },
      { id: 'c', text: 'Catrina (soția lui Bogza) și Aglaia (soția lui Cutui)', isCorrect: false },
      { id: 'd', text: 'Melania și Dochia', isCorrect: false },
      { id: 'e', text: 'Le convinge să fugă împreună la Vatra Dornei cu marfa de brânză', isCorrect: false },
    ],
    justification:
      'Soția lui Calistrat Bogza este Ileana, iar a lui Ilie Cutui este Gafița; cucoana Maria o învrăjbește pe Gafița împotriva Ilenei tocmai pentru a le dezbina și a scoate adevărul la iveală.',
    source: 'cap. 11, p. 36, 42',
  },
  {
    id: 'd9',
    difficulty: 'Dificil',
    prompt: 'Ce argument folosește Vitoria față de subprefect și față de cei doi suspecți pentru a le semăna frica la Suha?',
    options: [
      { id: 'a', text: 'Susține insistent că la numărătoarea banilor de pe munte trebuie să fi fost de față un „martor” străin care a văzut paralele', isCorrect: true },
      { id: 'b', text: 'Îi spune lui Ilie Cutui, în anticameră, că domnul Bogza îl prepuiește pe el', isCorrect: true },
      { id: 'c', text: 'Le arată o chitanță semnată de Gheorghe Adamachi din Vatra Dornei', isCorrect: false },
      { id: 'd', text: 'Amenință că îi va lovi chiar ea cu baltagul sfințit al lui Gheorghiță', isCorrect: false },
      { id: 'e', text: 'Îl aduce pe domnul David ca martor ocular de la Crucea Talienilor', isCorrect: false },
    ],
    justification:
      'Vitoria inventează strategic ipoteza unui „martor” care ar fi văzut numărătoarea banilor pe munte (arătând că fără martor și fără chitanță vânzarea devine suspectă) și îi șoptește lui Cutui că Bogza ar da vina pe el.',
    source: 'cap. 13–14, p. 47–50',
  },
  {
    id: 'd10',
    difficulty: 'Dificil',
    prompt: 'Ce face Gheorghiță în noaptea în care rămâne singur să privegheze osemintele tatălui său în râpă?',
    options: [
      { id: 'a', text: 'Se înspăimântă de întuneric și de un presupus scâncet de dihanie, așa că se cațără sus la drum lângă cal și câine', isCorrect: true },
      { id: 'b', text: 'Coboară din nou în râpă cu felinarul adus de Vitoria de la biserică atunci când ea se întoarce cu domnu Toma', isCorrect: true },
      { id: 'c', text: 'Rămâne neclintit jos în prăpastie toată noaptea fără să urce la drum', isCorrect: false },
      { id: 'd', text: 'Aprinde un foc mare de brazi chiar lângă scheletul calului', isCorrect: false },
      { id: 'e', text: 'Încalecă și pleacă în sat după părintele Tudorache', isCorrect: false },
    ],
    justification:
      'Cuprins de o frică adâncă în pustietatea nopții, Gheorghiță urcă sus la drum lângă cal și câine, iar când sosește Vitoria cu domnul Toma, ea îl mustră și îi dă felinarul de la biserică să coboare din nou la căpătâiul mortului.',
    source: 'cap. 13, p. 45–46',
  },
  {
    id: 'd11',
    difficulty: 'Dificil',
    prompt: 'Prin ce mijloc „modern”, considerat aproape păcat de munteni, obține Vitoria aprobarea prefectului din Piatra pentru înmormântare?',
    options: [
      { id: 'a', text: 'Vorbește la telefon („printr-o sârmă”) din primăria de la Borca direct cu prefectul de la Piatra', isCorrect: true },
      { id: 'b', text: 'Trimite o telegramă scrisă de Neculaieș la poșta din Suha', isCorrect: false },
      { id: 'c', text: 'Îl plătește pe Gheorghiță să meargă cu trenul până la Piatra', isCorrect: false },
      { id: 'd', text: 'Obține semnătura starețului Visarion prin poșta de la Broșteni', isCorrect: false },
      { id: 'e', text: 'Merge călare până la Piatra într-o singură noapte', isCorrect: false },
    ],
    justification:
      'Vitoria îi mărturisește cucoanei Maria că a vorbit „printr-o sârmă” (la telefon) din primăria de la Borca cu domnul prefect de la Piatra, speriindu-se când i-a auzit glasul de departe.',
    source: 'cap. 14, p. 51–52',
  },
  {
    id: 'd12',
    difficulty: 'Dificil',
    prompt: 'Ce elemente și persoane rânduiește Vitoria pentru alaiul și slujba de înmormântare a lui Nechifor Lipan la Sabasa?',
    options: [
      { id: 'a', text: 'Trei preoți, trei oameni cu buciume și patru femei bocitoare (două din Borca și două din Sabasa)', isCorrect: true },
      { id: 'b', text: 'Suluri de pânză pentru datina podurilor, vinul pentru stropit și găina neagră dată peste groapă', isCorrect: true },
      { id: 'c', text: 'Lăutari din Tarcău și doisprezece călăreți cu pistoale', isCorrect: false },
      { id: 'd', text: 'O slujbă scurtă fără bocitoare și fără praznic, din pricina Postului Mare', isCorrect: false },
      { id: 'e', text: 'O năsălie trasă de cei doi căluți pagi ai ei', isCorrect: false },
    ],
    justification:
      'La înmormântare participă trei preoți, trei buciumași, patru bocitoare din Borca și Sabasa, un car cu boi împodobit cu cetină, o bătrână cu sulurile de pânză pentru poduri, vinul și găina neagră peste groapă.',
    source: 'cap. 14, p. 52',
  },
  {
    id: 'd13',
    difficulty: 'Dificil',
    prompt: 'Ce mâncăruri și băuturi se află pe masa de praznic din casa domnului Toma (fiind Postul Mare)?',
    options: [
      { id: 'a', text: 'Găluște de post, curechi prăjit cu oloi de cânepă și vin de Odobești', isCorrect: true },
      { id: 'b', text: 'Carne de miel friptă la grătar și păstrăvi afumați de la Tarcău', isCorrect: false },
      { id: 'c', text: 'Scrumbii, măsline și bere adusă de la Suha', isCorrect: false },
      { id: 'd', text: 'Mămăligă cu brânză de burduf și ouă fierte', isCorrect: false },
      { id: 'e', text: 'Vin de stafide de la Constantinopol și colaci cu miere', isCorrect: false },
    ],
    justification:
      'Fiind vremea Postului celui Mare, mesenii mănâncă găluște de post și curechi prăjit cu oloi de cânepă, bând vin de la Odobești — vin care îi plăcuse mai ales și lui Nechifor Lipan.',
    source: 'cap. 15, p. 54',
  },
  {
    id: 'd14',
    difficulty: 'Dificil',
    prompt: 'Potrivit reconstituirii făcute de Vitoria la praznic, ce rol a avut fiecare dintre cei doi ucigași în momentul crimei?',
    options: [
      { id: 'a', text: 'Unul (Cuțui) a grăbit călare pe pisc ca să stea de pază, iar celălalt (Bogza) a mers pe jos ducându-și calul de căpăstru în urma lui Lipan și l-a lovit cu baltagul', isCorrect: true },
      { id: 'b', text: 'Fapta s-a petrecut ziua, la asfințitul soarelui, nu noaptea', isCorrect: true },
      { id: 'c', text: 'Bogza a stat de pază la Crucea Talienilor, iar Cutui l-a lovit pe Nechifor la miezul nopții', isCorrect: false },
      { id: 'd', text: 'L-au atacat amândoi din față, cu pistoalele descărcate în piept', isCorrect: false },
      { id: 'e', text: 'I-au tăiat mai întâi frâul calului, apoi l-au aruncat pe Lipan de pe podul din Sabasa', isCorrect: false },
    ],
    justification:
      'Vitoria descrie exact: era vremea în asfințit; cel din deal (Cuțui) a făcut semn că nu e nimeni, iar cel de pe jos (Bogza) și-a tras baltagul de la subsuoara stângă, l-a lovit o singură dată pe la spate și l-a împins cu cal cu tot în râpă.',
    source: 'cap. 15, p. 55',
  },
  {
    id: 'd15',
    difficulty: 'Dificil',
    prompt: 'Cum reacționează Vitoria la ultima rugăminte a lui Calistrat Bogza, aflat pe moarte pe prispa domnului Toma?',
    options: [
      { id: 'a', text: 'Îi cere mai întâi preotului să-l facă pe rănit să mărturisească și motivul crimei („de ce”), apoi îi răspunde sec: „Dumnezeu să te ierte”', isCorrect: true },
      { id: 'b', text: 'Îl îmbrățișează plângând și îi promite că va avea grijă de Ileana', isCorrect: false },
      { id: 'c', text: 'Îl alungă pe preot ca să nu îi citească dezlegarea', isCorrect: false },
      { id: 'd', text: 'Îi cere lui Gheorghiță să îi mai dea o lovitură de baltag', isCorrect: false },
      { id: 'e', text: 'Îl roagă pe subprefect să îl elibereze pe Ilie Cuțui', isCorrect: false },
    ],
    justification:
      'Vitoria îi șoptește preotului să-l întrebe „și de ce” a făcut fapta (pentru oi), iar când muribundul îi cere iertare, ea îl privește neclintit și rostește doar: „Dumnezeu să te ierte”.',
    source: 'cap. 15, p. 56',
  },
  {
    id: 'd16',
    difficulty: 'Dificil',
    prompt: 'Care este itinerarul exact pe care și-l planifică Vitoria imediat după înmormântarea și demascarea ucigașilor?',
    options: [
      { id: 'a', text: 'Odihnă trei zile și primul parastas, apoi la Prut (Ștefănești) pentru recuperarea turmei de la Rarău', isCorrect: true },
      { id: 'b', text: 'Întoarcere la Sabasa pentru parastasul de 9 zile, drum la Jijia la baciul Alexa, apoi parastasul de 40 de zile cu Minodora și întoarcerea la Măgura', isCorrect: true },
      { id: 'c', text: 'Plecare imediată la Măgura fără să mai recupereze oile din Moldova', isCorrect: false },
      { id: 'd', text: 'Stabilire definitivă în Sabasa, în gospodăria lăsată de domnu Toma', isCorrect: false },
      { id: 'e', text: 'Proces la București împotriva familiei lui Calistrat Bogza', isCorrect: false },
    ],
    justification:
      'În finalul romanului, Vitoria trasează clar calendarul: trei zile de odihnă și primul parastas, drumul la Ștefănești pe Prut pentru turma de la Rarău, parastasul de 9 zile la Sabasa, drumul la Jijia la baciul Alexa, parastasul de 40 de zile (cu Minodora adusă de la Văratic) și revenirea la Măgura.',
    source: 'cap. 15, p. 56–57',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generează un test nou de 18 itemi (6 Ușor, 6 Mediu, 6 Dificil),
 * evitând pe cât posibil repetarea itemilor din sesiunea anterioară
 * și amestecând atât ordinea întrebărilor, cât și ordinea celor 5 variante.
 */
export function generateQuizTest(previousQuestionIds: string[] = []): GeneratedQuestion[] {
  const prevSet = new Set(previousQuestionIds);
  const difficulties: Difficulty[] = ['Ușor', 'Mediu', 'Dificil'];
  const selected: QuizQuestion[] = [];

  for (const diff of difficulties) {
    const pool = QUIZ_BANK.filter((q) => q.difficulty === diff);
    const fresh = shuffleArray(pool.filter((q) => !prevSet.has(q.id)));
    const reused = shuffleArray(pool.filter((q) => prevSet.has(q.id)));
    const combined = [...fresh, ...reused].slice(0, 6);
    selected.push(...combined);
  }

  const orderedQuestions = shuffleArray(selected);

  return orderedQuestions.map((q) => {
    const shuffledOptions: QuizOption[] = shuffleArray(q.options);
    const correctCount = shuffledOptions.filter((o) => o.isCorrect).length;
    return {
      ...q,
      options: shuffledOptions,
      correctCount,
    };
  });
}
