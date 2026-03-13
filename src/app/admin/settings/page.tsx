"use client"

import React from "react"
import { motion } from "framer-motion"
import { 
  Settings, 
  Bell, 
  Mail, 
  Phone, 
  Globe,
  Shield,
  Save,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-dopamine-lavender">Manage your institute settings and preferences</p>
        </div>
        <Button variant="gradient">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-dopamine-magenta/20 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-dopamine-magenta" />
                </div>
                <div>
                  <CardTitle>General Settings</CardTitle>
                  <CardDescription>Basic institute information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="instituteName">Institute Name</Label>
                <Input
                  id="instituteName"
                  defaultValue="Dopamine Tutorials"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  defaultValue="Unlock Your Academic Potential"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  defaultValue="Premium PCMB coaching for Classes 9th & 10th with specialized JEE & NEET Foundation programs."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-dopamine-blue/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-dopamine-blue" />
                </div>
                <div>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Contact details displayed on website</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone1">Primary Phone</Label>
                  <Input
                    id="phone1"
                    defaultValue="+91-9062909757"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone2">Secondary Phone</Label>
                  <Input
                    id="phone2"
                    defaultValue="+91-9007824313"
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="dopaminetutorials@gmail.com"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="whatsapp">WhatsApp Number</Label>
                <Input
                  id="whatsapp"
                  defaultValue="+91-9062909757"
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Google Sheets Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-dopamine-yellow/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-dopamine-yellow" />
                </div>
                <div>
                  <CardTitle>Google Sheets Integration</CardTitle>
                  <CardDescription>Registration data submission</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="scriptUrl">Google Script URL</Label>
                <Input
                  id="scriptUrl"
                  type="url"
                  placeholder="https://script.google.com/macros/s/..."
                  className="mt-1"
                />
                <p className="text-xs text-dopamine-lavender mt-1">
                  Deploy your Google Apps Script as a web app and paste the URL here
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Test Connection
                </Button>
                <Button variant="ghost" size="sm">
                  View Setup Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-400/20 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Alert and notification preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-dopamine-purple/30">
                <div>
                  <p className="text-white font-medium">New Registration Alerts</p>
                  <p className="text-xs text-dopamine-lavender">Get notified when a new student registers</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-dopamine-purple-light rounded-full peer peer-checked:bg-dopamine-magenta peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-dopamine-purple/30">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-xs text-dopamine-lavender">Receive updates via email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-dopamine-purple-light rounded-full peer peer-checked:bg-dopamine-magenta peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-dopamine-purple/30">
                <div>
                  <p className="text-white font-medium">WhatsApp Notifications</p>
                  <p className="text-xs text-dopamine-lavender">Send WhatsApp alerts for new registrations</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-dopamine-purple-light rounded-full peer peer-checked:bg-dopamine-magenta peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="bg-dopamine-purple-light/20 border-dopamine-purple-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-400/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>Admin access and security settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="adminEmail">Admin Email</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    defaultValue="dopaminetutorials@gmail.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="adminPassword">Change Password</Label>
                  <Input
                    id="adminPassword"
                    type="password"
                    placeholder="Enter new password"
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
