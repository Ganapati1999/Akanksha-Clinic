"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  ArrowRight, 
  Stethoscope, 
  Baby, 
  Heart, 
  Bone, 
  Sun,
  Microscope,
  Syringe,
  Activity,
  type LucideIcon 
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Baby,
  Heart,
  Bone,
  Sun,
  Microscope,
  Syringe,
  Activity,
}

export interface Service {
  id: string
  title: string
  description: string
  iconName: string
  features?: string[]
}

interface ServiceCardProps {
  service: Service
  index?: number
  variant?: "default" | "compact"
}

export function ServiceCard({ service, index = 0, variant = "default" }: ServiceCardProps) {
  const Icon = iconMap[service.iconName] || Stethoscope

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
      >
        <Card className="group hover:shadow-md hover:border-primary/30 transition-all duration-300 h-full">
          <CardContent className="p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <div>
              <h3 className="font-poppins font-semibold text-foreground mb-1">{service.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full overflow-hidden">
        <CardHeader className="pb-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
            <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
          </div>
          <h3 className="font-poppins font-bold text-xl text-foreground">{service.title}</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">{service.description}</p>
          
          {service.features && service.features.length > 0 && (
            <ul className="space-y-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          )}
          
          <Link 
            href={`/services#${service.id}`}
            className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
          >
            Learn More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  )
}
