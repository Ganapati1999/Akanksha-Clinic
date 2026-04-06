import { SectionHeader } from "@/components/section-header"
import { FadeIn, SlideIn } from "@/components/motion-wrapper"

export default function TermsOfServicePage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Legal"
            title="Terms of Service"
            description="Please read these terms and conditions carefully before using our services."
          />
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <FadeIn>
            <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
              <p className="lead text-xl text-foreground font-medium mb-8">
                Welcome to Akanksha Clinic. By accessing our website or utilizing our clinical services, you agree to comply with and be bound by the following Terms of Service.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">1. Acceptance of Terms</h3>
                  <p>
                    By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement. In addition, when using this clinic&apos;s particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">2. Medical Disclaimer</h3>
                  <p>
                    The content on this website is provided for informational purposes only. It is not intended as medical advice, nor is it a substitute for professional medical expertise, diagnosis, or treatment. Always seek the advice of a qualified health provider with any questions you may have regarding a medical condition.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">3. Appointments and Cancellations</h3>
                  <p>
                    We require at least 24 hours notice for the cancellation or rescheduling of an appointment. Failure to do so may result in a cancellation fee or inability to schedule future appointments without prepayment.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">4. Clinic Policies</h3>
                  <p>
                    You agree to abide by all clinic policies, including our patient code of conduct, payment procedures, and any safety protocols (e.g., mask requirements or visiting hour limitations) in place when visiting Akanksha Clinic.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">5. Limitation of Liability</h3>
                  <p>
                    Akanksha Clinic and its staff shall not be liable for any direct, indirect, incidental, consequential, or exemplary damages resulting from your use of this website or inability to access services outside of regular operating commitments. Medical outcomes cannot be guaranteed.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">6. Changes to Terms</h3>
                  <p>
                    Akanksha Clinic reserves the right to modify these Terms of Service at any time. We do so by posting and drawing attention to the updated terms on the website. Your decision to continue to visit and make use of the site after such changes have been made constitutes your formal acceptance of the new Terms of Service.
                  </p>
                </div>

                <div className="bg-muted p-6 rounded-xl mt-8">
                  <h3 className="text-xl font-bold text-foreground mb-2 font-poppins">Contact Us</h3>
                  <p>
                    If you have any questions or concerns regarding our Terms of Service, please contact us at:
                  </p>
                  <ul className="mt-2 space-y-1">
                    <li><strong>Email:</strong> akankshaclinicofficial@gmail.com</li>
                    <li><strong>Phone:</strong> +91 98765 43210</li>
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
