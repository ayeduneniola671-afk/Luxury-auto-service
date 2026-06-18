# Apex Automotive - Premium Auto Service Website

A modern, luxury automotive service website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Animations**: Framer Motion scroll-triggered animations, parallax effects, hover interactions
- **Design**: Dark luxury theme with glassmorphism cards, gradient accents
- **Pages**: Home, Services, About, Gallery, Pricing, Contact, Booking
- **Components**: Animated counters, before/after slider, testimonial carousel, FAQ accordion
- **Forms**: Booking system with multi-step flow, contact form with validation
- **Responsive**: Mobile-first design, fully responsive across all devices
- **SEO**: Optimized meta tags, semantic HTML, structured data ready
- **Accessibility**: WCAG compliant, keyboard navigation, screen reader support

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
my-app/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── ui/                 # Reusable UI components
│   ├── sections/           # Page sections
│   ├── animated-section.tsx # Animation wrappers
│   ├── navbar.tsx          # Navigation
│   ├── footer.tsx          # Footer
│   ├── booking-form.tsx    # Booking system
│   └── contact-form.tsx    # Contact form
├── data/                   # Static data
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── types/                  # TypeScript types
├── public/                 # Static assets
└── styles/                 # Global styles
```

## Design System

- **Colors**: #0A0A0A (black), #111827 (dark), #2563EB (blue), #F8FAFC (light)
- **Typography**: Inter font family, large headings, spacious layouts
- **Effects**: Glassmorphism, gradient borders, smooth transitions
- **Animations**: Scroll reveals, hover effects, parallax, counters

## Performance

- Static export for optimal loading
- Image optimization with Next.js Image component
- Lazy loading for below-fold content
- Minimal JavaScript bundle with tree shaking

## License

MIT License - Apex Automotive 2026
