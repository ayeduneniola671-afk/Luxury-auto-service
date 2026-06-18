"use client"

import { AnimatedSection } from "@/components/animated-section"
import { BookingForm } from "@/components/booking-form"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, Shield, Car, Check } from "lucide-react"

export default function BookingPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">
            <Calendar className="w-4 h-4 mr-1" />
            Book Now
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Schedule Your <span className="gradient-text">Service</span>
          </h1>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Book your appointment in minutes. Our team will confirm within 2 hours during business hours.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left">
              <BookingForm />
            </AnimatedSection>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <AnimatedSection direction="right">
              <Card className="glass-card">
                <CardContent className="p-6 space-y-6">
                  <h3 className="text-white font-semibold text-lg">What to Expect</h3>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-luxury-blue/10 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4 text-luxury-blue" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">Quick Confirmation</p>
                        <p className="text-luxury-muted text-xs">We'll confirm within 2 hours</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-luxury-blue/10 flex items-center justify-center shrink-0">
                        <Car className="w-4 h-4 text-luxury-blue" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">Free Pickup</p>
                        <p className="text-luxury-muted text-xs">Within 25 miles of our facility</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-luxury-blue/10 flex items-center justify-center shrink-0">
                        <Shield className="w-4 h-4 text-luxury-blue" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">3-Year Warranty</p>
                        <p className="text-luxury-muted text-xs">On all parts and labor</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-luxury-blue/10 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-luxury-blue" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">Real-Time Updates</p>
                        <p className="text-luxury-muted text-xs">Track progress via our app</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2} direction="right">
              <Card className="glass-card">
                <CardContent className="p-6">
                  <h3 className="text-white font-semibold text-lg mb-4">Need Help?</h3>
                  <p className="text-luxury-muted text-sm mb-4">
                    Our concierge team is available to help you choose the right service for your vehicle.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="text-white">
                      <span className="text-luxury-muted">Phone:</span>{" "}
                      <a href="tel:+15551234567" className="text-luxury-blue hover:underline">(555) 123-4567</a>
                    </p>
                    <p className="text-white">
                      <span className="text-luxury-muted">Email:</span>{" "}
                      <a href="mailto:concierge@apexauto.com" className="text-luxury-blue hover:underline">concierge@apexauto.com</a>
                    </p>
                    <p className="text-white">
                      <span className="text-luxury-muted">WhatsApp:</span>{" "}
                      <a href="https://wa.me/15559876543" className="text-luxury-blue hover:underline">+1 (555) 987-6543</a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  )
}