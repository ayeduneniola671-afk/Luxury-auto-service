"use client"

import { PricingSection } from "@/components/sections/pricing"
import { AnimatedSection } from "@/components/animated-section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Check, HelpCircle } from "lucide-react"

const comparisonFeatures = [
  { feature: "Diagnostic Scan", essential: "Basic", premium: "Advanced", concierge: "Full System" },
  { feature: "Oil & Filter", essential: true, premium: true, concierge: true },
  { feature: "Fluid Top-off", essential: true, premium: true, concierge: true },
  { feature: "Tire Rotation", essential: true, premium: true, concierge: true },
  { feature: "Brake Inspection", essential: true, premium: true, concierge: true },
  { feature: "Engine Diagnostics", essential: false, premium: true, concierge: true },
  { feature: "Transmission Service", essential: false, premium: true, concierge: true },
  { feature: "AC System Check", essential: false, premium: true, concierge: true },
  { feature: "Alignment", essential: false, premium: true, concierge: true },
  { feature: "Interior Detailing", essential: false, premium: true, concierge: true },
  { feature: "Paint Correction", essential: false, premium: false, concierge: true },
  { feature: "Ceramic Coating", essential: false, premium: false, concierge: true },
  { feature: "Engine Bay Detail", essential: false, premium: false, concierge: true },
  { feature: "Wheel Restoration", essential: false, premium: false, concierge: true },
  { feature: "Loaner Vehicle", essential: false, premium: false, concierge: true },
  { feature: "Priority Scheduling", essential: false, premium: false, concierge: true },
]

export default function PricingPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">Pricing</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            No hidden fees. No surprises. Just honest, upfront pricing for premium service.
          </p>
        </AnimatedSection>

        <PricingSection />

        {/* Comparison Table */}
        <AnimatedSection className="mt-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Feature <span className="gradient-text">Comparison</span>
          </h2>

          <Card className="glass-card overflow-hidden">
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-4 text-luxury-muted font-medium">Feature</th>
                    <th className="text-center p-4 text-white font-semibold">Essential</th>
                    <th className="text-center p-4 text-luxury-blue font-semibold">Premium</th>
                    <th className="text-center p-4 text-white font-semibold">Concierge</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((item, index) => (
                    <tr key={item.feature} className={index % 2 === 0 ? "bg-white/5" : ""}>
                      <td className="p-4 text-white text-sm">{item.feature}</td>
                      <td className="p-4 text-center">
                        {typeof item.essential === "boolean" ? (
                          item.essential ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-luxury-muted">—</span>
                        ) : (
                          <span className="text-luxury-muted text-sm">{item.essential}</span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof item.premium === "boolean" ? (
                          item.premium ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-luxury-muted">—</span>
                        ) : (
                          <span className="text-luxury-muted text-sm">{item.premium}</span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof item.concierge === "boolean" ? (
                          item.concierge ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-luxury-muted">—</span>
                        ) : (
                          <span className="text-luxury-muted text-sm">{item.concierge}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* FAQ Note */}
        <AnimatedSection delay={0.2} className="mt-12 text-center">
          <div className="glass-card p-6 inline-flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-luxury-blue" />
            <p className="text-luxury-muted text-sm">
              Have questions about pricing? <a href="/contact/" className="text-luxury-blue hover:underline">Contact our concierge team</a>
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}