"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/updates", label: "Latest Updates" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/faculty", label: "Our Faculty" },
  { href: "/contact", label: "Contact" },
  { href: "/register", label: "Register" },
]

const courses = [
  { href: "/courses#class-9", label: "Class 9th (PCMB)" },
  { href: "/courses#class-10", label: "Class 10th (PCMB)" },
  { href: "/courses#jee-foundation", label: "JEE Foundation" },
  { href: "/courses#neet-foundation", label: "NEET Foundation" },
]

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61588096752509", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/dopaminetutorials/", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@sampritde-m4e", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="relative bg-dopamine-purple-dark border-t border-dopamine-purple-light/20">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dopamine-purple-dark via-dopamine-purple to-transparent opacity-50 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5">
                <Image
                  src="/logo.jpg"
                  alt="Dopamine Tutorials Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gradient">Dopamine</span>
                <span className="text-xs text-dopamine-lavender -mt-1">Tutorials</span>
              </div>
            </Link>
            <p className="text-dopamine-lavender text-sm leading-relaxed mb-6">
              Empowering students with quality education in Physics, Chemistry, Mathematics & Biology. 
              Building strong foundations for JEE & NEET success.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-dopamine-purple-light/30 flex items-center justify-center text-dopamine-lavender hover:bg-dopamine-magenta hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Courses</h3>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.href}>
                  <Link
                    href={course.href}
                    className="text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                  >
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919062909757"
                  className="flex items-center gap-3 text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                >
                  <Phone className="w-4 h-4 text-dopamine-magenta" />
                  +91-9062909757
                </a>
              </li>
              <li>
                <a
                  href="tel:+919007824313"
                  className="flex items-center gap-3 text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                >
                  <Phone className="w-4 h-4 text-dopamine-magenta" />
                  +91-9007824313
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919062909757"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-dopamine-magenta" />
                  WhatsApp Support
                </a>
              </li>
              <li>
                <a
                  href="mailto:dopaminetutorials@gmail.com"
                  className="flex items-center gap-3 text-dopamine-lavender hover:text-dopamine-magenta transition-colors duration-300 text-sm"
                >
                  <Mail className="w-4 h-4 text-dopamine-magenta" />
                  dopaminetutorials@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-dopamine-lavender text-sm">
                <MapPin className="w-4 h-4 text-dopamine-magenta mt-0.5 flex-shrink-0" />
                <span>Kolkata, West Bengal, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Center Tagline Section */}
        <div className="mt-16 text-center">
          <p className="text-xl md:text-2xl font-bold italic text-dopamine-lavender/90">
            "If you have the <span className="text-gradient text-3xl md:text-4xl not-italic px-1">Will</span>, we've the <span className="text-gradient text-3xl md:text-4xl not-italic px-1">Way</span>..."
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dopamine-purple-light/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dopamine-lavender text-sm">
              © {new Date().getFullYear()} Dopamine Tutorials. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-dopamine-lavender hover:text-dopamine-magenta text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-dopamine-lavender hover:text-dopamine-magenta text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
