export interface MenuItem {
  id: string;
  name: string;
  category: 'espresso' | 'filter' | 'signature' | 'cold-brew';
  price: number;
  description: string;
  origin: string;
  intensity: number; // 1-5 scale
  notes: string[];
  image: string; // fallback high quality image
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  content: string;
  badge: string;
  image: string;
  align: 'left' | 'right';
}

export interface ExperienceScene {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  stat?: {
    value: string;
    label: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface ReservationParams {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
  selectedExperience?: string;
}
