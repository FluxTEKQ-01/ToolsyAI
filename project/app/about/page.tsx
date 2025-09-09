'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Target, 
  Award, 
  Zap, 
  Brain, 
  Shield, 
  Globe,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

const teamMembers = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-Founder",
    bio: "Former Google AI researcher with 10+ years in machine learning and career development.",
    avatar: "SC"
  },
  {
    name: "Michael Rodriguez",
    role: "CTO & Co-Founder", 
    bio: "Ex-Microsoft engineer specializing in AI systems and scalable platform architecture.",
    avatar: "MR"
  },
  {
    name: "Dr. Emily Johnson",
    role: "Head of AI Research",
    bio: "PhD in Natural Language Processing, published researcher in career optimization AI.",
    avatar: "EJ"
  },
  {
    name: "David Kim",
    role: "Head of Product",
    bio: "Former LinkedIn product manager with expertise in career tools and user experience.",
    avatar: "DK"
  }
]

const values = [
  {
    icon: <Brain className="h-8 w-8" />,
    title: "AI-First Innovation",
    description: "We leverage cutting-edge artificial intelligence to solve real career challenges with unprecedented accuracy and personalization."
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "User-Centric Design",
    description: "Every feature is built with our users in mind, ensuring intuitive experiences that deliver measurable career advancement."
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Privacy & Security",
    description: "Your career data is sacred. We implement bank-grade security and never share your personal information."
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Global Accessibility",
    description: "Career opportunities shouldn't be limited by geography. Our platform serves professionals worldwide."
  }
]

const milestones = [
  {
    year: "2023",
    title: "Company Founded",
    description: "AIMate was founded with a mission to democratize career advancement through AI technology."
  },
  {
    year: "2024",
    title: "AI Platform Launch",
    description: "Launched our first AI-powered resume analyzer, helping thousands optimize their applications."
  },
  {
    year: "2024",
    title: "SOP Generator Release",
    description: "Introduced Claude-powered statement of purpose generation for graduate school applications."
  },
  {
    year: "2024",
    title: "50K+ Users",
    description: "Reached 50,000+ active users across 40+ countries, with 95% satisfaction rate."
  }
]

export default function AboutPage() {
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
            <Link href="/about" className="text-white">About</Link>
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
              About AIMate
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Empowering Careers Through AI Innovation
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              We're on a mission to democratize career advancement by making professional AI tools 
              accessible to everyone, regardless of background or experience level.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-slate-800/50 border-slate-700 h-full">
                <CardHeader>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full w-fit mb-4">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-white">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    To revolutionize career development by providing AI-powered tools that help 
                    professionals create compelling resumes, statements of purpose, and networking 
                    communications that open doors to new opportunities.
                  </p>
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
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full w-fit mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-white">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    A world where career advancement is based on merit and potential, not access 
                    to expensive career services. We envision AI as the great equalizer in 
                    professional development.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              The principles that guide everything we do at AIMate
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="text-blue-400 mb-4">
                      {value.icon}
                    </div>
                    <CardTitle className="text-white text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Passionate experts in AI, career development, and user experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">{member.avatar}</span>
                    </div>
                    <CardTitle className="text-white text-lg">{member.name}</CardTitle>
                    <p className="text-blue-400 text-sm">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-slate-400 text-lg">
              Key milestones in our mission to transform career development
            </p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex items-center gap-6"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <Card className="bg-slate-800/50 border-slate-700 flex-1">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-2">
                      <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                        {milestone.year}
                      </Badge>
                      <h3 className="text-xl font-semibold text-white">{milestone.title}</h3>
                    </div>
                    <p className="text-slate-400">{milestone.description}</p>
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
              Ready to Transform Your Career?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have already accelerated their careers with AIMate's AI-powered tools.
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
                  Contact Us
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
                Empowering careers through AI innovation.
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