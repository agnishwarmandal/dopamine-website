"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const registrations = [
  {
    id: 1,
    name: "Rahul Sharma",
    parentName: "Rajesh Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    class: "10",
    board: "CBSE",
    course: "JEE Foundation",
    status: "new",
    date: "2025-01-15",
  },
  {
    id: 2,
    name: "Priya Gupta",
    parentName: "Suresh Gupta",
    email: "priya@example.com",
    phone: "9876543211",
    class: "9",
    board: "ICSE",
    course: "Class 9 PCMB",
    status: "contacted",
    date: "2025-01-14",
  },
  {
    id: 3,
    name: "Amit Kumar",
    parentName: "Arun Kumar",
    email: "amit@example.com",
    phone: "9876543212",
    class: "10",
    board: "WBBSE",
    course: "NEET Foundation",
    status: "enrolled",
    date: "2025-01-13",
  },
  {
    id: 4,
    name: "Sneha Das",
    parentName: "Subir Das",
    email: "sneha@example.com",
    phone: "9876543213",
    class: "9",
    board: "CBSE",
    course: "Class 9 PCMB",
    status: "enrolled",
    date: "2025-01-12",
  },
  {
    id: 5,
    name: "Vikram Singh",
    parentName: "Vijay Singh",
    email: "vikram@example.com",
    phone: "9876543214",
    class: "10",
    board: "CBSE",
    course: "JEE Foundation",
    status: "new",
    date: "2025-01-11",
  },
]

const statusColors = {
  new: "bg-dopamine-magenta/20 text-dopamine-magenta",
  contacted: "bg-dopamine-blue/20 text-dopamine-blue",
  enrolled: "bg-green-400/20 text-green-400",
  rejected: "bg-red-400/20 text-red-400",
}

const statusIcons = {
  new: Clock,
  contacted: Mail,
  enrolled: CheckCircle,
  rejected: XCircle,
}

export default function RegistrationsPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredRegistrations = registrations.filter((reg) => {
    const matchesSearch = reg.name.toLowerCase().includes(search.toLowerCase()) ||
      reg.email.toLowerCase().includes(search.toLowerCase()) ||
      reg.phone.includes(search)
    const matchesFilter = filter === "all" || reg.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Registrations</h1>
          <p className="text-dopamine-lavender">Manage student registrations and inquiries</p>
        </div>
        <Button variant="gradient">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total", count: registrations.length, color: "text-white" },
          { label: "New", count: registrations.filter(r => r.status === "new").length, color: "text-dopamine-magenta" },
          { label: "Contacted", count: registrations.filter(r => r.status === "contacted").length, color: "text-dopamine-blue" },
          { label: "Enrolled", count: registrations.filter(r => r.status === "enrolled").length, color: "text-green-400" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
              <CardContent className="p-4 text-center">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
                <p className="text-sm text-dopamine-lavender">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dopamine-lavender" />
              <Input
                placeholder="Search by name, email, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {["all", "new", "contacted", "enrolled"].map((status) => (
                <Button
                  key={status}
                  variant={filter === status ? "gradient" : "ghost"}
                  size="sm"
                  onClick={() => setFilter(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30 overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dopamine-purple/50">
                <tr>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Student</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Contact</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Class</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Course</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Status</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Date</th>
                  <th className="text-left p-4 text-dopamine-lavender font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((registration, index) => {
                  const StatusIcon = statusIcons[registration.status as keyof typeof statusIcons]
                  return (
                    <motion.tr
                      key={registration.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-t border-dopamine-purple-light/30 hover:bg-dopamine-purple/30"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dopamine-magenta to-dopamine-blue flex items-center justify-center text-white font-semibold">
                            {registration.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-medium">{registration.name}</p>
                            <p className="text-xs text-dopamine-lavender">{registration.parentName}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <p className="text-sm text-white flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {registration.email}
                          </p>
                          <p className="text-sm text-dopamine-lavender flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {registration.phone}
                          </p>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-white">Class {registration.class}</p>
                        <p className="text-xs text-dopamine-lavender">{registration.board}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-white">{registration.course}</p>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusColors[registration.status as keyof typeof statusColors]}`}>
                          <StatusIcon className="w-3 h-3" />
                          {registration.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <p className="text-dopamine-lavender flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {registration.date}
                        </p>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
