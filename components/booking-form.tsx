"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Car, User, Mail, Phone, MessageSquare, Check, ArrowRight } from "lucide-react"
import { services } from "@/data/services"

const timeSlots = [
  "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
]

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto"
      >
        <Card className="glass-card text-center p-8">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Appointment Confirmed!</h3>
          <p className="text-luxury-muted mb-6">
            We have sent a confirmation to {formData.email}. Our team will contact you within 24 hours to confirm details.
          </p>
          <div className="glass-card p-4 text-left space-y-2 text-sm">
            <p><span className="text-luxury-muted">Service:</span> <span className="text-white">{services.find(s => s.id === formData.service)?.title || formData.service}</span></p>
            <p><span className="text-luxury-muted">Date:</span> <span className="text-white">{formData.date}</span></p>
            <p><span className="text-luxury-muted">Time:</span> <span className="text-white">{formData.time}</span></p>
            <p><span className="text-luxury-muted">Vehicle:</span> <span className="text-white">{formData.vehicle}</span></p>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
              s <= step ? "bg-luxury-blue text-white" : "bg-white/10 text-luxury-muted"
            }`}>
              {s < step ? <Check className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div className={`flex-1 h-1 rounded-full transition-all ${
                s < step ? "bg-luxury-blue" : "bg-white/10"
              }`} />
            )}
          </div>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>
            {step === 1 && "Your Information"}
            {step === 2 && "Select Service"}
            {step === 3 && "Schedule"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Tell us about yourself and your vehicle"}
            {step === 2 && "Choose the service you need"}
            {step === 3 && "Pick your preferred date and time"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-luxury-muted flex items-center gap-2">
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <Input
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-luxury-muted flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone
                    </label>
                    <Input
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-luxury-muted flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-luxury-muted flex items-center gap-2">
                    <Car className="w-4 h-4" /> Vehicle (Year, Make, Model)
                  </label>
                  <Input
                    placeholder="2024 Porsche 911 GT3"
                    value={formData.vehicle}
                    onChange={(e) => updateField("vehicle", e.target.value)}
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid sm:grid-cols-2 gap-3"
              >
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => updateField("service", service.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      formData.service === service.id
                        ? "border-luxury-blue bg-luxury-blue/10"
                        : "border-white/10 hover:border-white/30 bg-white/5"
                    }`}
                  >
                    <h4 className="text-white font-medium text-sm mb-1">{service.title}</h4>
                    <p className="text-luxury-muted text-xs">{service.price} &bull; {service.duration}</p>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-sm text-luxury-muted flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Preferred Date
                  </label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-luxury-muted flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Preferred Time
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => updateField("time", time)}
                        className={`py-2 px-3 rounded-lg text-sm transition-all ${
                          formData.time === time
                            ? "bg-luxury-blue text-white"
                            : "bg-white/5 text-luxury-muted hover:bg-white/10"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-luxury-muted flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> Additional Notes
                  </label>
                  <textarea
                    className="w-full min-h-[100px] rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-luxury-muted focus:border-luxury-blue focus:outline-none focus:ring-2 focus:ring-luxury-blue/20 resize-none"
                    placeholder="Describe any specific issues or requests..."
                    value={formData.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <div className="ml-auto">
              {step < 3 ? (
                <Button variant="luxury" onClick={() => setStep(step + 1)} className="gap-2">
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button variant="luxury" onClick={handleSubmit} className="gap-2">
                  Confirm Booking
                  <Check className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}