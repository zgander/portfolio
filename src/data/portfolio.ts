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
    role: 'Machine Learning Intern',
    company: 'Flyrank AI',
    period: 'July 2026  -  October 2026',
    description: 'Built and evaluated Logistic Regression and Random Forest models, to prioritize content pages for review using search-performance signals and client-grouped validation achieving 0.80 Precision@50 and 46% absolute improvement over the baseline.',
    tags: ['scikit-learn', 'Python', 'Google Colab', 'Hugging Face'],
  }
]

export const skills: SkillGroup[] = [
  { name: 'Programming Languages', skills: ['Java', 'Python', 'Javascript', 'HTML', 'CSS']},
  { name: 'Frameworks & Libraries', skills: ['React', 'Node.js', 'Express', 'scikit-learn']},
  { name: 'Databases', skills: ['Oracle SQL', 'MongoDB'] },
  { name: 'Developer Tools', skills: ['Git', 'GitHub', 'Postman', 'Figma', 'VS Code'] },
]

export const education = {
  institution: 'Gokaraju Rangaraju Institute of Engineering and Technology',
  degree: 'Computer Science Engineering',
  period: '2024 — 2028',
  details: ['CGPA: 9.0'],
}

export const projects: ProjectItem[] = [{
  name: 'Sitevital',
  summary: 'Built a repository analysis platform to evaluate GitHub repositories through AI-assisted analysis.',
  details: 'Implemented modular data-processing pipelines for repository parsing, analysis, structured data transformation, and automated report generation. ',
  tags: ['React', 'Node.js', 'MongoDB', 'Gemini API'],
}, {
  name: 'Hiresense',
  summary: 'Built a platform for resume analysis with a job matching and recommendation system',
  details: 'Implemented through modular NLP pipelines, text processing and semantic analysis',
  tags: ['Python', 'FastAPI', 'spaCy', 'scikit-learn'],
}]