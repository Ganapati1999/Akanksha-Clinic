"use client"

import { useState, useEffect } from "react"
import { TestimonialCard } from "@/components/testimonial-card"
import { testimonials } from "@/lib/data"

// SSR-safe stable default: always first 3
const DEFAULT = testimonials.slice(0, 3)

export function RandomTestimonials() {
  const [picked, setPicked] = useState(DEFAULT)

  useEffect(() => {
    const shuffled = [...testimonials].sort(() => Math.random() - 0.5)
    setPicked(shuffled.slice(0, 3))
  }, [])

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
      {picked.map((testimonial, index) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
      ))}
    </div>
  )
}

