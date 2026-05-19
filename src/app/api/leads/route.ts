import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, phone, scope } = body

    // Validation
    if (!firstName || !lastName || !phone || !scope) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    // Validate phone format (basic)
    const phoneClean = phone.replace(/[\s\-\(\)]/g, '')
    if (phoneClean.length < 7 || phoneClean.length > 15) {
      return NextResponse.json(
        { error: 'Please provide a valid phone number.' },
        { status: 400 }
      )
    }

    // Validate scope length
    if (scope.length < 10) {
      return NextResponse.json(
        { error: 'Please describe your project scope in more detail.' },
        { status: 400 }
      )
    }

    const lead = await db.lead.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        scope: scope.trim(),
      },
    })

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Lead submission error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    return NextResponse.json({ leads })
  } catch (error) {
    console.error('Lead fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    )
  }
}
