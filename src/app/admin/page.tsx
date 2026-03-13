"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Users, 
  UserCheck, 
  BookOpen, 
  TrendingUp,
  ArrowUpRight,
  Calendar,
  Clock,
  Mail
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const stats = [
  {
    icon: Users,
    label: "Total Registrations",
    value: "156",
    change: "+12%",
    color: "text-dopamine-magenta",
    bg: "bg-dopamine-magenta/20",
  },
  {
    icon: UserCheck,
    label: "Active Students",
    value: "89",
    change: "+8%",
    color: "text-dopamine-blue",
    bg: "bg-dopamine-blue/20",
  },
  {
    icon: BookOpen,
    label: "Active Courses",
    value: "4",
    change: "0%",
    color: "text-dopamine-yellow",
    bg: "bg-dopamine-yellow/20",
  },
  {
    icon: TrendingUp,
    label: "Success Rate",
    value: "95%",
    change: "+3%",
    color: "text-green-400",
    bg: "bg-green-400/20",
  },
]

const recentRegistrations = [
  { name: "Rahul Sharma", course: "JEE Foundation", date: "2 hours ago", status: "new" },
  { name: "Priya Gupta", course: "Class 10 PCMB", date: "5 hours ago", status: "contacted" },
  { name: "Amit Kumar", course: "NEET Foundation", date: "1 day ago", status: "enrolled" },
  { name: "Sneha Das", course: "Class 9 PCMB", date: "2 days ago", status: "enrolled" },
]

const upcomingClasses = [
  { subject: "Physics", topic: "Mechanics", time: "10:00 AM", faculty: "Samprit Bhaiya" },
  { subject: "Mathematics", topic: "Calculus", time: "12:00 PM", faculty: "Agnishwar Sir" },
  { subject: "Chemistry", topic: "Organic", time: "2:00 PM", faculty: "Sambit Sir" },
  { subject: "Biology", topic: "Human Physiology", time: "4:00 PM", faculty: "Anish Bhaiya" },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome back!</h1>
          <p className="text-dopamine-lavender">Here's what's happening with your institute today.</p>
        </div>
        <Link href="/admin/registrations">
          <Button variant="gradient">
            View Registrations
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <span className={`text-xs ${stat.change.startsWith("+") ? "text-green-400" : "text-dopamine-lavender"}`}>
                    {stat.change}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-dopamine-lavender">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Registrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <CardTitle className="text-lg">Recent Registrations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRegistrations.map((registration, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-dopamine-purple/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dopamine-magenta to-dopamine-blue flex items-center justify-center text-white font-semibold">
                        {registration.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{registration.name}</p>
                        <p className="text-sm text-dopamine-lavender">{registration.course}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          registration.status === "new"
                            ? "bg-dopamine-magenta/20 text-dopamine-magenta"
                            : registration.status === "contacted"
                            ? "bg-dopamine-blue/20 text-dopamine-blue"
                            : "bg-green-400/20 text-green-400"
                        }`}
                      >
                        {registration.status}
                      </span>
                      <p className="text-xs text-dopamine-lavender mt-1">{registration.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Classes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-dopamine-magenta" />
                Today's Classes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingClasses.map((classItem, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-xl bg-dopamine-purple/30"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-medium">{classItem.subject}</span>
                      <span className="text-xs text-dopamine-lavender flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {classItem.time}
                      </span>
                    </div>
                    <p className="text-sm text-dopamine-lavender">{classItem.topic}</p>
                    <p className="text-xs text-dopamine-magenta mt-1">{classItem.faculty}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/admin/registrations">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Registrations
                </Button>
              </Link>
              <Link href="/admin/courses">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Edit Courses
                </Button>
              </Link>
              <Link href="/admin/settings">
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Settings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
