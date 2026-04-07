export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  features: string[];
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  description: string;
  image: string;
  metrics: {
    label: string;
    value: string;
    growth: number;
    chartData: { name: string; value: number }[];
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: { platform: 'linkedin' | 'twitter'; url: string }[];
}