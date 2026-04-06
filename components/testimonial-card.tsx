"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export interface Testimonial {
  id: string
  name: string
  role?: string
  content: string
  rating: number
  image?: string
}

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50">
        <CardContent className="p-6 space-y-4">
          <Quote className="h-8 w-8 text-primary/30" />
          
          {/* Rating */}
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < testimonial.rating 
                    ? "text-yellow-400 fill-yellow-400" 
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          
          {/* Content */}
          <p className="text-foreground/80 leading-relaxed">
            {`"${testimonial.content}"`}
          </p>
          
          {/* Author */}
          <div className="flex items-center gap-3 pt-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
              {testimonial.image ? (
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="object-cover"
                />
              ) : (
                <span className="font-semibold text-primary">
                  {testimonial.name.charAt(0)}
                </span>
              )}
            </div>
            <div>
              <p className="font-semibold text-foreground">{testimonial.name}</p>
              {testimonial.role && (
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
