"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import { format } from "date-fns"
import { CalendarIcon, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { cn } from "@/lib/utils"

const appointmentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().min(1, "Please select a time slot"),
  doctor: z.string().min(1, "Please select a doctor"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
})

type AppointmentFormData = z.infer<typeof appointmentSchema>

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM",
  "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
]

const doctors = [
  { id: "dr-pramod", name: "Dr. Pramod L Bamuche - General Physician and Surgeon" },
  { id: "dr-pooja", name: "Dr. Pooja P Bamuche - Family Physician" },
]

const services = [
  "General Consultation",
  "Pediatric Care",
  "Women's Health",
  "Orthopedic Consultation",
  "Skin Treatment",
  "Health Checkup",
  "Vaccination",
  "Lab Tests",
]

interface AppointmentFormProps {
  preselectedDoctor?: string
}

export function AppointmentForm({ preselectedDoctor }: AppointmentFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      doctor: preselectedDoctor || "",
      service: "",
      message: "",
    },
  })

  const onSubmit = async (data: AppointmentFormData) => {
    setIsLoading(true)

    try {
      const doctorName = doctors.find((d) => d.id === data.doctor)?.name || data.doctor

      const response = await fetch("https://formsubmit.co/ajax/akankshaclinicofficial@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Appointment Request from ${data.name}`,
          Name: data.name,
          Email: data.email,
          Phone: data.phone,
          Date: format(data.date, "PPP"),
          Time: data.time,
          Doctor: doctorName,
          Service: data.service,
          Message: data.message || "No additional message",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      console.log("Appointment requested successfully:", data)
      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Failed to submit the appointment request. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-secondary" />
        </div>
        <h3 className="font-poppins text-2xl font-bold text-foreground mb-2">
          Appointment Requested!
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Thank you for booking with Akanksha Clinic. We will contact you shortly
          to confirm your appointment.
        </p>
        <Button onClick={() => setIsSubmitted(false)}>
          Book Another Appointment
        </Button>
      </motion.div>
    )
  }

  return (
    <Card className="border-border/50 shadow-lg">
      <CardHeader>
        <CardTitle className="font-poppins text-2xl">Book an Appointment</CardTitle>
        <CardDescription>
          Fill out the form below and we will get back to you shortly.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FieldGroup>
            {/* Personal Information */}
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

            {/* Appointment Details */}
            <div className="grid md:grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Preferred Date *</FieldLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !form.watch("date") && "text-muted-foreground",
                        form.formState.errors.date && "border-destructive"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {form.watch("date") ? format(form.watch("date"), "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={form.watch("date")}
                      onSelect={(date) => form.setValue("date", date as Date)}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {form.formState.errors.date && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.date.message}</p>
                )}
              </Field>

              <Field>
                <FieldLabel>Preferred Time *</FieldLabel>
                <Select onValueChange={(value) => form.setValue("time", value)}>
                  <SelectTrigger className={cn(form.formState.errors.time && "border-destructive")}>
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.time && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.time.message}</p>
                )}
              </Field>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Select Doctor *</FieldLabel>
                <Select
                  defaultValue={preselectedDoctor}
                  onValueChange={(value) => form.setValue("doctor", value)}
                >
                  <SelectTrigger className={cn(form.formState.errors.doctor && "border-destructive")}>
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.doctor && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.doctor.message}</p>
                )}
              </Field>

              <Field>
                <FieldLabel>Service Required *</FieldLabel>
                <Select onValueChange={(value) => form.setValue("service", value)}>
                  <SelectTrigger className={cn(form.formState.errors.service && "border-destructive")}>
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.service && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.service.message}</p>
                )}
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="message">Additional Message (Optional)</FieldLabel>
              <Textarea
                id="message"
                placeholder="Any specific concerns or requirements..."
                rows={4}
                {...form.register("message")}
              />
            </Field>
          </FieldGroup>

          <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Request Appointment"
            )}
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            By submitting this form, you agree to our{" "}
            <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
