import { SectionHeader } from "@/components/section-header"
import { FadeIn, SlideIn } from "@/components/motion-wrapper"

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Legal"
            title="Privacy Policy"
            description="Learn how Akanksha Clinic collects, uses, and protects your personal and medical information."
          />
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <FadeIn>
            <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
              <p className="lead text-xl text-foreground font-medium mb-8">
                At Akanksha Clinic, we are committed to protecting your privacy and ensuring the security of your personal and medical information. This Privacy Policy outlines our practices regarding data collection and usage.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">1. Information We Collect</h3>
                  <p>
                    We may collect the following types of information when you use our services or visit our clinic:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li><strong>Personal Information:</strong> Name, contact details (email, phone number), date of birth, and address.</li>
                    <li><strong>Medical Information:</strong> Health history, consultation notes, test results, and treatment plans.</li>
                    <li><strong>Usage Data:</strong> Information about how you interact with our website, including IP address, browser type, and pages visited.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">2. How We Use Your Information</h3>
                  <p>
                    The information we collect is used strictly for the following purposes:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>To provide high-quality medical care and personalized treatment.</li>
                    <li>To schedule appointments, send reminders, and communicate with you regarding your health.</li>
                    <li>For billing, processing payments, and insurance claims.</li>
                    <li>To improve our website, services, and overall patient experience.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">3. Data Protection and Security</h3>
                  <p>
                    We implement strict security measures to safeguard your personal and medical information against unauthorized access, alteration, disclosure, or destruction. However, please note that no method of electronic transmission or storage is 100% secure.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">4. Information Sharing and Disclosure</h3>
                  <p>
                    We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our clinic or serving you (such as diagnostic labs or specialists), so long as those parties agree to keep this information confidential. We may also release your information when we believe release is appropriate to comply with the law.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">5. Your Rights</h3>
                  <p>
                    You have the right to request access to your personal and medical records, ask for corrections, or request deletion of certain data subject to legal and medical record retention requirements. Please contact us directly to exercise these rights.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4 font-poppins">6. Changes to This Policy</h3>
                  <p>
                    Akanksha Clinic reserves the right to update this Privacy Policy at any time. Any changes will be posted on this page with an updated revision date.
                  </p>
                </div>

                <div className="bg-muted p-6 rounded-xl mt-8">
                  <h3 className="text-xl font-bold text-foreground mb-2 font-poppins">Contact Us</h3>
                  <p>
                    If you have any questions or concerns regarding this Privacy Policy, please contact us at:
                  </p>
                  <ul className="mt-2 space-y-1">
                    <li><strong>Email:</strong> akankshaclinicofficial@gmail.com</li>
                    <li><strong>Phone:</strong> +91 9663710569</li>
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
