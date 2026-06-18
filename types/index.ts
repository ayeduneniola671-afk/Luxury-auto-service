export interface Service {
  id: string
  title: string
  description: string
  icon: string
  price: string
  duration: string
  features: string[]
  category: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  vehicle: string
  rating: number
  content: string
  avatar: string
  date: string
}

export interface Appointment {
  id: string
  name: string
  email: string
  phone: string
  vehicle: string
  service: string
  date: string
  time: string
  notes?: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  image: string
  readTime: string
  tags: string[]
}

export interface ContactRequest {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  status: "new" | "read" | "replied"
  createdAt: string
}

export interface BeforeAfter {
  id: string
  title: string
  description: string
  beforeImage: string
  afterImage: string
  service: string
}

export interface Stat {
  id: string
  value: number
  suffix: string
  label: string
  icon: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}