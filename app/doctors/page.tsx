import type { Metadata } from "next"
import { SectionHeader } from "@/components/section-header"
import { DoctorCard } from "@/components/doctor-card"
import { FadeIn } from "@/components/motion-wrapper"
import { doctors } from "@/lib/data"

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet Dr. Pooja and Dr. Pramod — the husband-and-wife doctor duo behind Akanksha Clinic in Maharashtra. Specialists in gynecology, general medicine, and pediatrics.",
}

export default function DoctorsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Meet the Doctors"
            title="A Doctor Couple, One Clinic, Your Family"
            description="Dr. Pooja and Dr. Pramod founded this clinic together with a simple belief: healthcare is best delivered with personal attention and genuine compassion."
          />
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-3xl mx-auto">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* About the Practice */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Our Story
              </h2>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Akanksha Clinic was established in 2018 when Dr. Pooja and Dr. Pramod
                decided to open a practice rooted in trust, accessibility, and genuine care.
                As a couple, they have built a clinic where patients are treated like family —
                not like a number in a queue.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Together they cover a wide spectrum of everyday healthcare needs — from
                women's health and pregnancy care to children's checkups, vaccinations,
                and adult general medicine — all under one roof.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
