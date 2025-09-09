import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateSOP } from '@/lib/ai/claude'
import { sopGenerationSchema } from '@/lib/schemas'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { programName, personalDetails, tone } = sopGenerationSchema.parse(body)

    // Generate SOP with Claude
    const sop = await generateSOP(programName, personalDetails, tone)

    // Store in database
    const { data: record, error } = await supabase
      .from('sops')
      .insert({
        user_id: session.user.id,
        program_name: programName,
        content: sop.content,
        tone,
        word_count: sop.wordCount,
      })
      .select()
      .single()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to save SOP' }, { status: 500 })
    }

    return NextResponse.json({
      id: record.id,
      ...sop
    })

  } catch (error) {
    console.error('SOP generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate SOP' }, 
      { status: 500 }
    )
  }
}