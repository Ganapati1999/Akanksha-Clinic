"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Calendar, Award, Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface Doctor {
  id: string
  name: string
  specialty: string
  qualifications: string
  experience: string
  image: string
  availability: string
  phone?: string
  languages?: string[]
}

interface DoctorCardProps {
  doctor: Doctor
  index?: number
}

export function DoctorCard({ doctor, index = 0 }: DoctorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 h-full">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={doctor.image}
            alt={doctor.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <Badge variant="secondary" className="bg-primary text-primary-foreground mb-2">
              {doctor.specialty}
            </Badge>
            <h3 className="font-poppins font-bold text-xl text-white">{doctor.name}</h3>
            <p className="text-white/80 text-sm">{doctor.qualifications}</p>
          </div>
        </div>
        
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Award className="h-4 w-4 text-primary" />
              <span>{doctor.experience} Experience</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 text-primary" />
              <span>{doctor.availability}</span>
            </div>
            {doctor.phone && (
              <a href={`tel:${doctor.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                <span>{doctor.phone}</span>
              </a>
            )}
          </div>
          
          {doctor.languages && doctor.languages.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {doctor.languages.map((lang) => (
                <Badge key={lang} variant="outline" className="text-xs">
                  {lang}
                </Badge>
              ))}
            </div>
          )}
          
          <Button asChild className="w-full gap-2">
            <Link href={`/appointment?doctor=${doctor.id}`}>
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
