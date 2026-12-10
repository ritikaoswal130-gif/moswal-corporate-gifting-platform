import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata = {
  title: "Privacy Policy | M. Oswal Marketing",
  description: "Privacy policy for M. Oswal Marketing corporate gifting platform.",
};

export default function PrivacyPolicy() {
  return (
    <section className="py-24 bg-white min-h-screen">
      <Container>
        <Breadcrumb items={[{ label: "Privacy Policy" }]} />
        
        <div className="max-w-3xl mt-8">
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-slate-500 text-sm">
            Last updated: August 2026
          </p>

          <div className="mt-12 space-y-10 text-slate-600 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us when you request a quote, 
                create an account, or contact our team. This may include your name, email address, 
                phone number, company name, and shipping details.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to process your orders, communicate with you 
                about quotes and deliveries, improve our services, and send promotional offers 
                (only with your consent).
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information. 
                However, no method of transmission over the Internet is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">4. Third-Party Services</h2>
              <p>
                We do not sell your personal information. We may share data with trusted 
                logistics partners solely for the purpose of order fulfillment.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:info@moswalmarketing.com" className="text-blue-600 hover:underline">
                  info@moswalmarketing.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}