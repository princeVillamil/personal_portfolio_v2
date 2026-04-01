import { useState, useMemo } from 'react'
import type { Project } from '@/types/project'

export function useProjectFilter(projects: Project[]) {
  const [activeTags, setActiveTags] = useState<string[]>([])
  const [activeYear, setActiveYear] = useState<number | null>(null)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const tagMatch =
        activeTags.length === 0 || activeTags.every((t) => p.tags.includes(t))
      const yearMatch = activeYear === null || p.year === activeYear
      return tagMatch && yearMatch
    })
  }, [projects, activeTags, activeYear])

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const setYear = (year: number | null) => {
    setActiveYear((prev) => (prev === year ? null : year))
  }

  const reset = () => {
    setActiveTags([])
    setActiveYear(null)
  }

  return { filtered, activeTags, activeYear, toggleTag, setYear, reset }
}
