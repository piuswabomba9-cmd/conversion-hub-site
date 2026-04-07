import { Service, CaseStudy, BlogPost, TeamMember } from '../types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'AI Strategy & Integration',
    description: 'Empowering organizations to leverage artificial intelligence for strategic advantage and operational efficiency.',
    icon: 'Search',
    price: 'Strategic Consulting',
    features: ['AI Readiness Assessment', 'Implementation Roadmap', 'Ethics & Compliance', 'Model Selection']
  },
  {
    id: '2',
    title: 'Management Excellence',
    description: 'Elevating leadership and organizational management through data-driven insights and international best practices.',
    icon: 'MousePointerClick',
    price: 'Management Excellence',
    features: ['Organizational Design', 'Leadership Coaching', 'Performance Metrics', 'Strategic Planning']
  },
  {
    id: '3',
    title: 'Capacity Building',
    description: 'Developing the next generation of AI and management talent through specialized training and workshops.',
    icon: 'Share2',
    price: 'Skill Development',
    features: ['Technical Workshops', 'Management Seminars', 'Certification Programs', 'Custom Training']
  },
  {
    id: '4',
    title: 'Research & Policy',
    description: 'Informing the future of AI and management in Kenya through rigorous research and evidence-based policy frameworks.',
    icon: 'PenTool',
    price: 'Insight & Advocacy',
    features: ['Whitepapers', 'Policy Advising', 'Market Research', 'Sector Analysis']
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    client: 'National Tech Initiative',
    title: 'Kenya AI Readiness Framework',
    description: 'KMIAC developed a comprehensive framework for AI adoption across government sectors, improving service delivery efficiency.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/case-study-roi-image-62407348-1775537184240.webp',
    metrics: [
      {
        label: 'Policy Impact',
        value: '85%',
        growth: 45,
        chartData: [
          { name: 'Month 1', value: 400 },
          { name: 'Month 2', value: 600 },
          { name: 'Month 3', value: 900 },
          { name: 'Month 4', value: 1500 },
          { name: 'Month 5', value: 2100 },
          { name: 'Month 6', value: 2400 }
        ]
      }
    ]
  },
  {
    id: '2',
    client: 'Industrial Hub Kenya',
    title: 'Management Optimization Program',
    description: 'Transforming industrial management through AI-driven predictive maintenance and leadership training programs.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/blog-post-cover---social-media-72a35c08-1775537184516.webp',
    metrics: [
      {
        label: 'Operational Efficiency',
        value: '32%',
        growth: 120,
        chartData: [
          { name: 'Week 1', value: 1000 },
          { name: 'Week 4', value: 8000 },
          { name: 'Week 8', value: 25000 },
          { name: 'Week 12', value: 52400 }
        ]
      }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of AI in Kenyan Management',
    excerpt: 'How local organizations are successfully blending traditional management with artificial intelligence.',
    date: 'March 15, 2024',
    author: 'Sarah Jenkins',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/blog-post-cover---seo-44bef6be-1775537184531.webp',
    category: 'AI'
  },
  {
    id: '2',
    title: 'Strategic Leadership in the Age of Automation',
    excerpt: 'Why emotional intelligence remains the most critical skill for managers in an AI-driven world.',
    date: 'March 10, 2024',
    author: 'Mark Peterson',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/blog-post-cover---social-media-72a35c08-1775537184516.webp',
    category: 'Management'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'pius',
    name: 'Pius Wabomba Wanjala',
    role: 'Founder & CEO',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/pius-wanjala-ceo-1bf75935-1775537767657.webp',
    bio: 'Visionary leader with a passion for digital transformation and scaling African businesses through AI and strategic management.',
    socials: [{ platform: 'linkedin', url: '#' }]
  },
  {
    id: 'adisa',
    name: 'Adisa Walucho',
    role: 'Marketing Director',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/adisa-walucho-marketing-director-de72ab5d-1775537767708.webp',
    bio: 'Expert strategist specializing in brand growth, market entry, and creative digital campaigns for AI-driven initiatives.',
    socials: [{ platform: 'linkedin', url: '#' }]
  },
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Chief Strategy Officer',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/team-member-1-portrait-40fa0620-1775537183638.webp',
    bio: '15+ years of strategic experience helping global organizations navigate technological shifts.',
    socials: [{ platform: 'linkedin', url: '#' }]
  },
  {
    id: '2',
    name: 'Mark Peterson',
    role: 'Head of Growth',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/team-member-2-portrait-e93d5099-1775537183833.webp',
    bio: 'Data-driven expert focused on scaling institutional impact and AI adoption.',
    socials: [{ platform: 'twitter', url: '#' }]
  }
];