import type { SkillCategory, SkillItem } from '../types'

export interface SkillCategoryInfo {
  id: SkillCategory
  shortLabel: string
  contextLabel: string
  tagline: string
  highlights: string[]
  accent: {
    border: string
    glow: string
    badge: string
    iconBg: string
    text: string
    activeCard: string
  }
}

export const SKILL_CATEGORIES: SkillCategoryInfo[] = [
  {
    id: 'Frontend & Languages',
    shortLabel: 'Frontend',
    contextLabel: 'Core Professional Stack',
    tagline: 'Daily frontend engineering with React.js, TypeScript, and responsive UI',
    highlights: ['React.js', 'TypeScript', 'JavaScript'],
    accent: {
      border: 'border-cyan-400/35',
      glow: 'bg-cyan-500/15',
      badge: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
      iconBg: 'border-cyan-400/30 bg-cyan-400/15 text-cyan-300',
      text: 'text-cyan-300',
      activeCard:
        'border-cyan-400/60 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,0.16)]',
    },
  },
  {
    id: 'Backend & APIs',
    shortLabel: 'Backend',
    contextLabel: 'Project Experience',
    tagline: 'Hands-on personal projects with Python, FastAPI, SQL, and WebSockets',
    highlights: ['Python', 'FastAPI', 'PostgreSQL'],
    accent: {
      border: 'border-indigo-400/35',
      glow: 'bg-indigo-500/15',
      badge: 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300',
      iconBg: 'border-indigo-400/30 bg-indigo-400/15 text-indigo-300',
      text: 'text-indigo-300',
      activeCard:
        'border-indigo-400/60 bg-indigo-400/10 shadow-[0_0_30px_rgba(129,140,248,0.16)]',
    },
  },
  {
    id: 'DevOps & Cloud',
    shortLabel: 'DevOps & Cloud',
    contextLabel: 'Project Exploration',
    tagline: 'Containers, Linux, CI/CD, and cloud infrastructure explored in projects',
    highlights: ['AWS', 'Docker', 'Kubernetes'],
    accent: {
      border: 'border-sky-400/35',
      glow: 'bg-sky-500/15',
      badge: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
      iconBg: 'border-sky-400/30 bg-sky-400/15 text-sky-300',
      text: 'text-sky-300',
      activeCard:
        'border-sky-400/60 bg-sky-400/10 shadow-[0_0_30px_rgba(56,189,248,0.16)]',
    },
  },
  {
    id: 'Security & Monitoring',
    shortLabel: 'Security & Monitoring',
    contextLabel: 'Project Exploration',
    tagline: 'Observability, auth fundamentals, and container practices from projects',
    highlights: ['Prometheus', 'Grafana', 'IAM Security'],
    accent: {
      border: 'border-emerald-400/35',
      glow: 'bg-emerald-500/15',
      badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
      iconBg: 'border-emerald-400/30 bg-emerald-400/15 text-emerald-300',
      text: 'text-emerald-300',
      activeCard:
        'border-emerald-400/60 bg-emerald-400/10 shadow-[0_0_30px_rgba(52,211,153,0.16)]',
    },
  },
  {
    id: 'Developer Tools & Workflow',
    shortLabel: 'Tools & Workflow',
    contextLabel: 'Daily Workflow',
    tagline: 'Version control, API testing, AI-assisted coding & quality checks',
    highlights: ['Git', 'GitHub', 'VS Code'],
    accent: {
      border: 'border-amber-400/35',
      glow: 'bg-amber-500/15',
      badge: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
      iconBg: 'border-amber-400/30 bg-amber-400/15 text-amber-300',
      text: 'text-amber-300',
      activeCard:
        'border-amber-400/60 bg-amber-400/10 shadow-[0_0_30px_rgba(251,191,36,0.14)]',
    },
  },
]

export const TECHNICAL_ARSENAL_SKILLS: SkillItem[] = [
  // 1. FRONTEND & LANGUAGES
  {
    name: 'HTML5',
    category: 'Frontend & Languages',
    iconName: 'layout',
    description: 'Semantic markup and accessible document structure.',
  },
  {
    name: 'CSS3',
    category: 'Frontend & Languages',
    iconName: 'palette',
    description: 'Modern layouts with Flexbox, Grid, and custom transitions.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend & Languages',
    iconName: 'braces',
    description: 'ES6+ interactive browser logic and asynchronous flows.',
  },
  {
    name: 'TypeScript',
    category: 'Frontend & Languages',
    iconName: 'file-code',
    description: 'Type-safe frontend components and API data contracts.',
  },
  {
    name: 'React.js',
    category: 'Frontend & Languages',
    iconName: 'atom',
    description: 'Reusable component architecture for responsive web apps.',
  },
  {
    name: 'Vite',
    category: 'Frontend & Languages',
    iconName: 'sparkles',
    description: 'Fast HMR development server and optimized production builds.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & Languages',
    iconName: 'palette',
    description: 'Utility-first styling for consistent dark-theme UIs.',
  },
  {
    name: 'React Hooks',
    category: 'Frontend & Languages',
    iconName: 'code-2',
    description: 'Managing component state, lifecycle effects, and custom hooks.',
  },
  {
    name: 'Context API',
    category: 'Frontend & Languages',
    iconName: 'layers',
    description: 'Lightweight shared state across nested React components.',
  },
  {
    name: 'Responsive Design',
    category: 'Frontend & Languages',
    iconName: 'layout',
    description: 'Mobile-first interfaces adapting cleanly across viewports.',
  },

  // 2. BACKEND & APIs
  {
    name: 'Python',
    category: 'Backend & APIs',
    iconName: 'terminal',
    description: 'Backend services, automation scripts, and tooling.',
  },
  {
    name: 'FastAPI',
    category: 'Backend & APIs',
    iconName: 'zap',
    description: 'High-performance Python APIs with automatic OpenAPI docs.',
  },
  {
    name: 'REST APIs',
    category: 'Backend & APIs',
    iconName: 'plug',
    description: 'Structured HTTP endpoints with clean status codes and schemas.',
  },
  {
    name: 'SQLAlchemy',
    category: 'Backend & APIs',
    iconName: 'database',
    description: 'Python ORM modeling and relational database queries.',
  },
  {
    name: 'Pydantic',
    category: 'Backend & APIs',
    iconName: 'braces',
    description: 'Runtime data validation and settings management in Python.',
  },
  {
    name: 'PostgreSQL',
    category: 'Backend & APIs',
    iconName: 'database',
    description: 'Relational database storage for containerized web apps.',
  },
  {
    name: 'SQLite',
    category: 'Backend & APIs',
    iconName: 'database',
    description: 'Lightweight embedded SQL database for local and rapid builds.',
  },
  {
    name: 'JWT Authentication',
    category: 'Backend & APIs',
    iconName: 'key-round',
    description: 'Stateless token-based user authentication flows.',
  },
  {
    name: 'WebSockets',
    category: 'Backend & APIs',
    iconName: 'radio',
    description: 'Bi-directional real-time updates between server and client.',
  },
  {
    name: 'Uvicorn',
    category: 'Backend & APIs',
    iconName: 'zap',
    description: 'ASGI server for running async FastAPI applications.',
  },
  {
    name: 'HTTPX',
    category: 'Backend & APIs',
    iconName: 'arrow-left-right',
    description: 'Async-capable HTTP client for external service integration.',
  },
  {
    name: 'Async Programming',
    category: 'Backend & APIs',
    iconName: 'cpu',
    description: 'Non-blocking I/O with async/await for concurrent workloads.',
  },

  // 3. DEVOPS & CLOUD
  {
    name: 'AWS',
    category: 'DevOps & Cloud',
    iconName: 'cloud',
    description: 'Cloud infrastructure hosting, networking, and compute.',
  },
  {
    name: 'EC2',
    category: 'DevOps & Cloud',
    iconName: 'server',
    description: 'Virtual compute instances for Linux workloads and services.',
  },
  {
    name: 'EKS',
    category: 'DevOps & Cloud',
    iconName: 'cloud',
    description: 'Managed Kubernetes clusters on AWS for production workloads.',
  },
  {
    name: 'ECR',
    category: 'DevOps & Cloud',
    iconName: 'package',
    description: 'Private container image registry integrated with AWS.',
  },
  {
    name: 'IAM',
    category: 'DevOps & Cloud',
    iconName: 'shield-check',
    description: 'Role and policy management for AWS resource access.',
  },
  {
    name: 'VPC',
    category: 'DevOps & Cloud',
    iconName: 'network',
    description: 'Isolated cloud networking with subnets, routes, and gateways.',
  },
  {
    name: 'IRSA',
    category: 'DevOps & Cloud',
    iconName: 'shield-check',
    description: 'IAM Roles for Service Accounts securing EKS pod permissions.',
  },
  {
    name: 'Docker',
    category: 'DevOps & Cloud',
    iconName: 'container',
    description: 'Multi-stage container builds for portable app packaging.',
  },
  {
    name: 'Docker Compose',
    category: 'DevOps & Cloud',
    iconName: 'container',
    description: 'Multi-container local orchestration with health checks.',
  },
  {
    name: 'Kubernetes',
    category: 'DevOps & Cloud',
    iconName: 'boxes',
    description: 'Declarative container scheduling, scaling, and service discovery.',
  },
  {
    name: 'NGINX',
    category: 'DevOps & Cloud',
    iconName: 'globe',
    description: 'Reverse proxy, static file serving, and traffic routing.',
  },
  {
    name: 'GitHub Actions',
    category: 'DevOps & Cloud',
    iconName: 'workflow',
    description: 'Automated build, lint, and deployment workflows on push.',
  },
  {
    name: 'CI/CD',
    category: 'DevOps & Cloud',
    iconName: 'refresh-cw',
    description: 'Continuous integration and automated delivery pipelines.',
  },
  {
    name: 'Linux',
    category: 'DevOps & Cloud',
    iconName: 'terminal',
    description: 'Server administration, shell scripting, and process debugging.',
  },
  {
    name: 'Helm',
    category: 'DevOps & Cloud',
    iconName: 'package',
    description: 'Templated Kubernetes package charts and release management.',
  },
  {
    name: 'Route 53',
    category: 'DevOps & Cloud',
    iconName: 'radio',
    description: 'Cloud DNS routing and domain record management on AWS.',
  },
  {
    name: 'TLS/HTTPS',
    category: 'DevOps & Cloud',
    iconName: 'lock',
    description: 'Encrypted web transport and SSL certificate configuration.',
  },
  {
    name: 'HPA',
    category: 'DevOps & Cloud',
    iconName: 'gauge',
    description: 'Horizontal Pod Autoscaling based on cluster resource metrics.',
  },
  {
    name: 'RBAC',
    category: 'DevOps & Cloud',
    iconName: 'shield-check',
    description: 'Role-Based Access Control inside Kubernetes clusters.',
  },

  // 4. SECURITY & MONITORING
  {
    name: 'Prometheus',
    category: 'Security & Monitoring',
    iconName: 'activity',
    description: 'Time-series metrics scraping for clusters and services.',
  },
  {
    name: 'Grafana',
    category: 'Security & Monitoring',
    iconName: 'bar-chart-3',
    description: 'Visualizing infrastructure and application telemetry.',
  },
  {
    name: 'AWS CloudWatch',
    category: 'Security & Monitoring',
    iconName: 'eye',
    description: 'Centralized AWS logs, metrics, and operational alarms.',
  },
  {
    name: 'Application Logging',
    category: 'Security & Monitoring',
    iconName: 'file-text',
    description: 'Structured logs for faster incident triage and debugging.',
  },
  {
    name: 'IAM Security',
    category: 'Security & Monitoring',
    iconName: 'shield-alert',
    description: 'Applying least-privilege access policies across cloud roles.',
  },
  {
    name: 'Container Security',
    category: 'Security & Monitoring',
    iconName: 'shield-check',
    description: 'Slim base images, non-root users, and clean dependencies.',
  },
  {
    name: 'Authentication',
    category: 'Security & Monitoring',
    iconName: 'key-round',
    description: 'Verifying user identity securely across API boundaries.',
  },
  {
    name: 'Authorization',
    category: 'Security & Monitoring',
    iconName: 'lock',
    description: 'Enforcing role and permission checks on protected routes.',
  },
  {
    name: 'Argon2',
    category: 'Security & Monitoring',
    iconName: 'lock',
    description: 'Modern memory-hard password hashing for credential safety.',
  },
  {
    name: 'DevSecOps Fundamentals',
    category: 'Security & Monitoring',
    iconName: 'shield-check',
    description: 'Integrating security checks early in build and deploy pipelines.',
  },

  // 5. DEVELOPER TOOLS & WORKFLOW
  {
    name: 'Git',
    category: 'Developer Tools & Workflow',
    iconName: 'git-branch',
    description: 'Branching, rebasing, and clean commit history management.',
  },
  {
    name: 'GitHub',
    category: 'Developer Tools & Workflow',
    iconName: 'workflow',
    description: 'Repository hosting, pull requests, and issue tracking.',
  },
  {
    name: 'VS Code',
    category: 'Developer Tools & Workflow',
    iconName: 'code-2',
    description: 'Primary code editor with TypeScript, Docker, and Git tooling.',
  },
  {
    name: 'Google Antigravity',
    category: 'Developer Tools & Workflow',
    iconName: 'sparkles',
    description: 'Agentic AI development workflow for rapid architecture & builds.',
  },
  {
    name: 'Postman',
    category: 'Developer Tools & Workflow',
    iconName: 'send',
    description: 'API endpoint testing, request collections, and debugging.',
  },
  {
    name: 'Linux Terminal',
    category: 'Developer Tools & Workflow',
    iconName: 'terminal',
    description: 'CLI productivity for builds, containers, and remote servers.',
  },
  {
    name: 'npm',
    category: 'Developer Tools & Workflow',
    iconName: 'package',
    description: 'JavaScript/TypeScript dependency and script management.',
  },
  {
    name: 'uv',
    category: 'Developer Tools & Workflow',
    iconName: 'zap',
    description: 'Fast Python package and virtual environment management.',
  },
  {
    name: 'pytest',
    category: 'Developer Tools & Workflow',
    iconName: 'bug',
    description: 'Automated unit and API integration testing in Python.',
  },
  {
    name: 'ESLint',
    category: 'Developer Tools & Workflow',
    iconName: 'wrench',
    description: 'Static code analysis enforcing React and TypeScript quality.',
  },
]
