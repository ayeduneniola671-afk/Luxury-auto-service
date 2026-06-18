"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube } from "lucide-react"

const footerLinks = {
  services: [
    { label: "Engine Diagnostics", href: "/services/" },
    { label: "Transmission", href: "/services/" },
    { label: "Brake Systems", href: "/services/" },
    { label: "Suspension Tuning", href: "/services/" },
    { label: "Electrical", href: "/services/" },
  ],
  company: [
    { label: "About Us", href: "/about/" },
    { label: "Our Team", href: "/about/" },
    { label: "Careers", href: "/about/" },
    { label: "Press", href: "/about/" },
    { label: "Blog", href: "/blog/" },
  ],
  support: [
    { label: "Contact", href: "/contact/" },
    { label: "FAQ", href: "/#faq" },
    { label: "Booking", href: "/booking/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Warranty", href: "/about/" },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-blue to-luxury-accent rounded-xl flex items-center justify-center shadow-md shadow-black/20">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl tracking-tight">APEX</span>
                <span className="text-luxury-muted text-xs tracking-widest uppercase -mt-1">Automotive</span>
              </div>
            </Link>
            <p className="text-luxury-muted text-sm leading-relaxed mb-6 max-w-sm">
              Premium automotive service for luxury and high-performance vehicles. Factory-trained technicians, OEM parts, and white-glove service.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-luxury-muted">
                <MapPin className="w-4 h-4 text-luxury-blue" />
                1234 Performance Drive, Suite 100
              </div>
              <div className="flex items-center gap-3 text-sm text-luxury-muted">
                <Phone className="w-4 h-4 text-luxury-blue" />
                (555) 123-4567
              </div>
              <div className="flex items-center gap-3 text-sm text-luxury-muted">
                <Mail className="w-4 h-4 text-luxury-blue" />
                concierge@apexauto.com
              </div>
              <div className="flex items-center gap-3 text-sm text-luxury-muted">
                <Clock className="w-4 h-4 text-luxury-blue" />
                Mon-Sat: 7AM - 7PM
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-300 hover:text-luxury-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-300 hover:text-luxury-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-300 hover:text-luxury-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-luxury-muted">
            © 2026 Apex Automotive. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-300 hover:bg-luxury-blue hover:text-white transition-all"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}