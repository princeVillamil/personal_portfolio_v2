export type TechTag =
  | 'TypeScript'
  | 'React'
  | 'Next.js'
  | 'Python'
  | 'VectorDB'
  | 'Express'
  | 'Node.js'
  | 'Three.js'
  | 'OpenAI'
  | 'PostgreSQL'
  | 'TailwindCSS'
  | string

export interface Project {
  id: string
  year: number
  title: string
  description: string
  tags: TechTag[]
  image: string // path relative to /public
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}
