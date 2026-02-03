
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Course {
  id: string;
  title: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  outcome: string;
  duration: string;
  image: string;
  price: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  image: string;
}
