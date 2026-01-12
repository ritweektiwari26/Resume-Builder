
import { Job } from './types';

export const INITIAL_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'TechFlow',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$140k - $180k',
    category: 'Engineering',
    description: 'Looking for a React expert to build our next-gen dashboard. Experience with TypeScript and Tailwind CSS is a must.',
    postedDate: '2024-05-15',
    logo: 'https://picsum.photos/seed/tech/100/100'
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'CreativePulse',
    location: 'Remote',
    type: 'Contract',
    salary: '$90k - $120k',
    category: 'Design',
    description: 'Help us define the future of creative collaboration. Must have a strong portfolio showcasing UX/UI skills.',
    postedDate: '2024-05-14',
    logo: 'https://picsum.photos/seed/creative/100/100'
  },
  {
    id: '3',
    title: 'Marketing Specialist',
    company: 'GrowthLoop',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$70k - $95k',
    category: 'Marketing',
    description: 'Drive user acquisition through data-driven campaigns. Experience with SEO and SEM is required.',
    postedDate: '2024-05-12',
    logo: 'https://picsum.photos/seed/growth/100/100'
  },
  {
    id: '4',
    title: 'AI Research Scientist',
    company: 'DeepMinded',
    location: 'London, UK',
    type: 'Full-time',
    salary: '£120k - £160k',
    category: 'Data Science',
    description: 'Innovate on LLMs and generative models. PhD in Computer Science or related field preferred.',
    postedDate: '2024-05-10',
    logo: 'https://picsum.photos/seed/ai/100/100'
  }
];

export const CATEGORIES = [
  'Engineering',
  'Design',
  'Marketing',
  'Data Science',
  'Sales',
  'Customer Success',
  'Product Management'
];
