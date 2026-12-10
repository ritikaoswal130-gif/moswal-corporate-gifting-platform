import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata = {
  title: "Terms of Service | M. Oswal Marketing",
  description: "Terms of service for M. Oswal Marketing corporate gifting platform.",
};

export default function TermsOfService() {
  return (
    <section className="py-24 bg-white min-h-screen">
      <Container>
        <Breadcrumb items={[{ label: "Terms of Service" }]} />
        
        <div className="max-w-3xl mt-8">
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-4 text-slate-500 text-sm">
            Last updated: August 2026
          </p>

          <div className="mt-12 space-y-10 text-slate-600 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the M. Oswal Marketing website and services, you agree 
                to be bound by these Terms of Service. If you do not agree, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">2. Orders and Pricing</h2>
              <p>
                All orders are subject to acceptance and availability. Prices are quoted based on 
                quantity, customization requirements, and delivery location. Minimum Order Quantities (MOQ) apply.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Customization and Branding</h2>
              <p>
                Custom artwork and logos must be provided in acceptable formats. We reserve the 
                right to refuse orders containing copyrighted material without proper authorization.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">4. Delivery</h2>
              <p>
                Delivery timelines are estimates and depend on product availability, customization 
                complexity, and shipping location. Pan-India delivery is available.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Limitation of Liability</h2>
              <p>
                M. Oswal Marketing shall not be liable for any indirect, incidental, or consequential 
                damages arising from the use of our products or services.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}