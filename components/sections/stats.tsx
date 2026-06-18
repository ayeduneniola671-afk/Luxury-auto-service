"use client"

import { AnimatedSection } from "@/components/animated-section"
import { stats } from "@/data/stats"
import { AnimatedCounter } from "@/components/animated-section"
import { Car, Heart, Award, Users } from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  Car: <Car className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
}

export function StatsSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-blue/4 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Over two decades of excellence, trusted by thousands of discerning vehicle owners.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.id} delay={index * 0.1}>
              <div className="glass-card p-8 text-center group hover:border-luxury-blue/40 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-luxury-blue/10 flex items-center justify-center text-luxury-blue mx-auto mb-6 group-hover:bg-luxury-blue group-hover:text-white transition-all duration-300">
                  {iconMap[stat.icon]}
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-luxury-muted">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}