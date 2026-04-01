import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    id: 'stat_track',
    year: 2026,
    title: 'Deadlock Leaderboard',
    description:
      'A real-time full-stack leaderboard system that ingests live game data, tracks player rank history, and delivers instant updates with high-performance caching and scalable backend architecture.',
    tags: ['React', 'TypeScript', 'Docker', 'FastAPI', 'PostgreSQL', 'redis'],
    image: '/projectImg/deadlockleaderboard.png',
    liveUrl: '',
    githubUrl: 'https://github.com/princeVillamil/stat_track',
  },
  {
    id: 'rag-dfa',
    year: 2024,
    title: 'DFA Operations RAG System',
    description:
      'A retrieval-augmented generation system built on the DFA Operations Manual. Ask natural-language questions and get precise answers sourced directly from the document.',
    tags: ['Python', 'VectorDB', 'OpenAI', 'Next.js'],
    image: '/projectImg/placeholderimg.jpg',
    githubUrl: 'https://github.com/yourusername/rag-dfa',
    featured: true,
  },
  {
    id: 'library-catalog',
    year: 2024,
    title: 'Library Catalog Search',
    description:
      'A cataloging and search platform for library resources with full-text search, faceted filters, and a clean reading-room aesthetic.',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'TypeScript'],
    image: '/projectImg/placeholderimg.jpg',
    githubUrl: 'https://github.com/yourusername/library-catalog',
  },
  {
    id: 'minecraft-seed-map',
    year: 2023,
    title: 'Minecraft Seed Map Viewer',
    description:
      'An online seed map viewer that renders Minecraft world terrain from a seed string — biomes, structures, and spawn point, all in the browser.',
    tags: ['React', 'TypeScript', 'Node.js'],
    image: '/projectImg/placeholderimg.jpg',
    liveUrl: 'https://yourproject.vercel.app',
    githubUrl: 'https://github.com/yourusername/seed-map',
  },
]

export const allTags = [...new Set(projects.flatMap((p) => p.tags))]
export const allYears = [...new Set(projects.map((p) => p.year))].sort(
  (a, b) => b - a
)
