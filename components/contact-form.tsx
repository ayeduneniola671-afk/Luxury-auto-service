"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, MessageSquare, Send, Check, MapPin, Clock, MessageCircle } from "lucide-react"

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="glass-card text-center p-8">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
          <p className="text-luxury-muted">
            Thank you for reaching out. Our concierge team will respond within 2 hours during business hours.
          </p>
        </Card>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm text-luxury-muted flex items-center gap-2">
            <User className="w-4 h-4" /> Full Name *
          </label>
          <Input
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-luxury-muted flex items-center gap-2">
            <Mail className="w-4 h-4" /> Email *
          </label>
          <Input
            type="email"
            required
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm text-luxury-muted flex items-center gap-2">
            <Phone className="w-4 h-4" /> Phone
          </label>
          <Input
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-luxury-muted flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> Subject *
          </label>
          <Input
            required
            placeholder="Service Inquiry"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm text-luxury-muted flex items-center gap-2">
          <MessageCircle className="w-4 h-4" /> Message *
        </label>
        <Textarea
          required
          placeholder="Tell us about your vehicle and what you need..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>
      <Button type="submit" variant="luxury" size="lg" className="w-full gap-2">
        <Send className="w-4 h-4" />
        Send Message
      </Button>
    </form>
  )
}

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Visit Our Facility</h4>
            <p className="text-luxury-muted text-sm">1234 Performance Drive, Suite 100</p>
            <p className="text-luxury-muted text-sm">Los Angeles, CA 90210</p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Business Hours</h4>
            <p className="text-luxury-muted text-sm">Monday - Saturday: 7:00 AM - 7:00 PM</p>
            <p className="text-luxury-muted text-sm">Sunday: Closed (Emergency available)</p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue shrink-0">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Contact</h4>
            <p className="text-luxury-muted text-sm">Phone: (555) 123-4567</p>
            <p className="text-luxury-muted text-sm">Email: concierge@apexauto.com</p>
            <p className="text-luxury-muted text-sm">WhatsApp: +1 (555) 987-6543</p>
          </div>
        </div>
      </Card>

      <a
        href="https://wa.me/15559876543"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        Chat on WhatsApp
      </a>
    </div>
  )
}