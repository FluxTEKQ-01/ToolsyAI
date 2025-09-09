'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { sopGenerationSchema } from '@/lib/schemas'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface SOPResult {
  content: string
  wordCount: number
}

export default function SOPGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<SOPResult | null>(null)

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(sopGenerationSchema)
  })

  const tone = watch('tone')

  const onSubmit = async (data: any) => {
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-sop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to generate SOP')
      }

      const sopResult = await response.json()
      setResult(sopResult)
    } catch (error) {
      console.error('SOP generation error:', error)
      alert('Failed to generate SOP. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Statement of Purpose Generator
          </CardTitle>
          <CardDescription>
            Create a compelling SOP tailored to your target program and personal background
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="programName">Target Program</Label>
              <Input
                {...register('programName')}
                placeholder="e.g., Master of Science in Computer Science"
                className="mt-1"
              />
              {errors.programName && (
                <p className="text-sm text-red-600 mt-1">{errors.programName.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="personalDetails">Personal Background & Goals</Label>
              <Textarea
                {...register('personalDetails')}
                placeholder="Describe your academic background, work experience, research interests, career goals, and why you're interested in this program..."
                rows={6}
                className="mt-1"
              />
              {errors.personalDetails && (
                <p className="text-sm text-red-600 mt-1">{errors.personalDetails.message}</p>
              )}
            </div>

            <div>
              <Label>Tone</Label>
              <Select value={tone} onValueChange={(value) => setValue('tone', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select tone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="casual">Conversational</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={isGenerating} className="w-full">
              {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isGenerating ? 'Generating SOP...' : 'Generate SOP'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Generated Statement of Purpose
              <Badge variant="secondary">
                {result.wordCount} words
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {result.content}
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => navigator.clipboard.writeText(result.content)}
              >
                Copy to Clipboard
              </Button>
              <Button variant="outline">
                Download as PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}