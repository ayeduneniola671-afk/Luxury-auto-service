"use client"

import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Calendar } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-blue/10 via-luxury-blue/6 to-luxury-blue/10" />

      {/* Animated Background */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-30"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.08), transparent)",
          backgroundSize: "200% 100%",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Experience
            <br />
            <span className="gradient-text">Premium Service?</span>
          </h2>
          <p className="text-luxury-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Book your appointment today and discover why discerning vehicle owners choose Apex for their most prized possessions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking/">
              <Button size="xl" variant="luxury" className="gap-3 group">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="tel:+1234567890">
              <Button size="xl" variant="outline" className="gap-3">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
          </div>

          <p className="text-luxury-muted text-sm mt-8">
            Free diagnostic with every first visit. No obligation.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}