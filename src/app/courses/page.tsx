"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Atom, 
  FlaskConical, 
  Calculator, 
  Dna,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  BookOpen
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const courses = [
  {
    id: "class-9",
    title: "Class 9th PCMB",
    description: "Comprehensive coaching for Class 9 students covering all four science subjects",
    icon: BookOpen,
    color: "from-dopamine-blue to-dopamine-blue-light",
    features: [
      "Physics, Chemistry, Math & Biology",
      "Conceptual learning approach",
      "Regular assessments",
      "Doubt clearing sessions",
      "Study materials provided",
      "CBSE/ICSE/WBBSE aligned",
    ],
    duration: "1 Year",
    classes: "3-4 days/week",
  },
  {
    id: "class-10",
    title: "Class 10th PCMB",
    description: "Intensive board exam preparation with focus on scoring maximum marks",
    icon: BookOpen,
    color: "from-dopamine-magenta to-dopamine-magenta-light",
    features: [
      "Complete board syllabus coverage",
      "Previous year paper analysis",
      "Weekly tests & mock exams",
      "Personalized attention",
      "Revision sessions",
      "Practical lab sessions",
    ],
    duration: "1 Year",
    classes: "4-5 days/week",
  },
  {
    id: "jee-foundation",
    title: "JEE Foundation",
    description: "Early preparation for JEE with advanced concepts and problem-solving",
    icon: Atom,
    color: "from-dopamine-yellow to-dopamine-yellow-light",
    features: [
      "Advanced Physics & Mathematics",
      "JEE pattern questions",
      "Olympiad preparation",
      "Problem-solving techniques",
      "Competitive exam mindset",
      "Regular mock tests",
    ],
    duration: "2 Years",
    classes: "4-5 days/week",
  },
  {
    id: "neet-foundation",
    title: "NEET Foundation",
    description: "Comprehensive preparation for medical entrance with Biology focus",
    icon: Dna,
    color: "from-green-500 to-green-400",
    features: [
      "In-depth Biology coverage",
      "Chemistry for medical",
      "Physics concepts",
      "NCERT mastery",
      "NEET pattern tests",
      "Regular revision",
    ],
    duration: "2 Years",
    classes: "4-5 days/week",
  },
]

const subjects = [
  { icon: Atom, name: "Physics", color: "text-dopamine-blue" },
  { icon: FlaskConical, name: "Chemistry", color: "text-dopamine-magenta" },
  { icon: Calculator, name: "Mathematics", color: "text-dopamine-yellow" },
  { icon: Dna, name: "Biology", color: "text-green-400" },
]

export default function CoursesPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-gradient">Courses</span>
            </h1>
            <p className="text-xl text-dopamine-lavender max-w-2xl mx-auto">
              Comprehensive programs designed to build strong foundations and prepare you for academic excellence
            </p>
          </motion.div>

          {/* Subjects */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-dopamine-purple-light/30 border border-dopamine-purple-light/30"
              >
                <subject.icon className={`w-5 h-5 ${subject.color}`} />
                <span className="text-white font-medium">{subject.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                id={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-dopamine-purple/50 border-dopamine-purple-light/30 hover:border-dopamine-magenta/50 transition-all duration-300 overflow-hidden group">
                  {/* Gradient header */}
                  <div className={`h-2 bg-gradient-to-r ${course.color}`} />
                  
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                        <course.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex gap-2">
                        <div className="flex items-center gap-1 text-xs text-dopamine-lavender">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-2xl mt-4 group-hover:text-dopamine-magenta transition-colors">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="text-dopamine-lavender">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-dopamine-lavender mb-4">
                      <Users className="w-4 h-4" />
                      {course.classes}
                    </div>

                    <ul className="space-y-2 mb-6">
                      {course.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-dopamine-lavender">
                          <CheckCircle className="w-4 h-4 text-dopamine-magenta mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link href="/register">
                      <Button variant="gradient" className="w-full">
                        Enroll Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-dopamine-magenta/20 via-dopamine-purple to-dopamine-blue/20 rounded-2xl p-8 border border-dopamine-purple-light/30"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Not Sure Which Course to Choose?
            </h2>
            <p className="text-dopamine-lavender mb-6">
              Contact us for a free consultation and we'll help you find the perfect program for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
              <Button variant="gradient" size="lg" asChild>
                <a href="https://wa.me/919062909757" target="_blank" rel="noopener noreferrer">
                  WhatsApp Consultation
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
