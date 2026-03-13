"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Clock, User, Phone, MessageSquare, Bell, Share2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const updates = [
  {
    id: 1,
    type: "Workshop",
    title: "Free Physics Workshop: Mastering Basic Concepts",
    date: "Sunday, 15th March",
    time: "6:00 PM",
    faculty: "Samprit Bhaiya",
    image: "/workshop-header.jpg",
    content: "Dear Students,\n\nIs booking your seat for the Free Physics Workshop bothering you?\nCall 9007824313 / 9062909757 to enroll and get the details.\n\nThe workshop is absolutely free of cost.\n\nFaculty: Samprit Bhaiya\nTime: 6:00 PM\nDate: Sunday, 15th March",
    featured: true,
  }
]

export default function UpdatesPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple/50 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Latest <span className="text-gradient">Updates</span>
            </h1>
            <p className="text-xl text-dopamine-lavender max-w-2xl mx-auto">
              Stay informed about our latest workshops, academic news, and important announcements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {updates.map((update, index) => (
              <motion.article
                key={update.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="bg-dopamine-purple/40 border-dopamine-purple-light/30 overflow-hidden hover:border-dopamine-magenta/50 transition-all duration-500 shadow-xl backdrop-blur-sm">
                  <div className="relative min-h-[500px] w-full overflow-hidden bg-black/20">
                    <Image
                      src={update.image}
                      alt={update.title}
                      fill
                      className="object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-4 py-1.5 rounded-full bg-dopamine-magenta text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        {update.type}
                      </span>
                    </div>
                  </div>

                  <CardHeader className="p-8">
                    <div className="flex flex-wrap gap-4 text-sm text-dopamine-lavender mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-dopamine-magenta" />
                        {update.date}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-dopamine-magenta" />
                        {update.time}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-dopamine-magenta" />
                        {update.faculty}
                      </div>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-white mb-6 group-hover:text-dopamine-magenta transition-colors">
                      {update.title}
                    </CardTitle>
                    <div className="prose prose-invert max-w-none">
                      {update.content.split('\n').map((line, i) => (
                        <p key={i} className="text-dopamine-lavender leading-relaxed mb-4">
                          {line}
                        </p>
                      ))}
                    </div>
                  </CardHeader>

                  <CardContent className="p-8 pt-0 border-t border-dopamine-purple-light/10 mt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <Button variant="outline" className="borderColor-dopamine-magenta/50 hover:bg-dopamine-magenta/10" asChild>
                        <a href="tel:+919007824313">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Now
                        </a>
                      </Button>
                      <Button variant="outline" className="borderColor-green-500/50 hover:bg-green-500/10" asChild>
                        <a href="https://wa.me/919062909757" target="_blank" rel="noopener noreferrer">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          WhatsApp
                        </a>
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="gradient" asChild>
                        <Link href="/register">
                          Enroll for Free
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>

          {/* Load More Placeholder */}
          <div className="mt-16 py-12 text-center border-t border-dopamine-purple-light/20">
            <Bell className="w-8 h-8 text-dopamine-lavender opacity-30 mx-auto mb-4" />
            <p className="text-dopamine-lavender opacity-50">
              More updates and blogs coming soon. Stay tuned!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
