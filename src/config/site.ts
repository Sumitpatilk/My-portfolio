import type { NavItem, SocialLink } from '../types'

const EXPERIENCE_DURATION = '11 Months'

export const SITE_CONFIG = {
  name: 'Sumit Patil',
  githubUsername: 'Sumitpatilk',
  brand: 'SUMIT.PATIL',
  role: 'React Frontend Developer | DevOps Engineer',
  experienceDuration: EXPERIENCE_DURATION,
  experienceSummary: `${EXPERIENCE_DURATION} of professional experience in React.js development and hands-on project experience in Python, FastAPI, Docker, and cloud infrastructure.`,
  tagline:
    'Building responsive React & TypeScript interfaces backed by Python, FastAPI, Docker, Kubernetes, and AWS.',
  location: 'Pune, Maharashtra, India',
  avatarUrl: './images/sumit-patil.webp',
  publicReposCount: 22,
  email: 'sumitspatil212@gmail.com',
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Sumitpatilk',
    handle: 'github.com/Sumitpatilk',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sumit-patil-0311151b3/',
    handle: 'linkedin.com/in/sumit-patil-0311151b3',
  },
]
