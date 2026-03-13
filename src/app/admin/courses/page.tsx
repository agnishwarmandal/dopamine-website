"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { 
  Plus, 
  Edit, 
  Trash2,
  BookOpen,
  Users,
  Clock,
  Save,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

const coursesData = [
  {
    id: 1,
    title: "Class 9th PCMB",
    description: "Comprehensive coaching for Class 9 students covering all four science subjects",
    duration: "1 Year",
    classes: "3-4 days/week",
    features: ["Physics, Chemistry, Math & Biology", "Conceptual learning approach", "Regular assessments", "Doubt clearing sessions"],
    enrolled: 45,
    active: true,
  },
  {
    id: 2,
    title: "Class 10th PCMB",
    description: "Intensive board exam preparation with focus on scoring maximum marks",
    duration: "1 Year",
    classes: "4-5 days/week",
    features: ["Complete board syllabus coverage", "Previous year paper analysis", "Weekly tests & mock exams", "Personalized attention"],
    enrolled: 52,
    active: true,
  },
  {
    id: 3,
    title: "JEE Foundation",
    description: "Early preparation for JEE with advanced concepts and problem-solving",
    duration: "2 Years",
    classes: "4-5 days/week",
    features: ["Advanced Physics & Mathematics", "JEE pattern questions", "Olympiad preparation", "Problem-solving techniques"],
    enrolled: 35,
    active: true,
  },
  {
    id: 4,
    title: "NEET Foundation",
    description: "Comprehensive preparation for medical entrance with Biology focus",
    duration: "2 Years",
    classes: "4-5 days/week",
    features: ["In-depth Biology coverage", "Chemistry for medical", "Physics concepts", "NCERT mastery"],
    enrolled: 28,
    active: true,
  },
]

export default function CoursesAdminPage() {
  const [courses, setCourses] = useState(coursesData)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)

  const startEdit = (course: typeof coursesData[0]) => {
    setEditingId(course.id)
    setEditData({ ...course })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditData(null)
  }

  const saveEdit = () => {
    if (editData) {
      setCourses(courses.map(c => c.id === editingId ? editData : c))
      setEditingId(null)
      setEditData(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Courses Management</h1>
          <p className="text-dopamine-lavender">Manage and edit course offerings</p>
        </div>
        <Button variant="gradient">
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`bg-dopamine-purple-light/20 border-dopamine-purple-light/30 ${editingId === course.id ? 'ring-2 ring-dopamine-magenta' : ''}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dopamine-magenta to-dopamine-blue flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      {editingId === course.id ? (
                        <Input
                          value={editData?.title}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                          className="text-lg font-semibold"
                        />
                      ) : (
                        <CardTitle>{course.title}</CardTitle>
                      )}
                      <div className="flex items-center gap-4 text-sm text-dopamine-lavender mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {course.enrolled} enrolled
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {editingId === course.id ? (
                      <>
                        <Button variant="ghost" size="sm" onClick={saveEdit}>
                          <Save className="w-4 h-4 text-green-400" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={cancelEdit}>
                          <X className="w-4 h-4 text-red-400" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="ghost" size="sm" onClick={() => startEdit(course)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {editingId === course.id ? (
                  <div className="space-y-4">
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={editData?.description}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        className="mt-1"
                        rows={2}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Duration</Label>
                        <Input
                          value={editData?.duration}
                          onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Classes</Label>
                        <Input
                          value={editData?.classes}
                          onChange={(e) => setEditData({ ...editData, classes: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-dopamine-lavender mb-4">{course.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {course.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-1 text-xs rounded-md bg-dopamine-purple/30 text-dopamine-lavender"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
