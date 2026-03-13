"use client"

import { Hero } from "@/components/sections/hero"
import { CoursesSection } from "@/components/sections/courses"
import { FacultySection } from "@/components/sections/faculty"
import { WhyChooseSection } from "@/components/sections/why-choose"
import { CTASection } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoursesSection />
      <FacultySection />
      <WhyChooseSection />
      <CTASection />
    </>
  )
}
