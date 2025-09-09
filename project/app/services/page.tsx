'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  FileText, 
  PenTool, 
  Mail, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  BarChart3,
  Brain,
  Target,
  Users,
  Clock,
  Shield
} from 'lucide-react'
import Link from 'next/link'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

const services = [
  {
    icon: <FileText className="h-12 w-12" />,
    title: "AI Resume Analyzer",
    description: "Get your resume analyzed by advanced AI to maximize ATS compatibility and hiring manager appeal.",
    features: [
      "ATS compatibility scoring (0-100)",
      "Keyword optimization suggestions",
      "Format and structure analysis",
      "Industry-specific recommendations",
      "Real-time improvement tracking",
      "Professional rewrite suggestions"
    ],
    color: "from-blue-600 to-cyan-600",
    href: "/dashboard"
  },
  {
    icon: <PenTool className="h-12 w-12" />,
    title: "SOP Generator",
    description: "Create compelling statements of purpose for graduate school and professional applications.",
    features: [
      "Personalized content generation",
      "Multiple tone options (academic, professional, casual)",
      "Program-specific customization",
      "Word count optimization",
      "Coherent narrative structure",
      "Instant download and editing"
    ],
    color: "from-purple-600 to-pink-600",
    href: "/dashboard"
  },
  {
    icon: <Mail className="h-12 w-12" />,
    title: "Cold Email Generator",
    description: "Generate personalized networking and outreach emails that get responses.",
    features: [
      "A/B testing variations",
      "Industry-specific templates",
      "Personalization at scale",
      "Response rate optimization",
      "Professional tone matching",
      "Follow-up sequence generation"
    ],
    color: "from-green-600 to-emerald-600",
    href: "/dashboard"
  }
]

const benefits = [
  {
    icon: <Brain className="h-8 w-8" />,
    title: "AI-Powered Intelligence",
    description: "Leverage cutting-edge AI models including GPT-4o and Claude 3.5 for superior content generation."
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "Save Time & Effort",
    description: "Reduce hours of writing and editing to minutes with intelligent automation and suggestions."
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: "Targeted Results",
    description: "Get personalized content tailored to your specific industry, role, and career goals."
  },
  {
    icon: <BarChart3 className="h-8 w-8" />,
    title: "Measurable Improvement",
    description: "Track your progress with detailed analytics and performance metrics for all tools."
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Privacy & Security",
    description: "Your data is encrypted and secure. We never share your personal information with third parties."
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Expert Support",
    description: "Get help from our team of career experts and AI specialists whenever you need it."
  }
]

const processSteps = [
  {
    step: "01",
    title: "Upload or Input",
    description: "Upload your resume, enter your details, or describe your networking goals."
  },
  {
    step: "02",
    title: "AI Analysis",
    description: "Our advanced AI analyzes your content and generates personalized recommendations."
  },
  {
    step: "03",
    title: "Review Results",
    description: "Get detailed feedback, scores, and professionally generated content."
  },
  {
    step: "04",
    title: "Download & Apply",
    description: "Download your optimized content and start applying with confidence."
  }
]

export default function ServicesPage() {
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
            <Link href="/services" className="text-white">Services</Link>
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
              Our Services
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              AI-Powered Career Tools
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Transform your career with our suite of intelligent tools designed to optimize your 
              professional documents and accelerate your success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className={`bg-gradient-to-r ${service.color} p-4 rounded-full w-fit mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <div className="text-white">
                        {service.icon}
                      </div>
                    </div>
                    <CardTitle className="text-2xl text-white mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-slate-400 text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-slate-300 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={service.href}>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Try Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Get professional results in four simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Why Choose AIMate?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Experience the advantages of AI-powered career tools
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="text-blue-400 mb-4">
                      {benefit.icon}
                    </div>
                    <CardTitle className="text-white text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have transformed their careers with AIMate's AI-powered tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  Contact Sales
                </Button>
              </Link>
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
              <h3 className="font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/services" className="hover:text-white transition-colors">Resume Analyzer</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">SOP Generator</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Email Generator</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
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