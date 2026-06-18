"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Award, Users, Wrench, Heart, Target } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in transparent pricing, honest diagnostics, and never recommending unnecessary work.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Factory-trained technicians with continuous education on the latest automotive technologies.",
  },
  {
    icon: Users,
    title: "Client-First",
    description: "Your time is valuable. We offer real-time updates, loaner vehicles, and white-glove service.",
  },
  {
    icon: Wrench,
    title: "Precision",
    description: "Every bolt torqued to spec. Every diagnosis verified. We don't guess, we engineer.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "We're car people. We understand the emotional connection between driver and machine.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Investing in the latest diagnostic equipment and techniques to serve you better.",
  },
]

const certifications = [
  "Porsche Certified Service Center",
  "BMW Authorized Repair Facility",
  "Mercedes-AMG Specialist",
  "Ferrari Service Partner",
  "Audi Approved Service",
  "Lamborghini Certified",
]

export default function AboutPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <Badge variant="luxury" className="mb-4">About Us</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            The <span className="gradient-text">Apex</span> Story
          </h1>
          <p className="text-luxury-muted text-lg max-w-3xl mx-auto leading-relaxed">
            Founded in 2001 by a team of factory-trained engineers, Apex Automotive has grown from a single-bay garage 
            to the region's premier destination for luxury vehicle care. Our philosophy is simple: treat every vehicle 
            as if it were our own, and every client as family.
          </p>
        </AnimatedSection>

        {/* Stats Row */}
        <AnimatedSection delay={0.2} className="mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "25+", label: "Years of Excellence" },
              { value: "50+", label: "Certified Technicians" },
              { value: "15,000+", label: "Vehicles Serviced" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <Card key={stat.label} className="glass-card text-center p-6">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-luxury-muted text-sm">{stat.label}</p>
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Values */}
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-luxury-muted max-w-2xl mx-auto">
            The principles that guide every interaction, every repair, every decision.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <Card className="glass-card-hover h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue mb-4">
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-luxury-muted text-sm">{value.description}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Certifications */}
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Certified <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-luxury-muted max-w-2xl mx-auto">
            Our technicians hold certifications from the world's most prestigious automotive brands.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <motion.div
                key={cert}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-luxury-blue/10 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-luxury-blue" />
                </div>
                <span className="text-white font-medium text-sm">{cert}</span>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}