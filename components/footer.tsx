import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/services", label: "Services" },
  // { href: "/gallery", label: "Gallery" },
  { href: "/appointment", label: "Book Appointment" },
  { href: "/contact", label: "Contact Us" },
]

const services = [
  "General Medicine",
  "Pediatrics",
  "Gynecology",
  "Dermatology",
  "Orthopedics",
  "Diagnostics",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative flex items-center justify-center shrink-0">
                <Image src="/logo.png" alt="Akanksha Clinic Logo" fill className="object-contain" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-lg">Akanksha Clinic</h3>
                <p className="text-xs text-background/70">Dr. Pramod L Bamuche & Dr. Pooja P Bamuche</p>
              </div>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              Dr. Pramod L Bamuche and Dr. Pooja P Bamuche — a husband-and-wife doctor couple —
              have been providing personal, compassionate healthcare to Belgaum families since 2018.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-background/80 hover:text-primary transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+9663710569" className="flex items-start gap-3 text-background/80 hover:text-primary transition-colors">
                  <Phone className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p>+91 9663710569</p>
                    <p>+91 7353270457 (Emergency)</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:akankshaclinicofficial@gmail.com" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                  <Mail className="h-5 w-5 shrink-0" />
                  <span className="text-sm">akankshaclinicofficial@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-background/80 hover:text-primary transition-colors"
                >
                  <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                  <span className="text-sm">Laxmi complex, Shinoli fata, Maharashtra</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-background/80">
                <Clock className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>Mon - Sat: 9:00 AM - 2:00 PM, 5:00 PM - 7:30 PM</p>
                  <p>Sunday: 9:00 AM - 5:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
            <p>&copy; {new Date().getFullYear()} Akanksha Clinic. All rights reserved.</p>
            <p
              className="text-sm font-medium text-center"
              style={{
                background: "linear-gradient(90deg, #f59e0b, #ec4899, #8b5cf6, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Made with Love of Lord Krishna
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-background transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
