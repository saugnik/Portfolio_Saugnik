# 🚀 Modern Portfolio Website

A beautiful, responsive portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Features stunning animations, gradient backgrounds, and a modern design inspired by the latest UI trends.

## ✨ Features

- 🎨 **Modern Design** - Clean, professional layout with beautiful gradients
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile devices
- ⚡ **Lightning Fast** - Built with Next.js for optimal performance
- 🎭 **Smooth Animations** - Engaging animations powered by Framer Motion
- 🎯 **SEO Optimized** - Meta tags and structured data for better search visibility
- 📊 **Interactive Elements** - Filterable project gallery, animated progress bars
- 📧 **Contact Form** - Functional contact form with validation

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Vercel (recommended)

## 🚀 Quick Start

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### 1. Personal Information

Edit the portfolio data file: `src/data/portfolio.ts`

```typescript
export const portfolioData = {
  personal: {
    name: "Your Full Name",
    title: "Your Professional Title",
    subtitle: "Your tagline or brief description",
    bio: "Your detailed bio...",
    email: "your@email.com",
    // ... more fields
  },
  // ... other sections
};
```

### 2. Add Your Resume/CV Data

Replace the placeholder information with your actual:
- Work experience
- Education 
- Skills and proficiency levels
- Projects with live links
- Blog posts
- Certifications

### 3. Images and Assets

Add your images to the `public/images/` directory:

```
public/
├── images/
│   ├── avatar.jpg              # Your profile photo
│   ├── projects/               # Project screenshots
│   │   ├── project1.jpg
│   │   └── ...
│   └── blog/                   # Blog post images
│       └── ...
```

### 4. Social Links

Update your social media links in `src/data/portfolio.ts`:

```typescript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername", 
  twitter: "https://twitter.com/yourusername",
  email: "mailto:your@email.com",
}
```

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/                # Next.js app directory
│   ├── components/         # React components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Skills.tsx      # Skills section
│   │   ├── Projects.tsx    # Projects gallery
│   │   ├── Blog.tsx        # Blog section
│   │   ├── Contact.tsx     # Contact form
│   │   └── Footer.tsx      # Footer
│   └── data/
│       └── portfolio.ts    # Portfolio data (CUSTOMIZE THIS!)
```

## 🎯 Sections Overview

- **Hero Section** - Animated background with floating elements
- **About Section** - Personal introduction and statistics
- **Skills Section** - Interactive skill cards with progress bars
- **Projects Section** - Filterable project gallery with mockups
- **Blog Section** - Recent blog posts
- **Contact Section** - Contact form and social links

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click!

## 📝 To-Do: Add Your Information

- [ ] Replace personal info in `src/data/portfolio.ts`
- [ ] Add your profile photo to `public/images/`
- [ ] Update social media links
- [ ] Add your actual projects with screenshots
- [ ] Customize colors/styling if desired
- [ ] Add your resume PDF to public folder
- [ ] Update meta tags for SEO

---

**🎉 Your portfolio is ready! Just customize the data and deploy!**
