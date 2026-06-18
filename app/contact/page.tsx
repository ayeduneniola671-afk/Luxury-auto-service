"use client"

import { AnimatedSection } from "@/components/animated-section"
import { ContactForm, ContactInfo } from "@/components/contact-form"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">Contact</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Our concierge team is available 24/7 to assist you. Reach out via any channel below.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatedSection direction="left">
            <ContactForm />
          </AnimatedSection>

          <AnimatedSection direction="right">
            <ContactInfo />
          </AnimatedSection>
        </div>

        {/* Map Placeholder */}
        <AnimatedSection delay={0.3} className="mt-16">
          <Card className="glass-card overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-[21/9] bg-gradient-to-br from-luxury-dark to-luxury-black relative flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-luxury-blue/30 mx-auto mb-4" />
                  <p className="text-white font-semibold text-lg mb-2">Apex Automotive</p>
                  <p className="text-luxury-muted text-sm">1234 Performance Drive, Suite 100</p>
                  <p className="text-luxury-muted text-sm">Los Angeles, CA 90210</p>
                </div>
                <div className="absolute bottom-4 right-4">
                  <a
                    href="https://maps.google.com/?q=1234+Performance+Drive+Los+Angeles+CA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-luxury-blue text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  )
}