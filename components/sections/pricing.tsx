"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Essential",
    description: "Perfect for routine maintenance",
    price: 199,
    period: "per visit",
    features: [
      "Oil & filter change",
      "Multi-point inspection",
      "Fluid top-off",
      "Tire rotation",
      "Battery test",
      "Brake inspection",
    ],
    popular: false,
  },
  {
    name: "Premium",
    description: "Comprehensive care package",
    price: 499,
    period: "per visit",
    features: [
      "Everything in Essential",
      "Engine diagnostics",
      "Transmission service",
      "AC system check",
      "Suspension inspection",
      "Computerized alignment",
      "Interior detailing",
    ],
    popular: true,
  },
  {
    name: "Concierge",
    description: "White-glove full service",
    price: 1299,
    period: "per visit",
    features: [
      "Everything in Premium",
      "Paint correction",
      "Ceramic coating touch-up",
      "Engine bay detailing",
      "Wheel restoration",
      "Leather conditioning",
      "Priority scheduling",
      "Loaner vehicle",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1504222490345-c075b6008014?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=quilia-2K_-PG95qlI-unsplash.jpg")',
        }}
      />

      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">Pricing</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Service <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Transparent pricing with no hidden fees. Choose the package that fits your needs.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`glass-card h-full relative ${plan.popular ? "border-luxury-blue/40" : ""}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge variant="luxury" className="gap-1">
                        <Star className="w-3 h-3" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-white">${plan.price}</span>
                      <span className="text-luxury-muted text-sm">/{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm">
                          <div className="w-5 h-5 rounded-full bg-luxury-blue/10 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-luxury-blue" />
                          </div>
                          <span className="text-luxury-muted">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/booking/">
                      <Button
                        variant={plan.popular ? "luxury" : "outline"}
                        className="w-full gap-2 group"
                      >
                        Get Started
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}