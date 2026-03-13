"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { 
  Atom, 
  FlaskConical, 
  Calculator, 
  Dna, 
  ArrowRight,
  Target,
  Zap,
  GraduationCap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const subjects = [
  {
    icon: Atom,
    name: "Physics",
    color: "text-dopamine-blue",
    bg: "bg-dopamine-blue/20",
    border: "border-dopamine-blue/30",
    description: "Master mechanics, thermodynamics, optics & modern physics with conceptual clarity",
  },
  {
    icon: FlaskConical,
    name: "Chemistry",
    color: "text-dopamine-magenta",
    bg: "bg-dopamine-magenta/20",
    border: "border-dopamine-magenta/30",
    description: "Excel in organic, inorganic & physical chemistry with practical applications",
  },
  {
    icon: Calculator,
    name: "Mathematics",
    color: "text-dopamine-yellow",
    bg: "bg-dopamine-yellow/20",
    border: "border-dopamine-yellow/30",
    description: "Build strong foundations in algebra, calculus, geometry & trigonometry",
  },
  {
    icon: Dna,
    name: "Biology",
    color: "text-green-400",
    bg: "bg-green-400/20",
    border: "border-green-400/30",
    description: "Explore life sciences, human biology, botany & zoology in depth",
  },
]

const courses = [
  {
    title: "Class 9th Foundation",
    description: "Comprehensive PCMB coaching for CBSE/ICSE/WBBSE with focus on conceptual understanding",
    features: ["All 4 subjects", "Regular tests", "Doubt clearing sessions", "Study materials included"],
    highlight: "Best for beginners",
  },
  {
    title: "Class 10th Board Prep",
    description: "Intensive preparation for board exams with extensive practice and revision",
    features: ["Board-focused curriculum", "Previous year analysis", "Mock tests", "Personalized attention"],
    highlight: "Board excellence",
  },
  {
    title: "JEE Foundation",
    description: "Early preparation for JEE with advanced concepts and problem-solving techniques",
    features: ["Advanced Physics & Math", "JEE pattern tests", "Olympiad preparation", "Competitive edge"],
    highlight: "Engineering dreams",
  },
  {
    title: "NEET Foundation",
    description: "Medical entrance preparation with focus on Biology, Chemistry & Physics",
    features: ["NCERT mastery", "NEET pattern tests", "Biology deep-dive", "Medical concepts"],
    highlight: "Medical aspirations",
  },
]

export function CoursesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".course-card",
        { opacity: 0, y: 50, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".courses-grid",
            start: "top 80%",
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple via-dopamine-purple-light/20 to-dopamine-purple" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl font-bold italic text-gradient mb-6 animate-pulse"
          >
            "Hard Work Beats Talent, When Talent Doesn't Work Hard!!!"
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dopamine-blue/20 border border-dopamine-blue/30 mb-4"
          >
            <Target className="w-4 h-4 text-dopamine-blue" />
            <span className="text-sm font-medium text-dopamine-lavender">Our Programs</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Courses Designed for <span className="text-gradient">Success</span>
          </h2>
          
          <p className="text-lg text-dopamine-lavender max-w-2xl mx-auto">
            Comprehensive coaching programs tailored for different academic goals and competitive examinations
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`relative p-6 rounded-2xl ${subject.bg} border ${subject.border} backdrop-blur-sm group cursor-pointer`}
            >
              <subject.icon className={`w-10 h-10 ${subject.color} mb-3 group-hover:scale-110 transition-transform`} />
              <h3 className="text-xl font-bold text-white mb-1">{subject.name}</h3>
              <p className="text-sm text-dopamine-lavender opacity-0 group-hover:opacity-100 transition-opacity">
                {subject.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="courses-grid grid md:grid-cols-2 gap-6">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="course-card group"
            >
              <Card className="h-full hover:border-dopamine-magenta/50 transition-all duration-500 hover:shadow-glow-magenta overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dopamine-magenta to-dopamine-blue flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-dopamine-yellow/20 text-dopamine-yellow">
                        {course.highlight}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-xl mt-4 group-hover:text-dopamine-magenta transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-dopamine-lavender">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-dopamine-lavender">
                        <Zap className="w-4 h-4 text-dopamine-magenta" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="ghost" className="w-full group-hover:bg-dopamine-magenta/10" asChild>
                    <Link href="/courses">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="gradient" size="xl" asChild>
            <Link href="/register">
              Enroll Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
