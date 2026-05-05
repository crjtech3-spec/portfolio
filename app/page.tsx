import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Twitter, Mail, Download, ExternalLink, ChevronDown, Quote } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'
import { getFeaturedPosts } from '@/data/blog'
import TypingAnimation from '@/components/TypingAnimation'

export default function HomePage() {
  const featuredPosts = getFeaturedPosts()

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for opportunities
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-6 animate-slide-up">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                {portfolioData.name}
              </span>
            </h1>
            <div className="text-xl sm:text-2xl text-slate-400 mb-4 animate-slide-up h-8" style={{ animationDelay: '0.1s' }}>
              <TypingAnimation
                texts={[
                  'Software Developer',
                  'Full Stack Engineer',
                  'React & Next.js Expert',
                  'Problem Solver',
                ]}
                speed={80}
                deleteSpeed={40}
                pauseDuration={2000}
              />
            </div>
            <p className="text-slate-500 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {portfolioData.tagline} at {portfolioData.company}. I build scalable web applications 
              and love turning complex problems into elegant solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all hover:scale-105"
              >
                View My Work
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`mailto:${portfolioData.email}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all"
              >
                <Mail className="w-5 h-5" />
                Get in Touch
              </a>
            </div>
            <div className="flex justify-center gap-4 mt-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={portfolioData.socials.twitter} target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-dark-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                About <span className="text-primary-400">Me</span>
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                {portfolioData.about.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
              </div>
              <div className="flex gap-4 mt-8">
                <a href="/resume.pdf" target="_blank"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all">
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                <div className="text-3xl font-bold text-primary-400 mb-2">3+</div>
                <div className="text-slate-400 text-sm">Years Experience</div>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                <div className="text-3xl font-bold text-primary-400 mb-2">20+</div>
                <div className="text-slate-400 text-sm">Projects Completed</div>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                <div className="text-3xl font-bold text-primary-400 mb-2">5</div>
                <div className="text-slate-400 text-sm">GitHub Repos</div>
              </div>
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                <div className="text-3xl font-bold text-primary-400 mb-2">100%</div>
                <div className="text-slate-400 text-sm">Commitment</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="text-primary-400">Skills</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(portfolioData.skills).map(([category, skills]) => (
              <div key={category} className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                <h3 className="text-lg font-semibold text-white mb-6 capitalize">{category}</h3>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-300">{skill.name}</span>
                        <span className="text-sm text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Work <span className="text-primary-400">Experience</span>
            </h2>
          </div>
          <div className="space-y-8">
            {portfolioData.experience.map((job, index) => (
              <div key={index} className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-12 md:gap-8 items-start">
                  <div className="md:col-span-3 mb-2 md:mb-0">
                    <div className="text-primary-400 font-medium">{job.period}</div>
                  </div>
                  <div className="md:col-span-9">
                    <div className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                      <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                      <p className="text-primary-400 font-medium mb-3">{job.company}</p>
                      <p className="text-slate-400 text-sm mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-white/5 text-slate-300 text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Featured <span className="text-primary-400">Projects</span>
              </h2>
              <p className="text-slate-400">Some of my recent work</p>
            </div>
            <Link href="/projects" className="hidden sm:inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.projects.filter(p => p.featured).map((project) => (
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
                    <Github className="w-4 h-4" /> Source
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 sm:hidden">
            <Link href="/projects" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {portfolioData.testimonials && portfolioData.testimonials.length > 0 && (
        <section className="py-20 bg-dark-card/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                What People <span className="text-primary-400">Say</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioData.testimonials.map((testimonial, index) => (
                <div key={index} className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                  <Quote className="w-8 h-8 text-primary-500/30 mb-4" />
                  <p className="text-slate-300 mb-6 leading-relaxed">{testimonial.content}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{testimonial.avatar}</span>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-slate-400">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Blog Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Latest from the <span className="text-primary-400">Blog</span>
                </h2>
                <p className="text-slate-400">Thoughts on development and technology</p>
              </div>
              <Link href="/blog" className="hidden sm:inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredPosts.slice(0, 3).map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}
                  className="group p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 rounded-md bg-primary-500/10 text-primary-400 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GitHub Stats Section */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              GitHub <span className="text-primary-400">Activity</span>
            </h2>
            <p className="text-slate-400">My open source contributions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="https://github.com/crjtech3-spec" target="_blank" rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all text-center group">
              <Github className="w-10 h-10 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-2xl font-bold text-white mb-1">5</div>
              <div className="text-slate-400 text-sm">Repositories</div>
            </a>
            <div className="p-6 rounded-2xl bg-dark-card border border-dark-border text-center">
              <div className="text-2xl font-bold text-white mb-1">22+</div>
              <div className="text-slate-400 text-sm">Contributions (Last Year)</div>
            </div>
            <a href="https://github.com/crjtech3-spec?tab=repositories" target="_blank" rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary-500/30 transition-all text-center group">
              <ExternalLink className="w-10 h-10 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-lg font-bold text-white mb-1">View All</div>
              <div className="text-slate-400 text-sm">On GitHub</div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let's Work <span className="text-primary-400">Together</span>
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's discuss how we can bring your ideas to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all hover:scale-105"
          >
            <Mail className="w-5 h-5" />
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
