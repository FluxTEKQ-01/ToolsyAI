import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { analyzeResume } from '@/lib/ai/openai'
import { parseDocument } from '@/lib/document-parser'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Parse document text
    const resumeText = await parseDocument(file)
    
    if (!resumeText || resumeText.length < 100) {
      return NextResponse.json({ error: 'Could not extract sufficient text from document' }, { status: 400 })
    }

    // Analyze with AI
    const analysis = await analyzeResume(resumeText)

    // Store in database
    const { data: resume, error } = await supabase
      .from('resumes')
      .insert({
        user_id: session.user.id,
        file_name: file.name,
        content: resumeText.substring(0, 5000), // Store first 5000 chars
        score: analysis.score,
        feedback: analysis,
      })
      .select()
      .single()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to save analysis' }, { status: 500 })
    }

    return NextResponse.json({
      id: resume.id,
      ...analysis
    })

  } catch (error) {
    console.error('Resume analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze resume' }, 
      { status: 500 }
    )
  }
}