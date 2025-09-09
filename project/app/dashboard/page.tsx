'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Mail, PenTool, BarChart3, History, Zap } from 'lucide-react'
import AuthButton from '@/components/auth/AuthButton'
import ResumeAnalyzer from '@/components/tools/ResumeAnalyzer'
import SOPGenerator from '@/components/tools/SOPGenerator'
import EmailGenerator from '@/components/tools/EmailGenerator'
import { redirect } from 'next/navigation'

export default function Dashboard() {
  const { user, isLoading } = useAppStore()
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!isLoading && !user) {
      redirect('/')
    }
  }, [user, isLoading])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AIMate
            </span>
          </div>
          <AuthButton />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name || user.email}
          </h1>
          <p className="text-gray-600">
            Choose a tool to enhance your career preparation with AI
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit lg:grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="resume" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Resume
            </TabsTrigger>
            <TabsTrigger value="sop" className="flex items-center gap-2">
              <PenTool className="h-4 w-4" />
              SOP
            </TabsTrigger>
            <TabsTrigger value="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('resume')}>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-3 p-3 bg-blue-100 rounded-full w-fit">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Resume Analyzer</CardTitle>
                  <CardDescription>
                    Get ATS compatibility scores and improvement suggestions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center text-sm text-gray-600">
                    Click to analyze your resume
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('sop')}>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-3 p-3 bg-purple-100 rounded-full w-fit">
                    <PenTool className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">SOP Generator</CardTitle>
                  <CardDescription>
                    Create compelling statements of purpose
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center text-sm text-gray-600">
                    Click to generate SOP
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('email')}>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-3 p-3 bg-green-100 rounded-full w-fit">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Email Generator</CardTitle>
                  <CardDescription>
                    Generate personalized cold outreach emails
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center text-sm text-gray-600">
                    Click to create emails
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center py-8">
                  No recent activity. Start using the tools above to see your history here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resume">
            <ResumeAnalyzer />
          </TabsContent>

          <TabsContent value="sop">
            <SOPGenerator />
          </TabsContent>

          <TabsContent value="email">
            <EmailGenerator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}