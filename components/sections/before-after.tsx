"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedSection } from "@/components/animated-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react"

const beforeAfterItems = [
  {
    id: "1",
    title: "Paint Correction",
    description: "3-stage paint correction on a 2024 Porsche 911 GT3, removing swirl marks and restoring factory finish.",
    beforeLabel: "Before: Swirl marks, oxidation",
    afterLabel: "After: Mirror finish, ceramic coated",
    service: "Detailing",
    beforeImage: "https://motorhills.com/wp-content/uploads/2021/09/Car-paint-faded.jpg",
    afterImage: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=devon-janse-van-rensburg-yoqHLUayUTg-unsplash.jpg",
  },
  {
    id: "2",
    title: "Engine Bay Restoration",
    description: "Complete engine bay detailing and protective coating on a classic Ferrari F40.",
    beforeLabel: "Before: Dust, grime buildup",
    afterLabel: "After: Showroom condition",
    service: "Detailing",
    beforeImage: "https://tse2.mm.bing.net/th/id/OIP.3ux04fV4Y85Sm7jyvDE1zQHaE8?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
    afterImage: "https://images.unsplash.com/photo-1708063785769-43da3123684d?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=michael-lock-7QjAXs55AuY-unsplash.jpg",
  },
  {
    id: "3",
    title: "Brake Upgrade",
    description: "Carbon ceramic brake conversion for a Mercedes-AMG GT Black Series.",
    beforeLabel: "Before: Standard steel brakes",
    afterLabel: "After: Carbon ceramic system",
    service: "Performance",
    beforeImage: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
  },
]

export function BeforeAfterSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
    setSliderPosition(percent)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.clientX, rect)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.touches[0].clientX, rect)
  }

  const current = beforeAfterItems[currentIndex]

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">
            <Sparkles className="w-4 h-4 mr-1" />
            Transformations
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Before & <span className="gradient-text">After</span>
          </h2>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            See the dramatic difference our expert technicians make. Drag to compare.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Card className="glass-card overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Comparison Slider */}
                <div
                  className="relative h-[400px] sm:h-[500px] cursor-ew-resize select-none overflow-hidden"
                  onMouseMove={handleMouseMove}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={() => setIsDragging(false)}
                >
                  {/* After Image (Background) */}
                  <div className="absolute inset-0">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${current.afterImage})` }}
                    />
                    <div className="absolute inset-0 bg-black/55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-green-500/25 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/10 shadow-lg shadow-green-500/10">
                          <Sparkles className="w-10 h-10 text-green-400" />
                        </div>
                        <p className="text-white font-semibold text-lg">After</p>
                        <p className="text-slate-200 text-sm mt-2">{current.afterLabel}</p>
                      </div>
                    </div>
                  </div>

                  {/* Before Image (Clipped) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${current.beforeImage})` }}
                    />
                    <div className="absolute inset-0 bg-black/65" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-red-500/25 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/10 shadow-lg shadow-red-500/10">
                          <span className="text-red-400 text-2xl font-bold">!</span>
                        </div>
                        <p className="text-white font-semibold text-lg">Before</p>
                        <p className="text-slate-200 text-sm mt-2">{current.beforeLabel}</p>
                      </div>
                    </div>
                  </div>

                  {/* Slider Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
                    style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                      <div className="flex gap-0.5">
                        <div className="w-0.5 h-4 bg-luxury-dark rounded-full" />
                        <div className="w-0.5 h-4 bg-luxury-dark rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs font-semibold">
                    Before
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-green-500/20 text-green-400 text-xs font-semibold">
                    After
                  </div>
                </div>

                {/* Info */}
                <div className="p-8 sm:p-12 flex flex-col justify-center">
                  <Badge variant="secondary" className="w-fit mb-4">
                    {current.service}
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    {current.title}
                  </h3>
                  <p className="text-luxury-muted leading-relaxed mb-8">
                    {current.description}
                  </p>

                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setCurrentIndex((prev) => (prev - 1 + beforeAfterItems.length) % beforeAfterItems.length)
                        setSliderPosition(50)
                      }}
                      className="rounded-full"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex gap-2">
                      {beforeAfterItems.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCurrentIndex(index)
                            setSliderPosition(50)
                          }}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            index === currentIndex ? "bg-luxury-blue w-6" : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setCurrentIndex((prev) => (prev + 1) % beforeAfterItems.length)
                        setSliderPosition(50)
                      }}
                      className="rounded-full"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  )
}