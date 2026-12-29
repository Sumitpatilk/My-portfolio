import type { ProjectItem } from '../types'

export const PROJECTS: ProjectItem[] = [
  {
    id: 'krikbuzz-live',
    title: 'Krikbuzz Live',
    subtitle: 'AI-Powered Live Cricket Match Centre',
    description:
      'An AI-powered live cricket match centre delivering interactive match insights, scorecards, and responsive TypeScript + React UI.',
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI'],
    githubUrl: 'https://github.com/Sumitpatilk/krikbuzz-live',
    liveUrl: 'https://krikbuzz-live-lovat.vercel.app',
    category: 'AI & Frontend',
  },
  {
    id: 'ai-devops-incident-assistant',
    title: 'AI DevOps Incident Assistant',
    subtitle: 'AI-Powered Incident Investigation Platform',
    description:
      'An AI-powered DevOps incident analysis and troubleshooting assistant built to streamline log investigation and root-cause workflows.',
    techStack: ['Python', 'FastAPI', 'React', 'Docker'],
    githubUrl: 'https://github.com/Sumitpatilk/ai-devops-incident-assistant',
    category: 'DevOps & Cloud',
  },
  {
    id: 'production-grade-kubernetes-platform',
    title: 'Production-Grade Kubernetes Platform',
    subtitle: 'AWS EKS Infrastructure Project',
    description:
      'An AWS EKS infrastructure project focused on containerized workloads, Terraform/HCL provisioning, automated CI/CD, and Nginx routing.',
    techStack: ['Kubernetes', 'AWS', 'Docker', 'GitHub Actions', 'Nginx', 'Linux'],
    githubUrl: 'https://github.com/Sumitpatilk/Production-Grade-Kubernetes-Platform',
    category: 'DevOps & Cloud',
  },
  {
    id: 'libraryhub',
    title: 'LibraryHub (3-Tier Book Library App)',
    subtitle: 'Containerized 3-Tier Library Management App',
    description:
      'A 3-tier containerized book library management application (React + Express + PostgreSQL) built with Docker Compose, health checks, and multi-stage builds.',
    techStack: ['React', 'TypeScript', 'Docker', 'Git'],
    githubUrl: 'https://github.com/Sumitpatilk/3_tier_app',
    category: 'Full-Stack',
  },
  {
    id: 'uptime-monitor',
    title: 'Uptime Monitor',
    subtitle: 'Service Availability & Health Checker',
    description:
      'A Python-based uptime monitoring tool designed to track endpoint availability and service health.',
    techStack: ['Python', 'Linux', 'Git'],
    githubUrl: 'https://github.com/Sumitpatilk/uptime-monitor',
    category: 'DevOps & Cloud',
  },
  {
    id: 'lms-project',
    title: 'LMS Management',
    subtitle: 'Learning Management System',
    description:
      'A TypeScript-powered Learning Management System featuring structured course and user management workflows.',
    techStack: ['TypeScript', 'React', 'Git'],
    githubUrl: 'https://github.com/Sumitpatilk/LMS-Project',
    category: 'Full-Stack',
  },
]
