"use client"

import React from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Award, BookOpen, Mail, Linkedin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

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

function FacultyCard({ faculty, index }: { faculty: typeof facultyData[0]; index: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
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
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative rounded-2xl bg-dopamine-purple/50 border-2 ${faculty.borderColor} overflow-hidden group h-full flex flex-col`}
      >
        {/* Image */}
        <div className="relative h-96 overflow-hidden flex-shrink-0">
          {/* Logo Background */}
          <div className="absolute inset-0 bg-dopamine-purple/80">
            <div className="absolute inset-0 bg-gradient-to-tr from-dopamine-blue/10 via-transparent to-dopamine-magenta/10 opacity-80" />
            <Image
              src="/logo.jpg"
              alt="Background Logo"
              fill
              className="object-contain p-8 opacity-[0.08] transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dopamine-purple via-transparent to-transparent z-10" />
          <Image
            src={faculty.image}
            alt={faculty.name}
            fill
            className="object-contain object-bottom transition-transform duration-500 z-20 group-hover:scale-105"
          />
          <div className={`absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-gradient-to-r ${faculty.color} text-white text-sm font-semibold`}>
            {faculty.subject}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-2xl font-bold text-white mb-2">{faculty.name}</h3>
          <p className="text-dopamine-lavender mb-4">{faculty.description}</p>

          {/* Qualifications */}
          <div className="flex flex-wrap gap-2 mb-6">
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
            <div className="w-10 h-10 rounded-lg bg-dopamine-purple-light/30 flex items-center justify-center text-dopamine-lavender hover:text-dopamine-magenta transition-colors cursor-pointer">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-lg bg-dopamine-purple-light/30 flex items-center justify-center text-dopamine-lavender hover:text-dopamine-magenta transition-colors cursor-pointer">
              <Mail className="w-5 h-5" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function FacultyPage() {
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
              Meet Our <span className="text-gradient">Faculty</span>
            </h1>
            <p className="text-xl text-dopamine-lavender max-w-2xl mx-auto">
              Learn from experienced educators who are passionate about teaching and dedicated to your success
            </p>
          </motion.div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {facultyData.map((faculty, index) => (
              <FacultyCard key={faculty.name} faculty={faculty} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-dopamine-purple/50 border border-dopamine-purple-light/30 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Join Our Team</h2>
            <p className="text-dopamine-lavender mb-6">
              Are you passionate about teaching? We're always looking for talented educators to join our growing team.
            </p>
            <a
              href="mailto:dopaminetutorials@gmail.com"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-dopamine-magenta text-white font-semibold hover:bg-dopamine-magenta-light transition-colors"
            >
              <Mail className="w-5 h-5 mr-2" />
              dopaminetutorials@gmail.com
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
