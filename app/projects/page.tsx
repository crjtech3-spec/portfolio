import Link from 'next/link'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export default function ProjectsPage() {
  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">All Projects</h1>
          <p className="text-slate-400 max-w-xl">
            A collection of projects I've worked on. Each one taught me something new and helped me grow as a developer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.projects.map((project) => (
            <div key={project.title} className="group p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
              <div className="h-48 rounded-xl bg-gradient-to-br from-primary-900/30 to-primary-600/10 mb-6 flex items-center justify-center">
                <span className="text-6xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-md bg-white/5 text-slate-400 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors">
                  <Github className="w-4 h-4" /> Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
