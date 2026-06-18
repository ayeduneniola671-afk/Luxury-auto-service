import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Apex Automotive | Premium Auto Service for Luxury Vehicles",
    template: "%s | Apex Automotive",
  },
  description: "Factory-trained technicians specializing in luxury and high-performance vehicles. Porsche, BMW, Mercedes-AMG, and Ferrari certified service center.",
  keywords: ["luxury auto repair", "premium car service", "Porsche service", "BMW repair", "Mercedes service", "exotic car maintenance"],
  authors: [{ name: "Apex Automotive" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://apexautomotive.com",
    siteName: "Apex Automotive",
    title: "Apex Automotive | Premium Auto Service",
    description: "Factory-trained technicians for luxury and high-performance vehicles.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Automotive | Premium Auto Service",
    description: "Factory-trained technicians for luxury vehicles.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-luxury-black text-white antialiased noise-bg">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}