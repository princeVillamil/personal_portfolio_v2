export interface NoteFrontmatter {
  title: string
  date: string // ISO string e.g. '2024-11-15'
  excerpt: string
  tags: string[]
  published: boolean
}

export interface NoteWithSlug extends NoteFrontmatter {
  slug: string
  readingTime: number // minutes, calculated from content length
}
