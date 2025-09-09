'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Zap, Shield, Eye, Lock, Database, Users } from 'lucide-react'
import Link from 'next/link'

const privacySections = [
  {
    title: "Information We Collect",
    icon: <Database className="h-6 w-6" />,
    content: [
      "Personal information you provide when creating an account (name, email address)",
      "Resume content and documents you upload for analysis",
      "Personal details you input for SOP generation",
      "Email context and preferences for cold email generation",
      "Usage data and analytics to improve our services",
      "Technical information such as IP address, browser type, and device information"
    ]
  },
  {
    title: "How We Use Your Information",
    icon: <Eye className="h-6 w-6" />,
    content: [
      "Provide and improve our AI-powered career tools",
      "Analyze resumes and generate improvement suggestions",
      "Create personalized statements of purpose and cold emails",
      "Communicate with you about your account and our services",
      "Send important updates and security notifications",
      "Conduct research and analytics to enhance user experience"
    ]
  },
  {
    title: "Data Security & Protection",
    icon: <Shield className="h-6 w-6" />,
    content: [
      "All data is encrypted in transit and at rest using industry-standard encryption",
      "We implement multi-factor authentication and access controls",
      "Regular security audits and vulnerability assessments",
      "Secure cloud infrastructure with automatic backups",
      "Limited access to personal data on a need-to-know basis",
      "Compliance with SOC 2 Type II security standards"
    ]
  },
  {
    title: "Information Sharing",
    icon: <Users className="h-6 w-6" />,
    content: [
      "We do not sell, rent, or trade your personal information to third parties",
      "AI processing is done through secure APIs with trusted providers (OpenAI, Anthropic)",
      "We may share anonymized, aggregated data for research purposes",
      "Legal compliance: We may disclose information if required by law",
      "Service providers who assist in platform operations under strict confidentiality",
      "Business transfers: Information may be transferred in case of merger or acquisition"
    ]
  },
  {
    title: "Your Rights & Controls",
    icon: <Lock className="h-6 w-6" />,
    content: [
      "Access and download your personal data at any time",
      "Request correction of inaccurate or incomplete information",
      "Delete your account and associated data permanently",
      "Opt-out of non-essential communications",
      "Request data portability to another service",
      "File complaints with relevant data protection authorities"
    ]
  }
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AIMate
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-300 hover:text-white transition-colors">Home</Link>
            <Link href="/about" className="text-slate-300 hover:text-white transition-colors">About</Link>
            <Link href="/services" className="text-slate-300 hover:text-white transition-colors">Services</Link>
            <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 border-blue-500/30">
              Privacy Policy
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Your Privacy Matters
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              We're committed to protecting your personal information and being transparent about how we collect, use, and safeguard your data.
            </p>
            <p className="text-slate-400">
              Last updated: January 15, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Overview */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-3">
                  <Shield className="h-8 w-8 text-blue-400" />
                  Privacy at a Glance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-full w-fit mx-auto mb-3">
                      <Lock className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Secure by Design</h3>
                    <p className="text-slate-400 text-sm">End-to-end encryption and bank-grade security</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 rounded-full w-fit mx-auto mb-3">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Full Transparency</h3>
                    <p className="text-slate-400 text-sm">Clear information about data collection and use</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full w-fit mx-auto mb-3">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Your Control</h3>
                    <p className="text-slate-400 text-sm">Full control over your data and privacy settings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            {privacySections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-xl text-white flex items-center gap-3">
                      <div className="text-blue-400">
                        {section.icon}
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, idx) => (
                        <li key={idx} className="text-slate-300 flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Retention */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Data Retention & Deletion</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-white mb-3">How Long We Keep Your Data</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>• Account information: Until account deletion</li>
                      <li>• Resume analyses: 2 years or until deletion</li>
                      <li>• Generated content: 1 year or until deletion</li>
                      <li>• Usage analytics: 3 years (anonymized)</li>
                      <li>• Support communications: 3 years</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-3">How to Delete Your Data</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>• Delete individual analyses from your dashboard</li>
                      <li>• Request account deletion via settings</li>
                      <li>• Contact support for complete data removal</li>
                      <li>• Data is permanently deleted within 30 days</li>
                      <li>• Backups are purged within 90 days</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Questions About Privacy?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              If you have any questions about this Privacy Policy or how we handle your data, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Contact Privacy Team
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                privacy@aimate.com
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-slate-900 border-t border-slate-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AIMate
                </span>
              </Link>
              <p className="text-slate-400 mb-4">
                AI-powered career preparation tools.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400 text-sm">
              © 2025 AIMate. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}