import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateColdEmail } from '@/lib/ai/openai'
import { emailGenerationSchema } from '@/lib/schemas'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { targetRole, context, tone } = emailGenerationSchema.parse(body)

    // Generate email with OpenAI
    const emailResult = await generateColdEmail(targetRole, context, tone)

    // Store in database
    const { data: record, error } = await supabase
      .from('emails')
      .insert({
        user_id: session.user.id,
        target_role: targetRole,
        context,
        tone,
        variations: emailResult.variations,
      })
      .select()
      .single()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to save email' }, { status: 500 })
    }

    return NextResponse.json({
      id: record.id,
      ...emailResult
    })

  } catch (error) {
    console.error('Email generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate email' }, 
      { status: 500 }
    )
  }
}