import type { Metadata } from "next"
import { Phone, Clock, MapPin, CheckCircle } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { AppointmentForm } from "@/components/appointment-form"
import { FadeIn } from "@/components/motion-wrapper"
import { clinicInfo } from "@/lib/data"

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Schedule your appointment at Akanksha Clinic Maharashtra. Easy online booking for consultations with our expert doctors.",
}

const appointmentSteps = [
  "Fill out the appointment form",
  "Receive confirmation call within 2 hours",
  "Visit clinic at scheduled time",
  "Get quality healthcare",
]

interface AppointmentPageProps {
  searchParams: Promise<{ doctor?: string }>
}

export default async function AppointmentPage({ searchParams }: AppointmentPageProps) {
  const params = await searchParams
  const preselectedDoctor = params.doctor

  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Book Now"
            title="Schedule Your Appointment"
            description="Book your consultation with our expert doctors. We will confirm your appointment within 2 hours."
          />
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Sidebar Info */}
            <div className="lg:col-span-1 space-y-8">
              <FadeIn direction="left">
                <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
                  <h3 className="font-poppins font-bold text-xl mb-6">Booking Process</h3>
                  <ol className="space-y-4">
                    {appointmentSteps.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-foreground/80 text-sm">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </FadeIn>

              <FadeIn direction="left" delay={0.1}>
                <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
                  <h3 className="font-poppins font-bold text-xl mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-foreground">Phone</p>
                        <a href={`tel:${clinicInfo.phone}`} className="text-muted-foreground hover:text-primary">
                          {clinicInfo.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-foreground">Working Hours</p>
                        <p className="text-muted-foreground">{clinicInfo.hours.weekdays}</p>
                        <p className="text-muted-foreground">{clinicInfo.hours.sunday}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-foreground">Location</p>
                        <p className="text-muted-foreground">{clinicInfo.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="left" delay={0.2}>
                <div className="bg-secondary/10 rounded-2xl p-6">
                  <h3 className="font-semibold text-foreground mb-3">What to Bring</h3>
                  <ul className="space-y-2">
                    {[
                      "Valid ID proof",
                      "Previous medical records",
                      "List of current medications",
                      "Insurance card (if applicable)",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle className="h-4 w-4 text-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <FadeIn direction="right">
                <AppointmentForm preselectedDoctor={preselectedDoctor} />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
