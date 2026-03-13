"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Play, Sparkles, BookOpen, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroScene } from "@/components/3d/scene"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const stats = [
  { icon: Users, value: "500+", label: "Students" },
  { icon: BookOpen, value: "4", label: "Subjects" },
  { icon: Award, value: "100%", label: "Dedication" },
]

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text on load
      gsap.fromTo(
        ".hero-text",
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
      )

      // Parallax effect on scroll
      gsap.to(".hero-content", {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <HeroScene />

      {/* Content */}
      <div className="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div ref={textRef} className="text-center">

          {/* Main Heading */}
          <h1 className="hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Unlock Your </span>
            <span className="text-gradient">Academic</span>
            <br />
            <span className="text-white">Potential with </span>
            <span className="text-gradient">Dopamine</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-text text-lg sm:text-xl text-dopamine-lavender max-w-3xl mx-auto mb-8 leading-relaxed">
            Premium PCMB coaching for Classes 9th & 10th with specialized JEE & NEET Foundation programs. 
            CBSE, ICSE, WBBSE Boards covered with expert faculty.
          </p>

          {/* CTA Buttons */}
          <div className="hero-text flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="gradient" size="xl" className="group" asChild>
              <Link href="/register">
                Register Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" className="group" asChild>
              <Link href="/courses">
                <Play className="w-5 h-5 mr-2" />
                Explore Courses
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="hero-text grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-dopamine-purple-light/30 mb-3">
                  <stat.icon className="w-6 h-6 text-dopamine-magenta" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-dopamine-lavender">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-dopamine-lavender">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-dopamine-magenta/50 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-dopamine-magenta" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
