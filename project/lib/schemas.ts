import { z } from 'zod'

export const resumeAnalysisSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 10 * 1024 * 1024,
    'File size must be less than 10MB'
  ).refine(
    (file) => ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type),
    'Only PDF and DOCX files are supported'
  ),
})

export const sopGenerationSchema = z.object({
  programName: z.string().min(1, 'Program name is required'),
  personalDetails: z.string().min(50, 'Please provide at least 50 characters of personal details'),
  tone: z.enum(['professional', 'casual', 'academic']).default('professional'),
})

export const emailGenerationSchema = z.object({
  targetRole: z.string().min(1, 'Target role is required'),
  context: z.string().min(10, 'Please provide context for the email'),
  tone: z.string().default('professional'),
})