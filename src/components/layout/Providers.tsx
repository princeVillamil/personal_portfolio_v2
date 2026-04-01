'use client'
import { ThemeProvider } from 'next-themes'
import { NavProvider } from '@/lib/nav-context'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <NavProvider>{children}</NavProvider>
    </ThemeProvider>
  )
}
