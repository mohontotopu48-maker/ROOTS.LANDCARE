import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, address, scope, fileName } = body

    // Validation
    if (!fullName || !email || !phone || !address || !scope) {
      return NextResponse.json(
        { error: 'All required fields must be filled.' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid corporate email.' },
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
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        address: address.trim(),
        scope: scope.trim(),
        fileName: fileName || null,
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
