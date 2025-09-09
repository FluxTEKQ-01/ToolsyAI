'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Zap, FileText, Scale, AlertTriangle, Shield, Users } from 'lucide-react'
import Link from 'next/link'

const termsSections = [
  {
    title: "Acceptance of Terms",
    icon: <FileText className="h-6 w-6" />,
    content: [
      "By accessing and using AIMate's services, you agree to be bound by these Terms of Service",
      "These terms apply to all users, including visitors, registered users, and premium subscribers",
      "If you do not agree to these terms, please do not use our services",
      "We may update these terms from time to time, and continued use constitutes acceptance",
      "You must be at least 18 years old or have parental consent to use our services"
    ]
  },
  {
    title: "Service Description",
    icon: <Shield className="h-6 w-6" />,
    content: [
      "AIMate provides AI-powered career preparation tools including resume analysis, SOP generation, and cold email creation",
      "Our services use advanced AI models to analyze and generate professional content",
      "We strive to provide accurate and helpful results, but cannot guarantee specific outcomes",
      "Service availability may vary and we reserve the right to modify features",
      "Some features may require a paid subscription or usage credits"
    ]
  },
  {
    title: "User Responsibilities",
    icon: <Users className="h-6 w-6" />,
    content: [
      "You are responsible for maintaining the confidentiality of your account credentials",
      "You must provide accurate and complete information when using our services",
      "You agree not to use our services for any unlawful or prohibited purposes",
      "You must not attempt to reverse engineer, hack, or compromise our systems",
      "You are responsible for all content you upload and generate using our platform"
    ]
  },
  {
    title: "Intellectual Property",
    icon: <Scale className="h-6 w-6" />,
    content: [
      "AIMate retains all rights to our platform, software, and proprietary technology",
      "You retain ownership of content you create and upload to our platform",
      "Generated content using our AI tools is owned by you, subject to these terms",
      "You grant us a limited license to process your content to provide our services",
      "You must respect third-party intellectual property rights when using our services"
    ]
  },
  {
    title: "Limitations & Disclaimers",
    icon: <AlertTriangle className="h-6 w-6" />,
    content: [
      "Our services are provided 'as is' without warranties of any kind",
      "We do not guarantee that AI-generated content will meet your specific needs",
      "We are not liable for any decisions made based on AI-generated content",
      "Our liability is limited to the amount paid for our services in the past 12 months",
      "We do not guarantee uninterrupted or error-free service availability"
    ]
  }
]

export default function TermsPage() {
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
              Terms of Service
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Please read these terms carefully before using AIMate's AI-powered career preparation platform.
            </p>
            <p className="text-slate-400">
              Last updated: January 15, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Terms Overview */}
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
                  <Scale className="h-8 w-8 text-blue-400" />
                  Terms Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">
                  These Terms of Service ("Terms") govern your use of AIMate's website and services. 
                  By using our platform, you agree to these terms and our Privacy Policy. We provide 
                  AI-powered career tools to help you create better resumes, statements of purpose, 
                  and professional emails. Please use our services responsibly and in accordance with 
                  applicable laws.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            {termsSections.map((section, index) => (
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

      {/* Additional Terms */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-slate-800/50 border-slate-700 h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Account Termination</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-slate-300 text-sm">
                    We reserve the right to suspend or terminate accounts that violate these terms. 
                    You may also terminate your account at any time through your account settings.
                  </p>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>• Immediate termination for serious violations</li>
                    <li>• 30-day notice for minor violations</li>
                    <li>• Data deletion within 90 days of termination</li>
                    <li>• No refunds for terminated accounts</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-slate-800/50 border-slate-700 h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Governing Law</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-slate-300 text-sm">
                    These terms are governed by the laws of California, United States. 
                    Any disputes will be resolved through binding arbitration.
                  </p>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>• California state law applies</li>
                    <li>• Arbitration through AAA rules</li>
                    <li>• San Francisco County jurisdiction</li>
                    <li>• English language governs interpretation</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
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
              Questions About These Terms?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service, please contact our legal team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Contact Legal Team
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                legal@aimate.com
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