import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const clickSchema = z.object({
  projectId: z.string(),
  type: z.enum(['github', 'live']),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectId, type } = clickSchema.parse(body)

    // Record the project click
    await prisma.projectClick.create({
      data: {
        projectId,
        type,
      }
    })

    // Track analytics
    await prisma.analytics.create({
      data: {
        type: 'PROJECT_VIEW',
        value: JSON.stringify({
          projectId,
          clickType: type,
          timestamp: new Date().toISOString(),
        }),
      }
    })

    return NextResponse.json({ success: true })

  } catch (error) {
  if (error instanceof z.ZodError) {
    return NextResponse.json(
      { error: 'Invalid data', details: error.issues }, // <-- use issues
      { status: 400 }
    )
  }

  console.error('Error tracking project click:', error)
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  )
}
}
