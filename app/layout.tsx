import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ThemeProvider from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Aravind C Raju | Software Developer',
  description: 'Portfolio of Aravind C Raju - Software Developer at MERP SYSTEMS with 3+ years of experience building modern web applications.',
  keywords: ['Aravind C Raju', 'Software Developer', 'Full Stack', 'React', 'Next.js', 'MERP SYSTEMS'],
  authors: [{ name: 'Aravind C Raju' }],
  openGraph: {
    title: 'Aravind C Raju | Software Developer',
    description: 'Software Developer at MERP SYSTEMS with 3+ years of experience',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
