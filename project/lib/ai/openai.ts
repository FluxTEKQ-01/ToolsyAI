import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function analyzeResume(resumeText: string) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert ATS resume analyzer. Analyze the resume and provide a score out of 100 and specific improvement suggestions."
        },
        {
          role: "user",
          content: `Please analyze this resume and provide:
1. ATS compatibility score (0-100)
2. 3-5 specific improvement suggestions
3. A rewritten version of the most important section

Resume text:
${resumeText}`
        }
      ],
      temperature: 0.3,
    })

    const content = response.choices[0]?.message?.content || ''
    
    // Parse the response (in production, you'd want more robust parsing)
    const scoreMatch = content.match(/score[:\s]*(\d+)/i)
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 75

    return {
      score,
      analysis: content,
      suggestions: extractSuggestions(content),
      rewritten: extractRewritten(content)
    }
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to analyze resume')
  }
}

export async function generateColdEmail(targetRole: string, context: string, tone: string = 'professional') {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert at writing effective cold outreach emails. Create compelling, personalized emails that get responses.`
        },
        {
          role: "user",
          content: `Generate 2 variations of a cold email for:
- Target Role: ${targetRole}
- Context: ${context}
- Tone: ${tone}

Make them personalized, concise, and action-oriented with clear value propositions.`
        }
      ],
      temperature: 0.7,
    })

    const content = response.choices[0]?.message?.content || ''
    return {
      variations: parseEmailVariations(content)
    }
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to generate cold email')
  }
}

function extractSuggestions(content: string): string[] {
  // Simple extraction - in production, use more sophisticated parsing
  const suggestions = content.split('\n')
    .filter(line => line.trim().match(/^\d+\.|^-|^•/))
    .slice(0, 5)
    .map(line => line.replace(/^\d+\.|^-|^•/, '').trim())
  
  return suggestions.length > 0 ? suggestions : [
    'Use more action verbs and quantified achievements',
    'Optimize keywords for ATS compatibility',
    'Improve formatting and consistency'
  ]
}

function extractRewritten(content: string): string {
  // Extract rewritten section if present
  const rewrittenMatch = content.match(/rewritten[^:]*:?\s*([\s\S]*?)(?:\n\n|\n\s*\n|$)/i)
  return rewrittenMatch ? rewrittenMatch[1].trim() : 'No rewritten section provided'
}

function parseEmailVariations(content: string): string[] {
  const variations = content.split(/(?:variation|version|email)\s*[#\d]*[:)]?\s*/i)
    .slice(1)
    .map(v => v.trim())
    .filter(v => v.length > 50)
  
  return variations.length >= 2 ? variations.slice(0, 2) : [content, content]
}