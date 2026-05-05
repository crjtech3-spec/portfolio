'use client'

import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail, Heart, Code2 } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Code2 className="w-6 h-6 text-primary-400" />
              <span className="text-lg font-bold text-white">{portfolioData.name}</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              {portfolioData.title} at {portfolioData.company}. Building modern web applications with passion.
            </p>
            <div className="flex gap-3">
              <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={portfolioData.socials.twitter} target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={`mailto:${portfolioData.email}`}
                className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/projects', label: 'Projects' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
                { href: '/admin/blog', label: 'Write Blog' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-primary-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <p className="text-slate-400 text-sm mb-2">
              Open to freelance opportunities and collaborations.
            </p>
            <a href={`mailto:${portfolioData.email}`}
              className="text-primary-400 hover:text-primary-300 text-sm transition-colors">
              {portfolioData.email}
            </a>
            <p className="text-slate-500 text-sm mt-2">{portfolioData.location}</p>
          </div>
        </div>

        <div className="border-t border-dark-border mt-10 pt-6 text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} {portfolioData.name}. Built with <Heart className="w-3 h-3 text-red-500" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
