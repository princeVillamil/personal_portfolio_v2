import { compileMDX } from 'next-mdx-remote/rsc'
import { codeToHtml } from 'shiki'
import type { NoteFrontmatter } from '@/types/note'
import React from 'react'

interface PreProps {
  children?: React.ReactNode
}

interface CodeElementProps {
  children?: string
  className?: string
}

export async function renderMDX(source: string) {
  const { content, frontmatter } = await compileMDX<NoteFrontmatter>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        rehypePlugins: [],
        remarkPlugins: [],
      },
    },
    components: {
      pre: async ({ children }: PreProps) => {
        const childArray = React.Children.toArray(children)
        const codeElement = childArray.find(
          (child): child is React.ReactElement<CodeElementProps> =>
            React.isValidElement(child) && child.type === 'code'
        )

        const code = codeElement?.props?.children ?? ''
        const lang =
          codeElement?.props?.className?.replace('language-', '') ?? 'text'

        const html = await codeToHtml(code.trim(), {
          lang,
          theme: 'github-dark-default',
        })

        return (
          <div
            className="my-6 overflow-x-auto rounded-none border border-border"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      },
    },
  })
  return { content, frontmatter }
}
