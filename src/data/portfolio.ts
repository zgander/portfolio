export type ExperienceItem = {
  role: string
  company: string
  period: string
  description: string
  tags: string[]
}

export type SkillGroup = {
  name: string
  skills: string[]
}

export type ProjectItem = {
  name: string
  summary: string
  details: string
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: '[POSITION / ROLE]',
    company: '[COMPANY NAME]',
    period: '[START DATE] — [END DATE]',
    description: '[Add a short description of your work and contributions.]',
    tags: ['[TECHNOLOGY]', '[TOOL]'],
  },
  {
    role: '[POSITION / ROLE]',
    company: '[COMPANY NAME]',
    period: '[START DATE] — [END DATE]',
    description: '[Add a short description of your work and contributions.]',
    tags: ['[TECHNOLOGY]', '[TOOL]'],
  },
]

export const skills: SkillGroup[] = [
  { name: 'Programming Languages', skills: ['[Language]', '[Language]', '[Language]'] },
  { name: 'Frameworks & Libraries', skills: ['[Framework]', '[Library]'] },
  { name: 'Databases', skills: ['[Database]', '[Database]'] },
  { name: 'Developer Tools', skills: ['[Tool]', '[Tool]', '[Tool]'] },
  { name: 'AI Fundamentals', skills: ['[Skill]', '[Skill]'] },
]

export const education = {
  institution: '[INSTITUTION]',
  degree: '[Degree / Program]',
  period: '[START YEAR] — [END YEAR]',
  details: ['[Field of Study]', '[Optional detail]'],
}

export const projects: ProjectItem[] = [1, 2, 3].map(() => ({
  name: '[PROJECT NAME]',
  summary: '[Add a one-sentence project summary.]',
  details: '[Add your role, approach, or outcome.]',
  tags: ['[TECHNOLOGY]', '[TOOL]'],
}))
