import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get basic stats
    const [
      totalProjects,
      totalContacts,
      totalViews,
      recentContacts
    ] = await Promise.all([
      prisma.project.count({ where: { published: true } }),
      prisma.contactSubmission.count(),
      prisma.analytics.count({ where: { type: 'PAGE_VIEW' } }),
      prisma.contactSubmission.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          name: true,
          email: true,
          subject: true,
          status: true,
          createdAt: true,
        }
      })
    ])

    return NextResponse.json({
      totalProjects,
      totalContacts,
      totalViews,
      recentContacts
    })

  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
