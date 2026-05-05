# Portfolio Website with Blog

A modern, customizable portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features a built-in blog system with an admin panel for easy content management.

## Features

- **Portfolio Sections**: Hero, About, Skills, Experience, Projects, Contact
- **Blog System**: Full blog with tags, categories, and Markdown support
- **Blog Admin Panel**: Create, edit, preview, and manage blog posts
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Theme**: Modern dark UI with beautiful gradients
- **SEO Ready**: Static generation for optimal performance
- **Easy to Customize**: All data in one place (`data/portfolio.ts`)

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, about, skills, experience, featured projects & blog posts |
| Projects | `/projects` | All projects with live demo and source links |
| Blog | `/blog` | All blog posts with tag filtering |
| Blog Post | `/blog/[slug]` | Individual blog post with Markdown rendering |
| Tag Page | `/blog/tag/[tag]` | Posts filtered by tag |
| Contact | `/contact` | Contact form and social links |
| Blog Admin | `/admin/blog` | Create, edit, delete blog posts |

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Customization

### 1. Update Your Info

Edit `data/portfolio.ts` to add your personal information:

```typescript
export const portfolioData = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  // ... update everything here
}
```

### 2. Update Blog Posts

Edit `data/blog.ts` to add your blog posts:

```typescript
export const blogPosts: BlogPost[] = [
  {
    slug: "my-first-post",
    title: "My First Post",
    excerpt: "Brief description...",
    content: `# Markdown content here...`,
    date: "2024-01-15",
    readTime: "5 min read",
    tags: ["React", "Next.js"],
    featured: true,
    published: true,
  },
]
```

### 3. Use the Admin Panel

Navigate to `/admin/blog` to:
- Create new blog posts with a visual editor
- Edit existing posts
- Preview before publishing
- Set featured/published status
- Delete posts

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production:
```bash
vercel --prod
```

### Option 2: GitHub + Vercel (Auto-deploy)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign up/login
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"
7. Every push to `main` branch will auto-deploy!

### Option 3: Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Drag and drop your project folder (or upload zip)
3. Vercel will build and deploy automatically

## Updating Your Site

### Method 1: Edit Files + Redeploy

1. Make changes to `data/portfolio.ts` or `data/blog.ts`
2. Run `npm run build` to test locally
3. Commit and push to GitHub (auto-deploys if connected)
4. Or run `vercel --prod` to deploy manually

### Method 2: Use the Admin Panel (Blog Only)

1. Visit `yourdomain.com/admin/blog`
2. Create/edit posts using the visual editor
3. Changes are saved in-memory (for static sites)
4. To persist changes, copy the updated data back to `data/blog.ts`

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── projects/          # Projects page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   └── admin/blog/        # Blog admin panel
├── components/            # Reusable components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── data/                  # All your data
│   ├── portfolio.ts       # Personal info, skills, projects
│   └── blog.ts           # Blog posts
├── public/               # Static assets
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## Technologies

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons
- [React Markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering

## License

MIT - feel free to use this for your own portfolio!
