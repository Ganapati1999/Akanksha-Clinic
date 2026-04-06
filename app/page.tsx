import Link from "next/link"
import { ArrowRight, Phone, MapPin, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Hero } from "@/components/hero"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { DoctorCard } from "@/components/doctor-card"
import { RandomTestimonials } from "@/components/random-testimonials"
import { FadeIn } from "@/components/motion-wrapper"
import { doctors, services, clinicInfo } from "@/lib/data"

const whyChooseUs = [
  "Personal care from husband & wife doctors",
  "Combined 15+ years of medical expertise",
  "Modern diagnostic facilities on-site",
  "Affordable, transparent pricing",
  "Convenient location in Shinoli fata, Maharashtra",
  "Extended morning & evening hours",
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Services"
            title="Comprehensive Healthcare Solutions"
            description="We offer a wide range of medical services to meet all your healthcare needs under one roof."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.slice(0, 8).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} variant="compact" />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/services">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <SectionHeader
                badge="Why Choose Us"
                title="A Doctor Couple Dedicated to Your Family"
                description="Dr. Pooja and Dr. Pramod run this clinic together, bringing warmth, trust, and decades of medical experience to every visit. This is not a large hospital — it is a personal clinic where you are known by name."
                align="left"
              />

              <ul className="grid sm:grid-cols-2 gap-4 mt-8">
                {whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 mt-8">
                <Button asChild size="lg">
                  <Link href="/appointment">Book Appointment</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="bg-card rounded-3xl p-8 shadow-xl border border-border">
                <h3 className="font-poppins font-bold text-xl mb-6">Clinic Information</h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground text-sm">{clinicInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground text-sm">{clinicInfo.phone}</p>
                      <p className="text-muted-foreground text-sm">Emergency: {clinicInfo.emergency}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Working Hours</p>
                      <p className="text-muted-foreground text-sm">{clinicInfo.hours.weekdays}</p>
                      <p className="text-muted-foreground text-sm">{clinicInfo.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Meet the Doctors"
            title="Dr. Pramod & Dr. Pooja"
            description="A husband-and-wife doctor duo with a shared passion for patient-centred care. Between them they cover general medicine, pediatrics, and gynecology."
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-3xl mx-auto">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Testimonials"
            title="What Our Patients Say"
            description="Do not just take our word for it. Hear from our satisfied patients about their experience at Akanksha Clinic."
          />

          <RandomTestimonials />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-4 text-balance">
              Ready to Visit Us?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Book an appointment with Dr. Pooja or Dr. Pramod today.
              We offer morning and evening slots to fit your schedule.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/appointment">Book Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href={`tel:${clinicInfo.phone}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
