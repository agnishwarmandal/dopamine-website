"use client"

import React, { useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { 
  BookOpen, 
  Users, 
  Target, 
  Clock, 
  Award,
  Lightbulb,
  Heart,
  Zap
} from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    description: "Well-structured syllabus covering all topics with conceptual depth",
    color: "text-dopamine-blue",
    bg: "bg-dopamine-blue/20",
  },
  {
    icon: Users,
    title: "Small Batch Sizes",
    description: "Personalized attention with limited students per batch",
    color: "text-dopamine-magenta",
    bg: "bg-dopamine-magenta/20",
  },
  {
    icon: Target,
    title: "Exam-Focused Approach",
    description: "Strategic preparation for boards and competitive exams",
    color: "text-dopamine-yellow",
    bg: "bg-dopamine-yellow/20",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Multiple batch timings to suit every student's schedule",
    color: "text-green-400",
    bg: "bg-green-400/20",
  },
  {
    icon: Award,
    title: "Expert Faculty",
    description: "Learn from experienced educators with proven track records",
    color: "text-dopamine-lavender",
    bg: "bg-dopamine-lavender/20",
  },
  {
    icon: Lightbulb,
    title: "Conceptual Clarity",
    description: "Focus on understanding, not memorization",
    color: "text-dopamine-blue",
    bg: "bg-dopamine-blue/20",
  },
  {
    icon: Heart,
    title: "Student-Centric",
    description: "Your success is our primary goal and commitment",
    color: "text-dopamine-magenta",
    bg: "bg-dopamine-magenta/20",
  },
  {
    icon: Zap,
    title: "Regular Assessments",
    description: "Continuous evaluation to track and improve performance",
    color: "text-dopamine-yellow",
    bg: "bg-dopamine-yellow/20",
  },
]

// Animated Counter Component
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && ref.current) {
      gsap.fromTo(
        ref.current,
        { innerText: 0 },
        {
          innerText: value,
          duration: 2,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
          },
        }
      )
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  )
}

const stats = [
  { value: 500, suffix: "+", label: "Students Trained" },
  { value: 4, suffix: "", label: "Expert Faculty" },
  { value: 95, suffix: "%", label: "Success Rate" },
  { value: 6, suffix: "+", label: "Years Experience" },
]

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple via-dopamine-purple-light/10 to-dopamine-purple" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dopamine-yellow/20 border border-dopamine-yellow/30 mb-4"
          >
            <Lightbulb className="w-4 h-4 text-dopamine-yellow" />
            <span className="text-sm font-medium text-dopamine-lavender">Why Choose Us</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            The <span className="text-gradient">Dopamine</span> Difference
          </h2>

          <p className="text-lg text-dopamine-lavender max-w-2xl mx-auto">
            We don't just teach, we inspire. Our unique approach ensures every student reaches their full potential
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-dopamine-purple-light/20 border border-dopamine-purple-light/30"
            >
              <div className="text-4xl sm:text-5xl font-bold text-gradient mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-dopamine-lavender">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group p-6 rounded-2xl bg-dopamine-purple/50 border border-dopamine-purple-light/30 hover:border-dopamine-magenta/50 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-dopamine-magenta transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-dopamine-lavender">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
