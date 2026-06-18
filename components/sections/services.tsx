"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { services } from "@/data/services"
import { Wrench, Cog, CircleDot, ArrowUpDown, Zap, Wind, Flame, Sparkles, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"

const iconMap: Record<string, React.ReactNode> = {
  Wrench: <Wrench className="w-6 h-6" />,
  Cog: <Cog className="w-6 h-6" />,
  CircleDot: <CircleDot className="w-6 h-6" />,
  ArrowUpDown: <ArrowUpDown className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Wind: <Wind className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
}

export function ServicesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">Our Services</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Comprehensive <span className="gradient-text">Care</span>
          </h2>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            From routine maintenance to complex performance upgrades, our certified technicians deliver excellence at every level.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-card-hover h-full group cursor-pointer">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue mb-4 group-hover:bg-luxury-accent group-hover:text-white transition-all duration-300">
                      {iconMap[service.icon]}
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-luxury-muted">
                        <Clock className="w-4 h-4" />
                        {service.duration}
                      </div>
                      <span className="text-luxury-accent font-semibold">{service.price}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <Link href={`/services/#${service.id}`}>
                        <Button variant="ghost" className="w-full gap-2 text-luxury-accent hover:text-white group/btn">
                          Learn More
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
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