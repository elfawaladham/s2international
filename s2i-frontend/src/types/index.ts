export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  year: string;
  location: string;
  scope: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  experience: string;
  credentials: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  company: string;
  message: string;
}