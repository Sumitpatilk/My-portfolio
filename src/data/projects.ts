import type { ProjectItem } from '../types'

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'krikbuzz-live',
    title: 'Krikbuzz Live',
    subtitle: 'AI-Powered Live Cricket Match Centre',
    description:
      'AI-powered live cricket match centre with ball-by-ball updates, WebSocket communication, match analytics, predictions, and fan interaction.',
    techStack: ['React', 'TypeScript', 'FastAPI', 'SQLite', 'WebSockets'],
    githubUrl: 'https://github.com/Sumitpatilk/krikbuzz-live',
    liveUrl: 'https://krikbuzz-live-lovat.vercel.app',
    category: 'AI & Frontend',
  },
  {
    id: 'opspilot-ai-devops-incident-assistant',
    title: 'OpsPilot – AI DevOps Incident Assistant',
    subtitle: 'AI-Assisted DevOps Incident Investigation Platform',
    description:
      'AI-assisted DevOps incident investigation platform with Kubernetes incident analysis, incident memory, and troubleshooting workflows.',
    techStack: ['Python', 'FastAPI', 'SQLite', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/Sumitpatilk/ai-devops-incident-assistant',
    category: 'DevOps & Cloud',
  },
  {
    id: 'uptime-monitor',
    title: 'Uptime Monitor',
    subtitle: 'Website and API Monitoring Platform',
    description:
      'Website and API monitoring platform built for automated endpoint health checks, database persistence, migrations, and containerized execution.',
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'HTTPX',
      'Pytest',
      'Docker Compose',
    ],
    githubUrl: 'https://github.com/Sumitpatilk/uptime-monitor',
    category: 'DevOps & Cloud',
  },
  {
    id: 'libraryhub',
    title: 'LibraryHub',
    subtitle: 'DevOps and Infrastructure Project',
    description:
      'Containerized 3-tier book library application focused on multi-container orchestration, reverse-proxy routing, Linux runtime, and CI workflows.',
    techStack: [
      'Docker',
      'Docker Compose',
      'NGINX',
      'Linux',
      'GitHub Actions',
      'React',
      'PostgreSQL',
    ],
    githubUrl: 'https://github.com/Sumitpatilk/3_tier_app',
    category: 'Full-Stack',
  },
  {
    id: 'production-grade-kubernetes-platform',
    title: 'Production-Grade Kubernetes Platform',
    subtitle: 'AWS EKS Infrastructure Project (Work in Progress)',
    description:
      'AWS-based Kubernetes infrastructure project organized around Terraform EKS provisioning and TLS/ClusterIssuer ingress manifests.',
    techStack: [
      'AWS',
      'Terraform',
      'EKS',
      'ECR',
      'IAM',
      'Docker',
      'Kubernetes',
      'Helm',
      'Prometheus',
      'Grafana',
    ],
    githubUrl:
      'https://github.com/Sumitpatilk/Production-Grade-Kubernetes-Platform',
    statusNote:
      'Work in progress: repository currently includes Terraform EKS and TLS/ClusterIssuer manifests; full Helm/Prometheus/Grafana observability and production hardening remain ongoing.',
    category: 'DevOps & Cloud',
  },
]
