"use client"

import React from "react"
import { motion } from "framer-motion"
import { 
  Target, 
  Eye, 
  Heart, 
  Award,
  Users,
  BookOpen,
  Lightbulb,
  Rocket
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Modern teaching methods that make learning engaging and effective",
  },
  {
    icon: Heart,
    title: "Dedication",
    description: "Committed to every student's success with personalized attention",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Striving for the highest standards in education and results",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a supportive learning environment for all students",
  },
]

const milestones = [
  { year: "2020", event: "Founded with a vision to transform education" },
  { year: "2021", event: "Expanded to include JEE & NEET foundation courses" },
  { year: "2022", event: "Reached 200+ students with excellent results" },
  { year: "2023", event: "Established expert faculty team across all subjects" },
  { year: "2024", event: "Achieved 95% success rate in board exams" },
  { year: "2025", event: "Growing stronger with 500+ students" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple-light/20 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-gradient">Dopamine Tutorials</span>
            </h1>
            <p className="text-xl text-dopamine-lavender max-w-3xl mx-auto">
              Empowering students with quality education since 2020. We believe every student 
              has the potential to excel with the right guidance and support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-dopamine-purple/50 border-dopamine-magenta/30">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-dopamine-magenta/20 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-dopamine-magenta" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-dopamine-lavender leading-relaxed">
                    To provide accessible, high-quality education that empowers students to achieve 
                    their academic goals. We aim to build strong foundations in Physics, Chemistry, 
                    Mathematics, and Biology, preparing students not just for exams, but for lifelong 
                    learning and success.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-dopamine-purple/50 border-dopamine-blue/30">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-dopamine-blue/20 flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6 text-dopamine-blue" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-dopamine-lavender leading-relaxed">
                    To be the leading coaching institute that transforms students into confident, 
                    knowledgeable individuals ready to excel in competitive examinations and 
                    pursue their dreams in engineering, medical, and scientific fields.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-dopamine-purple-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-dopamine-lavender">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-dopamine-purple/50 border-dopamine-purple-light/30 hover:border-dopamine-magenta/50 transition-colors">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-dopamine-magenta to-dopamine-blue flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-sm text-dopamine-lavender">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-dopamine-lavender">From a vision to a growing institution</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-dopamine-magenta via-dopamine-blue to-dopamine-yellow" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}
                >
                  <div className="bg-dopamine-purple/50 border border-dopamine-purple-light/30 rounded-xl p-4">
                    <span className="text-dopamine-yellow font-bold text-lg">{milestone.year}</span>
                    <p className="text-dopamine-lavender mt-1">{milestone.event}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-dopamine-magenta border-4 border-dopamine-purple" />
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
          >
            <Rocket className="w-16 h-16 text-dopamine-magenta mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Journey?</h2>
            <p className="text-dopamine-lavender mb-8">
              Be a part of our growing family and unlock your academic potential
            </p>
            <Button variant="gradient" size="xl" asChild>
              <a href="/register">
                Register Now
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
