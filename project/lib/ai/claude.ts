import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
})

export async function generateSOP(
  programName: string, 
  personalDetails: string, 
  tone: 'professional' | 'casual' | 'academic' = 'professional'
) {
  try {
    const toneInstructions = {
      professional: 'formal, confident, and achievement-focused',
      casual: 'conversational yet respectful, showing personality',
      academic: 'scholarly, research-oriented, and intellectually curious'
    }

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: `Create a compelling Statement of Purpose for:

Program: ${programName}
Personal Details: ${personalDetails}
Tone: ${toneInstructions[tone]}

Structure:
1. Opening hook that connects personal experience to program goals
2. Academic/professional background relevant to the program
3. Specific reasons for choosing this program and institution
4. Career goals and how the program fits
5. Closing that reinforces fit and contribution

Make it authentic, specific, and compelling while maintaining a ${tone} tone throughout.`
        }
      ],
    })

    return {
      content: response.content[0].type === 'text' ? response.content[0].text : '',
      wordCount: response.content[0].type === 'text' ? response.content[0].text.split(' ').length : 0
    }
  } catch (error) {
    console.error('Claude API Error:', error)
    throw new Error('Failed to generate SOP')
  }
}