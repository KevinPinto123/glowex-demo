export interface FODAQuestion {
  id: string;
  category: 'fortalezas' | 'debilidades' | 'oportunidades' | 'amenazas';
  question: string;
  type: 'single' | 'multiple';
  options: string[];
}

export interface FODAProfile {
  userId: string;
  fortalezas: string[];
  debilidades: string[];
  oportunidades: string[];
  amenazas: string[];
  categories: Record<string, number>;
}

export interface MentorMatch {
  mentorId: string;
  name: string;
  specialty: string;
  score: number;
  reason: string;
  avatar: string;
}
