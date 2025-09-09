'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { emailGenerationSchema } from '@/lib/schemas'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, Loader2, Copy } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface EmailResult {
  variations: string[]
}

export default function EmailGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<EmailResult | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(emailGenerationSchema)
  })

  const onSubmit = async (data: any) => {
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to generate email')
      }

      const emailResult = await response.json()
      setResult(emailResult)
    } catch (error) {
      console.error('Email generation error:', error)
      alert('Failed to generate email. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Cold Email Generator
          </CardTitle>
          <CardDescription>
            Generate personalized outreach emails for networking and job opportunities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="targetRole">Target Role/Position</Label>
              <Input
                {...register('targetRole')}
                placeholder="e.g., Software Engineer, Product Manager"
                className="mt-1"
              />
              {errors.targetRole && (
                <p className="text-sm text-red-600 mt-1">{errors.targetRole.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="context">Context & Background</Label>
              <Textarea
                {...register('context')}
                placeholder="Provide context about the company, position, or connection. Include what you know about them and why you're reaching out..."
                rows={4}
                className="mt-1"
              />
              {errors.context && (
                <p className="text-sm text-red-600 mt-1">{errors.context.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="tone">Tone/Style</Label>
              <Input
                {...register('tone')}
                placeholder="e.g., professional, friendly, direct"
                className="mt-1"
              />
            </div>

            <Button type="submit" disabled={isGenerating} className="w-full">
              {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isGenerating ? 'Generating Emails...' : 'Generate Cold Emails'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Generated Cold Emails
              <Badge variant="secondary">
                A/B Variations
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="variation1" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="variation1">Variation A</TabsTrigger>
                <TabsTrigger value="variation2">Variation B</TabsTrigger>
              </TabsList>
              
              <TabsContent value="variation1" className="space-y-3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="whitespace-pre-line text-sm leading-relaxed">
                    {result.variations[0]}
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(result.variations[0])}
                  className="flex items-center gap-2"
                >
                  <Copy className="h-4 w-4" />
                  Copy Variation A
                </Button>
              </TabsContent>
              
              <TabsContent value="variation2" className="space-y-3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="whitespace-pre-line text-sm leading-relaxed">
                    {result.variations[1]}
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(result.variations[1])}
                  className="flex items-center gap-2"
                >
                  <Copy className="h-4 w-4" />
                  Copy Variation B
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}