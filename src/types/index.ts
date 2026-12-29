export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
  href: `#${SectionId}`
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export type SkillCategory =
  | 'Frontend & Languages'
  | 'Backend & APIs'
  | 'DevOps & Cloud'
  | 'Security & Monitoring'
  | 'Developer Tools & Workflow'

export type SkillIconName =
  | 'activity'
  | 'arrow-left-right'
  | 'atom'
  | 'bar-chart-3'
  | 'boxes'
  | 'braces'
  | 'bug'
  | 'cloud'
  | 'code-2'
  | 'container'
  | 'cpu'
  | 'database'
  | 'eye'
  | 'file-code'
  | 'file-text'
  | 'gauge'
  | 'git-branch'
  | 'globe'
  | 'hard-drive'
  | 'key-round'
  | 'layers'
  | 'layout'
  | 'lock'
  | 'network'
  | 'package'
  | 'palette'
  | 'plug'
  | 'radio'
  | 'refresh-cw'
  | 'send'
  | 'server'
  | 'shield-alert'
  | 'shield-check'
  | 'sparkles'
  | 'terminal'
  | 'workflow'
  | 'wrench'
  | 'zap'

export interface SkillItem {
  name: string
  category: SkillCategory
  iconName: SkillIconName
  description: string
}

export type ProjectCategory = 'All' | 'AI & Frontend' | 'DevOps & Cloud' | 'Full-Stack'

export interface ExperienceItem {
  id: string
  company: string
  role: string
  duration: string
  periodPlaceholder: string
  location: string
  summary: string
  responsibilities: string[]
  technologies: string[]
}

export interface EducationItem {
  id: string
  degree: string
  college: string
  location: string
  duration: string
  cgpa: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  statusNote?: string
  category: Exclude<ProjectCategory, 'All'>
}
