import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { portfolioData } from '../src/data/portfolio'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'adminPassword123', 12)
  
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@example.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created:', admin.email)

  // Seed projects
  for (const [index, project] of portfolioData.projects.entries()) {
    await prisma.project.upsert({
      where: { id: `project-${project.id}` },
      update: {},
      create: {
        id: `project-${project.id}`,
        title: project.title,
        description: project.description,
        category: project.category,
        technologies: JSON.stringify(project.technologies),
        githubUrl: project.github,
        liveUrl: project.live,
        imageUrl: project.image,
        featured: index < 3, // First 3 projects are featured
        order: index,
        published: true,
      },
    })
  }

  console.log('✅ Projects seeded')

  // Seed skills
  for (const [index, skill] of portfolioData.skills.entries()) {
    await prisma.skill.upsert({
      where: { id: `skill-${index}` },
      update: {},
      create: {
        id: `skill-${index}`,
        title: skill.title,
        description: skill.description,
        progress: skill.progress,
        color: skill.color,
        technologies: JSON.stringify(skill.technologies),
        order: index,
        published: true,
      },
    })
  }

  console.log('✅ Skills seeded')

  // Seed experience
  for (const [index, exp] of portfolioData.experience.entries()) {
    await prisma.experience.upsert({
      where: { id: `exp-${index}` },
      update: {},
      create: {
        id: `exp-${index}`,
        title: exp.title,
        company: exp.company,
        period: exp.period,
        location: exp.location,
        description: exp.description,
        technologies: JSON.stringify(exp.technologies),
        order: index,
        published: true,
      },
    })
  }

  console.log('✅ Experience seeded')

  // Seed education
  for (const [index, edu] of portfolioData.education.entries()) {
    await prisma.education.upsert({
      where: { id: `edu-${index}` },
      update: {},
      create: {
        id: `edu-${index}`,
        degree: edu.degree,
        school: edu.school,
        period: edu.period,
        location: edu.location,
        gpa: edu.gpa,
        order: index,
        published: true,
      },
    })
  }

  console.log('✅ Education seeded')

  // Seed blog posts
  for (const [index, post] of portfolioData.blog.entries()) {
    await prisma.blogPost.upsert({
      where: { slug: post.url.replace('/blog/', '') },
      update: {},
      create: {
        title: post.title,
        slug: post.url.replace('/blog/', ''),
        excerpt: post.excerpt,
        content: `# ${post.title}\\n\\n${post.excerpt}\\n\\nThis is a sample blog post content. You can edit this content from the admin dashboard.`,
        category: post.category,
        imageUrl: post.image,
        published: true,
        featured: index === 0, // First post is featured
        readTime: parseInt(post.readTime.replace(' min read', '')),
      },
    })
  }

  console.log('✅ Blog posts seeded')

  // Create some sample analytics
  await prisma.analytics.createMany({
    data: [
      {
        type: 'PAGE_VIEW',
        value: JSON.stringify({ page: '/', timestamp: new Date().toISOString() }),
      },
      {
        type: 'PAGE_VIEW',
        value: JSON.stringify({ page: '/projects', timestamp: new Date().toISOString() }),
      },
    ],
  })

  console.log('✅ Sample analytics seeded')
  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
