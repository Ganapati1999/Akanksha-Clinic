import type { Metadata } from "next"
import Link from "next/link"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { FadeIn } from "@/components/motion-wrapper"
import { services, clinicInfo } from "@/lib/data"

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our comprehensive healthcare services including general medicine, pediatrics, gynecology, orthopedics, dermatology, diagnostics, and more at Akanksha Clinic Maharashtra.",
}

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="What We Offer"
            title="Comprehensive Healthcare Services"
            description="From routine check-ups to specialized treatments, we provide a complete range of medical services to cater to all your healthcare needs."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <div className="space-y-6">
                <h2 className="font-poppins text-3xl font-bold text-foreground">
                  Need a Service Not Listed?
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We understand that healthcare needs vary from person to person. If you require
                  a service that is not listed above, please contact us. We have a network of
                  specialists and can refer you to the right expert for your specific needs.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our patient care coordinators are available to assist you with any queries
                  about our services, insurance coverage, or appointment scheduling.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                <h3 className="font-poppins font-bold text-xl mb-6">Get in Touch</h3>
                <div className="space-y-4 mb-6">
                  <p className="text-muted-foreground">
                    Have questions about our services? Our team is here to help.
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href={`tel:${clinicInfo.phone}`}
                      className="text-primary font-medium hover:underline"
                    >
                      {clinicInfo.phone}
                    </a>
                    <a
                      href={`mailto:${clinicInfo.email}`}
                      className="text-primary font-medium hover:underline"
                    >
                      {clinicInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild>
                    <Link href="/appointment">Book Appointment</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`tel:${clinicInfo.phone}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      {/* <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Insurance & Payment
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                We accept most major health insurance plans and offer flexible payment options. 
                Please contact our billing department to verify your coverage before your visit.
              </p>
              <p className="text-sm text-muted-foreground">
                Cash, Credit/Debit Cards, UPI, and most health insurance policies accepted.
              </p>
            </div>
          </FadeIn>
        </div>
      </section> */}
    </>
  )
}
