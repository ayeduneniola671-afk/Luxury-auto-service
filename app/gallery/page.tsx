"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ZoomIn, Camera, Filter } from "lucide-react"

const galleryItems = [
  {
    id: "1",
    title: "Engine Bay",
    category: "Engine",
    description: "Full engine bay restoration with ceramic coating protection.",
    service: "Detailing & Protection",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=chad-kirchoff-xe-e69j6-Ds-unsplash.jpg",
  },
  {
    id: "2",
    title: "Carbon Ceramic Brakes",
    category: "Brakes",
    description: "Carbon ceramic brake upgrade with performance calipers.",
    service: "Brake System Overhaul",
    image: "https://images.unsplash.com/photo-1605198180019-9462e0d30e24?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=glen-rushton-al_QMyArvNU-unsplash.jpg",
  },
  {
    id: "3",
    title: "GT Suspension",
    category: "Suspension",
    description: "Air suspension calibration and corner weight balancing.",
    service: "Suspension Tuning",
    image: "https://w0.peakpx.com/wallpaper/1009/438/HD-wallpaper-2016-mercedes-amg-gt-rear-axle-sports-suspension-car.jpg",
  },
  {
    id: "4",
    title: "Paint Correction",
    category: "Detailing",
    description: "3-stage paint correction bringing back factory Rosso Corsa shine.",
    service: "Detailing & Protection",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "5",
    title: "Exhaust",
    category: "Performance",
    description: "Custom titanium exhaust system with valved control.",
    service: "Exhaust & Performance",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDIIEJOgQpuHZatxXgQG2aZ1vuYXPp4oafgT3r7BH_Q&s",
  },
  {
    id: "6",
    title: "CAR Interior Detail",
    category: "Detailing",
    description: "Full interior deep clean and leather conditioning.",
    service: "Detailing & Protection",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmsZKgs_4YU5rT_FogqkDSCzA-b6CEwuhbGKeaPHl1lw&s=10",
  },
  {
    id: "7",
    title: "Tesla Model S Plaid Service",
    category: "Electrical",
    description: "High-voltage system diagnostics and battery health check.",
    service: "Electrical Systems",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=tesla-fans-schweiz-7_OQMgoGzDw-unsplash.jpg",
  },
  {
    id: "8",
    title: "AC Service",
    category: "Climate",
    description: "Climate system restoration and refrigerant recharge.",
    service: "AC & Climate Control",
    image: "https://ictire.com/wp-content/uploads/2022/10/Car-Air-Conditioning-Repair-1024x643.webp",
  },
  {
    id: "9",
    title: "Car Transmission Rebuild",
    category: "Transmission",
    description: "Complete DCT transmission rebuild with performance software.",
    service: "Transmission Service",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=devon-janse-van-rensburg-yoqHLUayUTg-unsplash.jpg",
  },
]

const categories = ["All", "Engine", "Brakes", "Suspension", "Detailing", "Performance", "Electrical", "Climate", "Transmission"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null)

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge variant="luxury" className="mb-4">
            <Camera className="w-4 h-4 mr-1" />
            Gallery
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="gradient-text">Work</span>
          </h1>
          <p className="text-luxury-muted text-lg max-w-2xl mx-auto">
            A showcase of precision engineering and meticulous craftsmanship.
          </p>
        </AnimatedSection>

        {/* Filter */}
        <AnimatedSection delay={0.2} className="mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Filter className="w-4 h-4 text-luxury-muted mr-2" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  selectedCategory === category
                    ? "bg-luxury-blue text-white"
                    : "bg-white/5 text-luxury-muted hover:bg-white/10 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  className="glass-card-hover overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedItem(item)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-[4/3] bg-gradient-to-br from-luxury-dark to-luxury-black relative overflow-hidden">
                      <img
                        id={`gallery-image-${item.id}`}
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                      <div className="absolute inset-0 flex items-end justify-start p-6">
                        <div>
                          <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                          <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <ZoomIn className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-luxury-muted text-sm">{item.description}</p>
                      <p className="text-luxury-blue text-xs mt-2 font-medium">{item.service}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Dialog */}
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-2xl bg-luxury-dark border-white/10">
            <DialogHeader>
              <DialogTitle className="text-white text-2xl">{selectedItem?.title}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video bg-gradient-to-br from-luxury-dark to-luxury-black rounded-xl overflow-hidden mb-4 relative">
              <img
                id={`gallery-image-modal-${selectedItem?.id ?? "none"}`}
                src={selectedItem?.image}
                alt={selectedItem?.title ?? "Gallery image"}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 flex items-end justify-start p-6">
                <div>
                  <Camera className="w-12 h-12 text-white/80 mb-3" />
                  <p className="text-white/90 font-medium">Premium automotive photography</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{selectedItem?.category}</Badge>
                <Badge variant="luxury">{selectedItem?.service}</Badge>
              </div>
              <p className="text-luxury-muted">{selectedItem?.description}</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}