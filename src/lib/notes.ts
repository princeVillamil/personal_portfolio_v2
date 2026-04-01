import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { NoteWithSlug } from '@/types/note'

const NOTES_DIR = path.join(process.cwd(), 'src/content/notes')

export function getAllNotes(): NoteWithSlug[] {
  if (!fs.existsSync(NOTES_DIR)) return []

  const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith('.mdx'))

  return files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(NOTES_DIR, filename), 'utf-8')
      const { data, content } = matter(raw)
      const wordCount = content.split(/s+/).length
      const readingTime = Math.max(1, Math.round(wordCount / 200))

      return {
        slug,
        title: data.title ?? slug,
        date: data.date ?? '',
        excerpt: data.excerpt ?? '',
        tags: data.tags ?? [],
        published: data.published ?? true,
        readingTime,
      } as NoteWithSlug
    })
    .filter((n) => n.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getNoteBySlug(slug: string) {
  const filepath = path.join(NOTES_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filepath)) return null
  const raw = fs.readFileSync(filepath, 'utf-8')
  const { data, content } = matter(raw)
  return { frontmatter: data, content }
}
