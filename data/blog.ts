export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
  featured: boolean
  published: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 14",
    excerpt: "A comprehensive guide to building modern web applications with Next.js 14, covering App Router, Server Components, and more.",
    content: `# Getting Started with Next.js 14

Next.js 14 represents a major leap forward in React framework development. With the introduction of the App Router, Server Components, and improved performance optimizations, building modern web applications has never been easier.

## Why Next.js?

Next.js provides an excellent developer experience with features like:

- **Server-Side Rendering (SSR)** - Better SEO and initial page load
- **Static Site Generation (SSG)** - Pre-render pages at build time
- **API Routes** - Build backend APIs within your Next.js app
- **File-based Routing** - Intuitive routing system
- **Image Optimization** - Automatic image optimization
- **Fast Refresh** - Instant feedback during development

## The App Router

The App Router is a new paradigm for building React applications:

\`\`\`tsx
// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Welcome to Next.js 14</h1>
    </main>
  )
}
\`\`\`

## Server Components

Server Components allow you to render components on the server, reducing the JavaScript bundle size sent to the client.

## Conclusion

Next.js 14 is a powerful framework that simplifies modern web development while providing excellent performance out of the box.
`,
    date: "2024-01-15",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Web Development"],
    featured: true,
    published: true,
  },
  {
    slug: "mastering-typescript-generics",
    title: "Mastering TypeScript Generics",
    excerpt: "Deep dive into TypeScript generics - learn how to write flexible, reusable, and type-safe code.",
    content: `# Mastering TypeScript Generics

Generics are one of the most powerful features of TypeScript. They allow you to write flexible, reusable code while maintaining type safety.

## What Are Generics?

Generics enable you to create reusable components that work with multiple types rather than a single one.

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg
}

// Usage
const num = identity<number>(42)
const str = identity<string>("hello")
\`\`\`

## Generic Constraints

Sometimes you want to constrain the types that can be used with your generic:

\`\`\`typescript
interface HasLength {
  length: number
}

function logLength<T extends HasLength>(arg: T): T {
  console.log(arg.length)
  return arg
}
\`\`\`

## Generic Interfaces

You can also create generic interfaces:

\`\`\`typescript
interface GenericResponse<T> {
  data: T
  status: number
  message: string
}
\`\`\`

## Conclusion

Mastering generics will significantly improve your TypeScript code quality and reusability.
`,
    date: "2024-01-10",
    readTime: "8 min read",
    tags: ["TypeScript", "JavaScript", "Programming"],
    featured: false,
    published: true,
  },
  {
    slug: "building-scalable-css-with-tailwind",
    title: "Building Scalable CSS with Tailwind",
    excerpt: "Learn how to build maintainable and scalable CSS architectures using Tailwind CSS utility-first approach.",
    content: `# Building Scalable CSS with Tailwind

Tailwind CSS has revolutionized how we write CSS. Its utility-first approach enables rapid development while maintaining consistency.

## Why Utility-First?

Traditional CSS approaches often lead to:
- Bloated stylesheets
- Naming conflicts
- Difficult maintenance
- Inconsistent designs

## Tailwind's Approach

\`\`\`html
<!-- Instead of writing custom CSS -->
<button class="btn btn-primary">Click me</button>

<!-- You use utility classes -->
<button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
  Click me
</button>
\`\`\`

## Customization

Tailwind is highly customizable through its configuration:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          900: '#0c4a6e',
        }
      }
    }
  }
}
\`\`\`

## Conclusion

Tailwind CSS provides a pragmatic approach to styling that scales with your project.
`,
    date: "2024-01-05",
    readTime: "6 min read",
    tags: ["CSS", "Tailwind", "Web Design"],
    featured: false,
    published: true,
  },
]

export function getPublishedPosts(): BlogPost[] {
  return blogPosts
    .filter(post => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getFeaturedPosts(): BlogPost[] {
  return getPublishedPosts().filter(post => post.featured)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug && post.published)
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  blogPosts.forEach(post => {
    post.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags).sort()
}

export function getPostsByTag(tag: string): BlogPost[] {
  return getPublishedPosts().filter(post => post.tags.includes(tag))
}
