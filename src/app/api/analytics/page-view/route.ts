import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const pageViewSchema = z.object({
  page: z.string().min(1),
  userAgent: z.string().optional(),
  referrer: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { page, userAgent, referrer } = pageViewSchema.parse(body)

    // Get client IP
    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0] : '127.0.0.1'

    // Track page view
    await prisma.analytics.create({
      data: {
        type: 'PAGE_VIEW',
        value: JSON.stringify({
          page,
          timestamp: new Date().toISOString(),
          ip: ip.split('.').map(() => 'X').join('.'), // anonymize IPv4
          userAgent: userAgent?.substring(0, 200) || null,
          referrer: referrer || null,
        }),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
  return NextResponse.json(
    { error: 'Invalid data', details: error.issues }, // <-- use issues
    { status: 400 }
  )
}

    console.error('Error tracking page view:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
