export type MainSectionId =
  | 'home'
  | 'introducere'
  | 'actiune'
  | 'personaje'
  | 'analiza'
  | 'opinii-critice'
  | 'teste-grila'
  | 'jocuri'
  | 'dictionar';

export interface CharacterProfile {
  id: string;
  name: string;
  category: string;
  roleSummary: string;
  keyMoment: string;
}

export type AnalysisSubId =
  | 'realism-teorie'
  | 'incadrare-curent'
  | 'structura'
  | 'tema'
  | 'instanta-narativa'
  | 'titlul'
  | 'vitoria-lipan'
  | 'gheorghita'
  | 'conflictul'
  | 'modalitati-caracterizare'
  | 'limbaj'
  | 'relatia-personaje';

export type GameSubId = 'baltag' | 'turma' | 'perechi' | 'cuvinte';

export interface AnalysisSubButton {
  id: AnalysisSubId;
  label: string;
  shortDesc: string;
}

export interface ContentBlock {
  heading?: string;
  paragraphs: string[];
  media?: {
    src: string;
    alt: string;
    caption?: string;
  };
  quote?: {
    text: string;
    source?: string;
  };
  bullets?: {
    title: string;
    text: string;
    quote?: string;
  }[];
}

export interface AnalysisSectionData {
  id: AnalysisSubId;
  title: string;
  subtitle: string;
  blocks: ContentBlock[];
}

export interface ActionStage {
  id: string;
  chapters: string;
  place: string;
  title: string;
  summary: string;
  keyDetail: string;
}

export interface CriticOpinion {
  id: string;
  critic: string;
  era: 'veche' | 'noua';
  eraLabel: string;
  work: string;
  thesis: string;
  summary: string;
  keyQuote?: string;
}

export type Difficulty = 'Ușor' | 'Mediu' | 'Dificil';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  options: QuizOption[];
  justification: string;
  source: string; // Exclusively novel chapter + page number (e.g., "Capitolul 10, p. 30–31")
}

export interface GeneratedQuestion extends Omit<QuizQuestion, 'options'> {
  options: QuizOption[]; // shuffled 5 options
  correctCount: number; // 1 or 2
}

export interface QuestionResult {
  questionId: string;
  selectedOptionIds: string[];
  earnedPoints: number;
  maxPoints: number;
  status: 'correct' | 'partial' | 'wrong';
}
