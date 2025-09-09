'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resumeAnalysisSchema } from '@/lib/schemas'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface AnalysisResult {
  score: number
  suggestions: string[]
  rewritten: string
  analysis: string
}

export default function ResumeAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(resumeAnalysisSchema)
  })

  const selectedFile = watch('file')?.[0]

  const onSubmit = async (data: { file: FileList }) => {
    setIsAnalyzing(true)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append('file', data.file[0])

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        body: formData,
      })

      clearInterval(progressInterval)
      setUploadProgress(100)

      if (!response.ok) {
        throw new Error('Failed to analyze resume')
      }

      const analysisResult = await response.json()
      setResult(analysisResult)
    } catch (error) {
      console.error('Analysis error:', error)
      alert('Failed to analyze resume. Please try again.')
    } finally {
      setIsAnalyzing(false)
      setUploadProgress(0)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Resume Analyzer
          </CardTitle>
          <CardDescription>
            Upload your resume to get ATS compatibility score and improvement suggestions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-2">
                <label htmlFor="file" className="cursor-pointer">
                  <span className="text-sm font-medium text-blue-600 hover:text-blue-500">
                    Choose a file
                  </span>
                  <input
                    {...register('file')}
                    type="file"
                    id="file"
                    className="sr-only"
                    accept=".pdf,.docx"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-400 mt-2">PDF or DOCX up to 10MB</p>
            </div>

            {selectedFile && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                {selectedFile.name}
              </div>
            )}

            {errors.file && (
              <p className="text-sm text-red-600">{errors.file.message as string}</p>
            )}

            {isAnalyzing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Analyzing resume...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} />
              </div>
            )}

            <Button 
              type="submit" 
              disabled={!selectedFile || isAnalyzing}
              className="w-full"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Analysis Results
              <Badge variant={result.score >= 80 ? 'default' : result.score >= 60 ? 'secondary' : 'destructive'}>
                {result.score}/100
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                ATS Compatibility Score
              </h3>
              <Progress value={result.score} className="h-3" />
              <p className="text-sm text-gray-600 mt-1">
                Your resume scored {result.score}/100 for ATS compatibility
              </p>
            </div>

            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                Improvement Suggestions
              </h3>
              <ul className="space-y-2">
                {result.suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm text-gray-700 pl-4 border-l-2 border-orange-200">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>

            {result.rewritten && (
              <div>
                <h3 className="font-medium mb-2">Rewritten Section Example</h3>
                <div className="bg-gray-50 p-4 rounded-lg text-sm">
                  {result.rewritten}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}