"use client"

import { AnimatedSection } from "@/components/animated-section"
import { faqs } from "@/data/faq"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { HelpCircle } from "lucide-react"

export function FAQSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">
            <HelpCircle className="w-4 h-4 mr-1" />
            FAQ
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Common <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            Everything you need to know about our services, process, and commitment to excellence.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="glass-card border-0 rounded-xl px-6 data-[state=open]:border-luxury-blue/25"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-luxury-muted leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  )
}