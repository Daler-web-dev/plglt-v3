
export type Language = 'EN' | 'RU';

export interface Course {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  longDescription: Record<Language, string>;
  category: 'General' | 'Exam' | 'Business' | 'Kids';
  level: string;
  duration: string;
  price: string;
  image: string;
  features: Record<Language, string[]>;
}

export interface Benefit {
  id: number;
  icon: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface Review {
  id: number;
  name: string;
  role: Record<Language, string>;
  text: Record<Language, string>;
  avatar: string;
}
