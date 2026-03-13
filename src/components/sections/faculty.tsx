"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Linkedin, Mail, Award, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const facultyData = [
  {
    name: "Samprit Bhaiya",
    subject: "Physics",
    image: "/images/faculty/physics_transparent.png",
    bgImage: "/images/faculty/physics_bg.png",
    description: "Physics Olympiad Ranker with exceptional grasp of physics concepts, making learning relatable for peers",
    qualifications: ["JEE/ NEET Foundation and Boards Guide", "Physics Coach", "Aptitude Creator", "Mechanics Guru", "Conceptual Expert"],
    color: "from-dopamine-blue to-dopamine-blue-light",
    borderColor: "border-dopamine-blue/50",
  },
  {
    name: "Agnishwar Bhaiya",
    subject: "Mathematics",
    image: "/images/faculty/math_transparent.png",
    bgImage: "/images/faculty/math_bg.png",
    description: "Ram Krishna Mission Vidyalaya Narendrapur alumni and an Engineering graduate with expertise in mathematical concepts and problem-solving techniques",
    qualifications: ["JEE Foundation and Boards Guide", "Mathematics Coach", "Trigonometry Guru", "Conceptual Expert"],
    color: "from-dopamine-yellow to-dopamine-yellow-light",
    borderColor: "border-dopamine-yellow/50",
  },
  {
    name: "Anish Bhaiya",
    subject: "Biology",
    image: "/images/faculty/biology_transparent.png",
    bgImage: "/images/faculty/biology_bg.png",
    description: "Ram Krishna Mission Vidyalaya Narendrapur alumni with deep passion for Biology, making easier for students to grasp complex concepts",
    qualifications: ["NEET Foundation and Boards Guide", "Biology Coach", "Anatomy Guru", "Peer Tutor", "Conceptual Expert"],
    color: "from-green-500 to-green-400",
    borderColor: "border-green-500/50",
  },
  {
    name: "Sambit Bhaiya",
    subject: "Chemistry",
    image: "/images/faculty/chemistry_transparent.png",
    bgImage: "/images/faculty/chemistry_bg.png",
    description: "An Engineering graduate with strong foundation in chemistry, making complex reactions simple",
    qualifications: ["JEE/ NEET Foundation and Boards Guide", "Chemistry Mentor", "Organic Guru", "Conceptual Expert"],
    color: "from-dopamine-magenta to-dopamine-magenta-light",
    borderColor: "border-dopamine-magenta/50",
  },
]

// 3D Tilt Card Component
function FacultyCard({ faculty, index }: { faculty: typeof facultyData[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative rounded-2xl bg-dopamine-purple/50 border-2 ${faculty.borderColor} overflow-hidden cursor-pointer transition-all duration-300 h-full ${isHovered ? 'shadow-2xl' : ''}`}
      >
        {/* Glow effect */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${faculty.color} opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-20' : ''}`}
        />

        {/* Image */}
        <div className="relative w-full h-96 overflow-hidden flex-shrink-0">
          {/* Logo Background */}
          <div className="absolute inset-0 bg-dopamine-purple/80">
            <div className="absolute inset-0 bg-gradient-to-tr from-dopamine-blue/10 via-transparent to-dopamine-magenta/10 opacity-80" />
            <Image
              src="/logo.jpg"
              alt="Background Logo"
              fill
              className="object-contain p-8 opacity-[0.08] transition-transform duration-700"
              style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dopamine-purple via-transparent to-transparent z-10" />
          <Image
            src={faculty.image}
            alt={faculty.name}
            fill
            className="object-contain object-bottom transition-transform duration-500 z-20"
            style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
          />
          
          {/* Subject Badge */}
          <div className="absolute top-4 left-4 z-20">
            <span className={`px-3 py-1 text-sm font-semibold rounded-full bg-gradient-to-r ${faculty.color} text-white`}>
              {faculty.subject}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col" style={{ transform: "translateZ(50px)" }}>
          <h3 className="text-xl font-bold text-white mb-2">{faculty.name}</h3>
          <p className="text-sm text-dopamine-lavender mb-4">{faculty.description}</p>

          {/* Qualifications */}
          <div className="flex flex-wrap gap-2 mb-4">
            {faculty.qualifications.map((qual) => (
              <span
                key={qual}
                className="px-2 py-1 text-xs rounded-md bg-dopamine-purple-light/30 text-dopamine-lavender"
              >
                {qual}
              </span>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-dopamine-purple-light/30 flex items-center justify-center text-dopamine-lavender hover:text-dopamine-magenta transition-colors">
              <Award className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-lg bg-dopamine-purple-light/30 flex items-center justify-center text-dopamine-lavender hover:text-dopamine-magenta transition-colors">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '100%' : '-100%' }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>
    </motion.div>
  )
}

export function FacultySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dopamine-purple" />
      <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple-light/10 via-transparent to-dopamine-purple-light/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dopamine-magenta/20 border border-dopamine-magenta/30 mb-4"
          >
            <Award className="w-4 h-4 text-dopamine-magenta" />
            <span className="text-sm font-medium text-dopamine-lavender">Expert Faculty</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our <span className="text-gradient">Educators</span>
          </h2>

          <p className="text-lg text-dopamine-lavender max-w-2xl mx-auto">
            Learn from experienced educators who are passionate about teaching and dedicated to your success
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facultyData.map((faculty, index) => (
            <FacultyCard key={faculty.name} faculty={faculty} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
