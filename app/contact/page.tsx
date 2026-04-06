"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { SectionHeader } from "@/components/section-header"
import { FadeIn } from "@/components/motion-wrapper"
import { clinicInfo } from "@/lib/data"
import { cn } from "@/lib/utils"

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: [clinicInfo.phone, `Emergency: ${clinicInfo.emergency}`],
    action: { href: `tel:${clinicInfo.phone}`, label: "Call Now" },
  },
  {
    icon: Mail,
    title: "Email",
    details: [clinicInfo.email],
    action: { href: `mailto:${clinicInfo.email}`, label: "Send Email" },
  },
  {
    icon: MapPin,
    title: "Address",
    details: [clinicInfo.address],
    action: { href: clinicInfo.mapUrl, label: "Get Directions" },
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: [clinicInfo.hours.weekdays, clinicInfo.hours.sunday],
  },
]

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${clinicInfo.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Contact Form: ${data.subject}`,
          Name: data.name,
          Email: data.email,
          Phone: data.phone,
          Subject: data.subject,
          Message: data.message,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      setIsSubmitted(true)
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Failed to send your message. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Get in Touch"
            title="Contact Us"
            description="Have questions or need assistance? Our team is here to help. Reach out to us through any of the channels below."
          />
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <FadeIn key={info.title} delay={index * 0.1}>
                <Card className="h-full hover:shadow-lg transition-shadow border-border/50">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <info.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-poppins font-semibold text-lg mb-2">{info.title}</h3>
                    <div className="space-y-1 mb-4">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-muted-foreground text-sm">{detail}</p>
                      ))}
                    </div>
                    {info.action && (
                      <a
                        href={info.action.href}
                        target={info.action.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-primary text-sm font-medium hover:underline"
                      >
                        {info.action.label}
                      </a>
                    )}
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <FadeIn direction="left">
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-poppins text-2xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form and we will get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="h-8 w-8 text-secondary" />
                      </div>
                      <h3 className="font-poppins text-xl font-bold mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground mb-4">
                        Thank you for reaching out. We will respond to your inquiry soon.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <FieldGroup>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Field>
                            <FieldLabel htmlFor="name">Full Name *</FieldLabel>
                            <Input
                              id="name"
                              placeholder="John Doe"
                              {...form.register("name")}
                              className={cn(form.formState.errors.name && "border-destructive")}
                            />
                            {form.formState.errors.name && (
                              <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>
                            )}
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="phone">Phone Number *</FieldLabel>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+91 98765 43210"
                              {...form.register("phone")}
                              className={cn(form.formState.errors.phone && "border-destructive")}
                            />
                            {form.formState.errors.phone && (
                              <p className="text-sm text-destructive mt-1">{form.formState.errors.phone.message}</p>
                            )}
                          </Field>
                        </div>

                        <Field>
                          <FieldLabel htmlFor="email">Email Address *</FieldLabel>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            {...form.register("email")}
                            className={cn(form.formState.errors.email && "border-destructive")}
                          />
                          {form.formState.errors.email && (
                            <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                          )}
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="subject">Subject *</FieldLabel>
                          <Input
                            id="subject"
                            placeholder="How can we help?"
                            {...form.register("subject")}
                            className={cn(form.formState.errors.subject && "border-destructive")}
                          />
                          {form.formState.errors.subject && (
                            <p className="text-sm text-destructive mt-1">{form.formState.errors.subject.message}</p>
                          )}
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="message">Message *</FieldLabel>
                          <Textarea
                            id="message"
                            placeholder="Your message..."
                            rows={5}
                            {...form.register("message")}
                            className={cn(form.formState.errors.message && "border-destructive")}
                          />
                          {form.formState.errors.message && (
                            <p className="text-sm text-destructive mt-1">{form.formState.errors.message.message}</p>
                          )}
                        </Field>
                      </FieldGroup>

                      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </FadeIn>

            {/* Map */}
            <FadeIn direction="right" delay={0.2}>
              <div className="h-full min-h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border">
                <iframe
                  src="https://maps.google.com/maps?q=15.871379,74.39495&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "500px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Akanksha Clinic Location"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground mb-8">
                Can not find what you are looking for? Feel free to contact us directly.
              </p>
              <div className="text-left space-y-6">
                {[
                  {
                    q: "Do I need an appointment to visit the clinic?",
                    a: "While walk-ins are welcome, we recommend booking an appointment to minimize waiting time and ensure you get adequate time with your doctor.",
                  },

                  {
                    q: "What are your emergency services?",
                    a: "We provide 24/7 emergency consultation via phone. For emergencies, call our emergency line at +91 9663710569.",
                  },
                ].map((faq, index) => (
                  <div key={index} className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
