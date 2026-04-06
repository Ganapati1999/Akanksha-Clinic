import type { Metadata } from "next"
import { SectionHeader } from "@/components/section-header"
import { GalleryGrid } from "@/components/gallery-grid"
import { FadeIn } from "@/components/motion-wrapper"
import { galleryImages, galleryCategories } from "@/lib/data"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Take a virtual tour of Akanksha Clinic. View our modern facilities, state-of-the-art equipment, and comfortable patient areas.",
}

export default function GalleryPage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Facility"
            title="Take a Look Around"
            description="Explore our modern clinic facilities, state-of-the-art equipment, and comfortable patient areas designed with your comfort in mind."
          />
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* <GalleryGrid images={galleryImages} categories={galleryCategories} /> */}
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Visit Us in Person
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                While photos give you a glimpse of our facilities, we invite you to visit
                us in person to experience our warm and welcoming environment. Our staff
                will be happy to show you around.
              </p>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">Clinic Address:</p>
                <p>Laxmi complex, Shinoli fata, Maharashtra</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
