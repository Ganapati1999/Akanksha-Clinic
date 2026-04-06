import type { Doctor } from "@/components/doctor-card"
import type { Service } from "@/components/service-card"
import type { GalleryImage } from "@/components/gallery-grid"
import type { Testimonial } from "@/components/testimonial-card"

export const doctors: Doctor[] = [

  {
    id: "dr-pramod",
    name: "Dr. Pramod L Bamuche",
    specialty: "General Physician and Surgeon",
    qualifications: "BHMS",
    experience: "10+ Years",
    image: "/images/doctors/doctor-1.png",
    availability: "Mon-Sat: 9:00 AM - 2:00 PM, 5:00 PM - 7:30 PM",
    phone: "+91 69901 11996",
    languages: ["Hindi", "English", "Marathi", "Kannada"],
  },
  {
    id: "dr-pooja",
    name: "Dr. Pooja P Bamuche",
    specialty: "Family Physician",
    qualifications: "BHMS",
    experience: "8+ Years",
    image: "/images/doctors/doctor-2.png",
    availability: "Mon-Sat: 9:00 AM - 2:00 PM, 5:00 PM - 7:30 PM",
    phone: "+91 73532 70457",
    languages: ["Hindi", "English", "Marathi", "Kannada"],
  },
]

export const services: Service[] = [
  {
    id: "general-medicine",
    title: "General Medicine",
    description: "Comprehensive primary healthcare services for adults including diagnosis and treatment of common illnesses, chronic disease management, and preventive care.",
    iconName: "Stethoscope",
    features: ["Routine Checkups", "Chronic Disease Management", "Fever & Infections", "Blood Pressure Control"],
  },
  {
    id: "pediatrics",
    title: "Pediatrics",
    description: "Specialized healthcare for infants, children, and adolescents with focus on growth monitoring, vaccinations, and treatment of childhood illnesses.",
    iconName: "Baby",
    features: ["Newborn Care", "Vaccination Programs", "Growth Monitoring", "Childhood Illnesses"],
  },
  {
    id: "gynecology",
    title: "Gynecology & Women's Health",
    description: "Complete women's healthcare services including prenatal care, routine gynecological exams, family planning, and treatment of women-specific conditions.",
    iconName: "Heart",
    features: ["Prenatal Care", "Family Planning", "Menstrual Disorders", "Menopause Care"],
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    description: "Expert care for bone, joint, and muscle conditions including fracture treatment, sports injuries, arthritis management, and rehabilitation.",
    iconName: "Bone",
    features: ["Fracture Care", "Joint Pain Treatment", "Sports Injuries", "Arthritis Management"],
  },
  {
    id: "dermatology",
    title: "Dermatology",
    description: "Comprehensive skin care services for all ages including treatment of skin conditions, cosmetic procedures, and hair and nail disorders.",
    iconName: "Sun",
    features: ["Skin Conditions", "Acne Treatment", "Cosmetic Procedures", "Hair & Nail Disorders"],
  },
  {
    id: "diagnostics",
    title: "Diagnostics & Lab",
    description: "State-of-the-art diagnostic facilities including blood tests, imaging services, ECG, and other essential diagnostic procedures.",
    iconName: "Microscope",
    features: ["Blood Tests", "X-Ray & Imaging", "ECG", "Urine Analysis"],
  },
  {
    id: "vaccination",
    title: "Vaccination Services",
    description: "Complete vaccination programs for children and adults including routine immunizations, travel vaccines, and flu shots.",
    iconName: "Syringe",
    features: ["Child Immunization", "Adult Vaccines", "Travel Vaccination", "Flu Shots"],
  },
  {
    id: "cardiology",
    title: "Cardiology",
    description: "Heart health services including ECG, heart checkups, hypertension management, and cardiac risk assessment.",
    iconName: "Activity",
    features: ["Heart Checkups", "ECG Testing", "Hypertension Care", "Cardiac Risk Assessment"],
  },
]

export const galleryImages: GalleryImage[] = [
  { id: "1", src: "/images/gallery/clinic-1.jpg", alt: "Modern reception area", category: "Facility" },
  { id: "2", src: "/images/gallery/clinic-2.jpg", alt: "Consultation room", category: "Facility" },
  { id: "3", src: "/images/gallery/clinic-3.jpg", alt: "Waiting area", category: "Facility" },
  { id: "4", src: "/images/gallery/clinic-4.jpg", alt: "Diagnostic lab", category: "Equipment" },
  { id: "5", src: "/images/gallery/clinic-5.jpg", alt: "Medical equipment", category: "Equipment" },
  { id: "6", src: "/images/gallery/clinic-6.jpg", alt: "Pharmacy section", category: "Facility" },
  { id: "7", src: "/images/gallery/clinic-7.jpg", alt: "Pediatric room", category: "Facility" },
  { id: "8", src: "/images/gallery/clinic-8.jpg", alt: "Advanced diagnostics", category: "Equipment" },
]

export const galleryCategories = ["Facility", "Equipment"]

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ganapati patil",
    role: "Patient",
    content: "Dr. Pramod is incredibly thorough and takes time to explain everything. We have been visiting the clinic for years and always feel like family. Highly recommend!",
    rating: 5,
  },
  {
    id: "2",
    name: "Sarita Pejolli",
    role: "Mother of 1",
    content: "Dr. Pooja is a wonderful gynecologist. Her care during my pregnancy was exceptional and she made me feel so comfortable. The best clinic in Belgaum!",
    rating: 5,
  },
  {
    id: "3",
    name: "Imtiaz Mulla",
    role: "Patient",
    content: "Dr. Pramod diagnosed my chronic condition accurately after years of confusion elsewhere. His approach is patient and systematic. Very grateful for his care.",
    rating: 5,
  },
  {
    id: "4",
    name: "Rakesh Gupta",
    role: "Patient",
    content: "Both doctors are excellent. The clinic feels personal and warm, not like a big hospital. Dr. Pooja is very kind and knowledgeable. Truly trustworthy care.",
    rating: 5,
  },
  {
    id: "5",
    name: "Mahesh Patil",
    role: "Patient",
    content: "Quick appointments, almost no waiting time, and excellent advice from Dr. Pramod. The diagnostic facilities are modern and results are communicated promptly.",
    rating: 5,
  },
  {
    id: "6",
    name: "Shabana Ahmad",
    role: "Patient",
    content: "I have been coming here for my children's checkups and vaccinations with Dr. Pramod for 3 years. He is so gentle with kids. Our whole family trusts this clinic.",
    rating: 5,
  },
]

export const clinicInfo = {
  name: "Akanksha Clinic",
  tagline: "Your Family's Trusted Doctors",
  address: "Laxmi complex, Shinoli fata, Maharashtra",
  phone: "+91 9663710569",
  emergency: "+91 7353270457",
  email: "akankshaclinicofficial@gmail.com",
  hours: {
    weekdays: "Mon - Sat: 9:00 AM - 2:00 PM, 5:00 PM - 7:30 PM",
    sunday: "Sunday: 9:00 AM - 5:00 PM",
  },
  mapUrl: "https://www.google.com/maps/place/15%C2%B052'17.0%22N+74%C2%B023'41.8%22E/@15.871379,74.39495,17z/data=!3m1!4b1!4m4!3m3!8m2!3d15.871379!4d74.39495?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D",
  whatsapp: "91 9663710569",
  social: {
    facebook: "https://facebook.com/akankshaclinic",
    instagram: "https://instagram.com/akankshaclinic",
    twitter: "https://twitter.com/akankshaclinic",
  },
}
