"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Shield, Clock, Wrench, Star, Truck, Headphones } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Certified Excellence",
    description: "Factory-trained technicians with certifications from Porsche, BMW, Mercedes-AMG, and Ferrari.",
  },
  {
    icon: Clock,
    title: "Transparent Timeline",
    description: "Real-time service updates via our app. Know exactly when your vehicle will be ready.",
  },
  {
    icon: Wrench,
    title: "OEM Parts Only",
    description: "We use only genuine OEM or equivalent premium parts. No compromises on quality.",
  },
  {
    icon: Star,
    title: "3-Year Warranty",
    description: "Comprehensive warranty on all repairs and services. Nationwide coverage through our network.",
  },
  {
    icon: Truck,
    title: "White-Glove Transport",
    description: "Complimentary enclosed pickup and delivery within 25 miles. Your car never sees rain.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge",
    description: "Round-the-clock support for emergencies. Speak to a real technician, not a call center.",
  },
]

export function WhySection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-blue/4 via-transparent to-luxury-blue/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-luxury-dark to-luxury-black border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-blue/14 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-2xl bg-luxury-blue/16 flex items-center justify-center mx-auto mb-6">
                      <Shield className="w-12 h-12 text-luxury-blue" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Trusted Since 2001</h3>
                    <p className="text-luxury-muted">25+ years of excellence</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass-card p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">4.9/5 Rating</p>
                    <p className="text-luxury-muted text-xs">2,000+ Reviews</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 glass-card p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-luxury-blue/16 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-luxury-blue" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Same-Day Service</p>
                    <p className="text-luxury-muted text-xs">For Most Repairs</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Why Choose <span className="gradient-text">Apex</span>
              </h2>
              <p className="text-luxury-muted text-lg mb-12">
                We don't just fix cars. We engineer solutions. Every service is a commitment to excellence.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <StaggerItem key={feature.title}>
                  <div className="group p-6 rounded-2xl bg-white/4 border border-white/6 hover:border-luxury-blue/25 hover:bg-white/6 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue mb-4 group-hover:bg-luxury-blue group-hover:text-white transition-all duration-300">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                    <p className="text-luxury-muted text-sm">{feature.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}