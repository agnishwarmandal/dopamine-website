"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  BookOpen, 
  MessageSquare,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { submitToGoogleSheets } from "@/lib/google-sheets"

const schema = z.object({
  studentName: z.string().min(2, "Name must be at least 2 characters"),
  parentName: z.string().min(2, "Parent/Guardian name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  class: z.string().min(1, "Please select a class"),
  board: z.string().min(1, "Please select a board"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Academic Details", icon: GraduationCap },
  { id: 3, title: "Course Selection", icon: BookOpen },
]

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      studentName: "",
      parentName: "",
      email: "",
      phone: "",
      class: "",
      board: "",
      course: "",
      message: "",
    },
  })

  const watchedValues = watch()

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    
    const result = await submitToGoogleSheets({
      ...data,
      message: data.message || "",
      timestamp: new Date().toISOString(),
    })

    setIsSubmitting(false)

    if (result.success) {
      setIsSuccess(true)
    }
  }

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <h1 className="text-3xl font-bold text-white mb-4">
              Registration Successful!
            </h1>
            
            <p className="text-dopamine-lavender mb-8 max-w-md mx-auto">
              Thank you for registering with Dopamine Tutorials. Our team will contact you shortly with further details.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gradient" onClick={() => setIsSuccess(false)}>
                Register Another Student
              </Button>
              <Button variant="outline" onClick={() => window.location.href = "/"}>
                Back to Home
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Student <span className="text-gradient">Registration</span>
          </h1>
          <p className="text-dopamine-lavender">
            Fill out the form below to enroll at Dopamine Tutorials
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center mb-8"
        >
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    currentStep >= step.id
                      ? "bg-dopamine-magenta text-white"
                      : "bg-dopamine-purple-light/30 text-dopamine-lavender"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs mt-2 ${currentStep >= step.id ? "text-white" : "text-dopamine-lavender"}`}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 transition-colors duration-300 ${
                    currentStep > step.id ? "bg-dopamine-magenta" : "bg-dopamine-purple-light/30"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-dopamine-purple/50 border-dopamine-purple-light/30">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  {/* Step 1: Personal Info */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <Label htmlFor="studentName">Student Name</Label>
                        <div className="relative mt-1">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dopamine-lavender" />
                          <Input
                            id="studentName"
                            {...register("studentName")}
                            placeholder="Enter student's full name"
                            className="pl-10"
                          />
                        </div>
                        {errors.studentName && (
                          <p className="text-red-400 text-sm mt-1">{errors.studentName.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="parentName">Parent/Guardian Name</Label>
                        <div className="relative mt-1">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dopamine-lavender" />
                          <Input
                            id="parentName"
                            {...register("parentName")}
                            placeholder="Enter parent/guardian name"
                            className="pl-10"
                          />
                        </div>
                        {errors.parentName && (
                          <p className="text-red-400 text-sm mt-1">{errors.parentName.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative mt-1">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dopamine-lavender" />
                          <Input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="Enter email address"
                            className="pl-10"
                          />
                        </div>
                        {errors.email && (
                          <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative mt-1">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dopamine-lavender" />
                          <Input
                            id="phone"
                            type="tel"
                            {...register("phone")}
                            placeholder="Enter 10-digit phone number"
                            className="pl-10"
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Academic Details */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <Label>Class</Label>
                        <Select onValueChange={(value) => setValue("class", value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select your class" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9">Class 9th</SelectItem>
                            <SelectItem value="10">Class 10th</SelectItem>
                            <SelectItem value="11">Class 11th</SelectItem>
                            <SelectItem value="12">Class 12th</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.class && (
                          <p className="text-red-400 text-sm mt-1">{errors.class.message}</p>
                        )}
                      </div>

                      <div>
                        <Label>Board</Label>
                        <Select onValueChange={(value) => setValue("board", value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select your board" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CBSE">CBSE</SelectItem>
                            <SelectItem value="ICSE">ICSE</SelectItem>
                            <SelectItem value="WBBSE">WBBSE</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.board && (
                          <p className="text-red-400 text-sm mt-1">{errors.board.message}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Course Selection */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <Label>Course</Label>
                        <Select onValueChange={(value) => setValue("course", value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select your course" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="class9-pcmb">Class 9th PCMB</SelectItem>
                            <SelectItem value="class10-pcmb">Class 10th PCMB</SelectItem>
                            <SelectItem value="jee-foundation">JEE Foundation</SelectItem>
                            <SelectItem value="neet-foundation">NEET Foundation</SelectItem>
                            <SelectItem value="physics-only">Physics Only</SelectItem>
                            <SelectItem value="chemistry-only">Chemistry Only</SelectItem>
                            <SelectItem value="math-only">Mathematics Only</SelectItem>
                            <SelectItem value="biology-only">Biology Only</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.course && (
                          <p className="text-red-400 text-sm mt-1">{errors.course.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="message">Additional Message (Optional)</Label>
                        <Textarea
                          id="message"
                          {...register("message")}
                          placeholder="Any specific requirements or questions?"
                          className="mt-1"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {currentStep > 1 ? (
                    <Button type="button" variant="ghost" onClick={prevStep}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 3 ? (
                    <Button type="button" variant="gradient" onClick={nextStep}>
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="gradient" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Registration
                          <CheckCircle className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8 text-dopamine-lavender text-sm"
        >
          <p>Need help? Contact us at</p>
          <a href="tel:+919062909757" className="text-dopamine-magenta hover:underline">
            +91-9062909757
          </a>
          {" | "}
          <a href="https://wa.me/919062909757" target="_blank" rel="noopener noreferrer" className="text-dopamine-magenta hover:underline">
            WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  )
}
