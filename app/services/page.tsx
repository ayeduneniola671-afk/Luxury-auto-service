"use client"

import { motion } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { services } from "@/data/services"
import { Wrench, Cog, CircleDot, ArrowUpDown, Zap, Wind, Flame, Sparkles, ArrowRight, Clock, Check } from "lucide-react"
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

const categories = ["All", "Engine", "Transmission", "Brakes", "Suspension", "Electrical", "Climate", "Performance", "Detailing"]

export default function ServicesPage() {
  return (
    <div className="relative pt-24 pb-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1645445522156-9ac06bc7a767?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=jimmy-nilsson-masth-9uHal2Dd9aE-unsplash.jpg")',
        }}
      />

      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">Services</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Comprehensive automotive solutions tailored for luxury and high-performance vehicles.
          </p>
        </AnimatedSection>

        <Tabs defaultValue="All" className="w-full">
          <TabsList className="w-full flex flex-wrap justify-center h-auto gap-2 mb-12 bg-transparent">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="px-4 py-2 rounded-lg text-sm data-[state=active]:bg-luxury-blue data-[state=active]:text-white bg-white/5 text-luxury-muted hover:bg-white/10"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services
                  .filter((s) => category === "All" || s.category === category)
                  .map((service) => (
                    <StaggerItem key={service.id}>
                      <motion.div
                        whileHover={{ y: -8 }}
                        transition={{ duration: 0.3 }}
                        id={service.id}
                      >
                        <Card className="glass-card-hover h-full group">
                          <CardHeader>
                            <div className="w-14 h-14 rounded-xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue mb-4 group-hover:bg-luxury-blue group-hover:text-white transition-all duration-300">
                              {iconMap[service.icon]}
                            </div>
                            <CardTitle>{service.title}</CardTitle>
                            <CardDescription>{service.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between mb-6">
                              <div className="flex items-center gap-1.5 text-luxury-muted text-sm">
                                <Clock className="w-4 h-4" />
                                {service.duration}
                              </div>
                              <span className="text-luxury-blue font-bold text-lg">{service.price}</span>
                            </div>
                            <ul className="space-y-2 mb-6">
                              {service.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-sm text-luxury-muted">
                                  <Check className="w-4 h-4 text-luxury-blue shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                            <Link href="/booking/">
                              <Button variant="luxury" className="w-full gap-2 group/btn">
                                Book This Service
                                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </StaggerItem>
                  ))}
              </StaggerContainer>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}