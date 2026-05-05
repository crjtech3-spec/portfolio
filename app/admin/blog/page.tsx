'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Plus, Edit2, Eye, Trash2, Save, X, Check, Calendar, Clock, Tag } from 'lucide-react'
import { blogPosts, BlogPost } from '@/data/blog'

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(blogPosts)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const emptyPost: BlogPost = {
    slug: '',
    title: '',
    excerpt: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    readTime: '5 min read',
    tags: [],
    featured: false,
    published: false,
  }

  const handleSave = () => {
    if (!editingPost) return
    
    // Generate slug from title if empty
    const postToSave = {
      ...editingPost,
      slug: editingPost.slug || editingPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    }

    setPosts(prev => {
      const existing = prev.findIndex(p => p.slug === postToSave.slug)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = postToSave
        return updated
      }
      return [...prev, postToSave]
    })

    setEditingPost(null)
    setIsCreating(false)
    setShowPreview(false)
  }

  const handleDelete = (slug: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(prev => prev.filter(p => p.slug !== slug))
    }
  }

  const handleEdit = (post: BlogPost) => {
    setEditingPost({ ...post })
    setIsCreating(false)
    setShowPreview(false)
  }

  const handleCreate = () => {
    setEditingPost({ ...emptyPost })
    setIsCreating(true)
    setShowPreview(false)
  }

  const handleCancel = () => {
    setEditingPost(null)
    setIsCreating(false)
    setShowPreview(false)
  }

  const updateField = (field: keyof BlogPost, value: any) => {
    setEditingPost(prev => prev ? { ...prev, [field]: value } : null)
  }

  const handleTagsChange = (value: string) => {
    const tags = value.split(',').map(t => t.trim()).filter(Boolean)
    updateField('tags', tags)
  }

  return (
    <div className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Blog Admin</h1>
            <p className="text-slate-400">Manage your blog posts</p>
          </div>
          {!editingPost && (
            <button
              onClick={handleCreate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-medium transition-all"
            >
              <Plus className="w-4 h-4" />
              New Post
            </button>
          )}
        </div>

        {/* Editor */}
        {editingPost && (
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{isCreating ? 'Create New Post' : 'Edit Post'}</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    showPreview ? 'bg-primary-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition-all"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 text-sm font-medium transition-all"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Title *</label>
                  <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="Post title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Slug</label>
                  <input
                    type="text"
                    value={editingPost.slug}
                    onChange={(e) => updateField('slug', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="auto-generated-from-title"
                  />
                  <p className="text-xs text-slate-500 mt-1">Leave empty to auto-generate from title</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Excerpt *</label>
                  <textarea
                    rows={3}
                    value={editingPost.excerpt}
                    onChange={(e) => updateField('excerpt', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                    placeholder="Brief description of the post"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Date</label>
                    <input
                      type="date"
                      value={editingPost.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white focus:border-primary-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Read Time</label>
                    <input
                      type="text"
                      value={editingPost.readTime}
                      onChange={(e) => updateField('readTime', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="5 min read"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={editingPost.tags.join(', ')}
                    onChange={(e) => handleTagsChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                    placeholder="React, Next.js, Tutorial"
                  />
                </div>

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingPost.featured}
                      onChange={(e) => updateField('featured', e.target.checked)}
                      className="w-4 h-4 rounded border-dark-border bg-dark-card text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-slate-300">Featured</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingPost.published}
                      onChange={(e) => updateField('published', e.target.checked)}
                      className="w-4 h-4 rounded border-dark-border bg-dark-card text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-slate-300">Published</span>
                  </label>
                </div>
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Content (Markdown) *
                </label>
                <textarea
                  rows={20}
                  value={editingPost.content}
                  onChange={(e) => updateField('content', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors resize-none font-mono text-sm"
                  placeholder="# Your post content in Markdown..."
                />
              </div>
            </div>

            {/* Preview */}
            {showPreview && (
              <div className="mt-6 p-6 rounded-2xl bg-dark-card border border-dark-border">
                <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Preview</h3>
                <div className="markdown">
                  <h1>{editingPost.title}</h1>
                  <div dangerouslySetInnerHTML={{ __html: editingPost.content.replace(/\n/g, '<br/>') }} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Posts List */}
        {!editingPost && (
          <div className="bg-dark-card rounded-2xl border border-dark-border overflow-hidden">
            <div className="grid grid-cols-12 gap-4 px-6 py-4 text-sm text-slate-400 border-b border-dark-border font-medium">
              <div className="col-span-4">Title</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Tags</div>
              <div className="col-span-1 text-center">Featured</div>
              <div className="col-span-1 text-center">Status</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            {posts.map((post) => (
              <div key={post.slug} className="grid grid-cols-12 gap-4 px-6 py-4 items-center border-b border-dark-border last:border-0 hover:bg-white/5 transition-all">
                <div className="col-span-4">
                  <Link href={`/blog/${post.slug}`} className="font-medium text-white hover:text-primary-400 transition-colors">
                    {post.title}
                  </Link>
                  <p className="text-xs text-slate-500 mt-1">/{post.slug}</p>
                </div>
                <div className="col-span-2 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                </div>
                <div className="col-span-2">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-primary-500/10 text-primary-400 text-xs">
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="text-xs text-slate-500">+{post.tags.length - 2}</span>
                    )}
                  </div>
                </div>
                <div className="col-span-1 text-center">
                  {post.featured ? (
                    <Check className="w-4 h-4 text-green-500 mx-auto" />
                  ) : (
                    <span className="text-slate-600">-</span>
                  )}
                </div>
                <div className="col-span-1 text-center">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs ${
                    post.published 
                      ? 'bg-green-500/10 text-green-400' 
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {post.published ? 'Live' : 'Draft'}
                  </span>
                </div>
                <div className="col-span-2 flex justify-end gap-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleEdit(post)}
                    className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.slug)}
                    className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {posts.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                No posts yet. Click "New Post" to create one.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
