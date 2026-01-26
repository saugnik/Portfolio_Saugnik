import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  technologies: z.array(z.string()).min(1),
  githubUrl: z.string().url().optional().or(z.literal('')),
  liveUrl: z.string().url().optional().or(z.literal('')),
  imageUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  order: z.number().default(0),
  published: z.boolean().default(true),
})

// GET /api/projects - Get all published projects
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { published: true },
      orderBy: [
        { featured: 'desc' },
        { order: 'asc' },
        { createdAt: 'desc' }
      ]
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const projectsWithParsedTechnologies = projects.map((project: any) => ({
      ...project,
      technologies: JSON.parse(project.technologies)
    }))

    return NextResponse.json(projectsWithParsedTechnologies)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create new project (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = projectSchema.parse(body)

    const project = await prisma.project.create({
      data: {
        ...validatedData,
        technologies: JSON.stringify(validatedData.technologies),
        githubUrl: validatedData.githubUrl || null,
        liveUrl: validatedData.liveUrl || null,
        imageUrl: validatedData.imageUrl || null,
      }
    })

    return NextResponse.json({
      ...project,
      technologies: JSON.parse(project.technologies)
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid data', details: error.issues }, // <-- use issues
        { status: 400 }
      )
    }

    console.error('Error processing request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }

}
