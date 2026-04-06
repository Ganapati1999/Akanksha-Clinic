"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Phone, Calendar, Shield, Heart, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  { icon: Shield, label: "Trusted Care" },
  { icon: Heart, label: "Compassionate Staff" },
  { icon: Users, label: "Expert Doctors" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Trusted Family Doctors Since 2018
              </motion.div>

              <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Your Health, Our{" "}
                <span className="text-primary">Family's</span> Promise
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Dr. Pramod L Bamuche & Dr. Pooja P Bamuche — a husband-and-wife doctor duo — bring
                over 15 years of combined experience to provide personal, compassionate
                healthcare for every member of your family in Belgaum.
              </p>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <feature.icon className="h-5 w-5 text-primary" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="gap-2">
                <Link href="/appointment">
                  <Calendar className="h-5 w-5" />
                  Book Appointment
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a href="tel:+919876543210">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-border"
            >
              <div>
                <p className="font-poppins text-3xl font-bold text-primary">23+</p>
                <p className="text-sm text-muted-foreground">Years Together</p>
              </div>
              <div>
                <p className="font-poppins text-3xl font-bold text-primary">13K+</p>
                <p className="text-sm text-muted-foreground">Happy Patients</p>
              </div>
              <div>
                <p className="font-poppins text-3xl font-bold text-primary">2</p>
                <p className="text-sm text-muted-foreground">Specialist Doctors</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-doctor.jpg"
                alt="Professional doctor at Akanksha Clinic"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl border border-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">24/7 Emergency</p>
                  <p className="text-sm text-muted-foreground">Always Here for You</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
