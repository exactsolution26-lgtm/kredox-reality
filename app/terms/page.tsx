import Link from "next/link";

// ISR: Revalidate terms page every 86400 seconds (24 hours)
export const revalidate = 86400;

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0B1320] text-white">
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-[120px]">
        {/* Back link */}
        <Link
          href="/"
          className="inline-block mb-8 hover:text-white transition text-sm"
          style={{ color: '#9AA3B2' }}
        >
          ← Back to Home
        </Link>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl mb-8 text-white" style={{ fontWeight: 600 }}>
          Terms of Service
        </h1>

        {/* Last Updated */}
        <p className="text-sm mb-12" style={{ color: '#9AA3B2' }}>
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        {/* Content */}
        <div className="space-y-8 text-lg leading-relaxed" style={{ color: '#C7CCD6' }}>
          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By using this website, you agree to be bound by these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              2. Use of Website
            </h2>
            <p>
              This website is for informational purposes. Property availability, pricing, and details are subject to change without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              3. Property Information
            </h2>
            <p>
              Property listings are provided for information only. We do not guarantee accuracy, availability, or completeness of property details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              4. Enquiries
            </h2>
            <p>
              Submitting an enquiry does not constitute a binding agreement. All transactions are subject to separate agreements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              5. Limitation of Liability
            </h2>
            <p>
              We are not liable for any loss or damage arising from use of this website or reliance on information provided.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              6. Modifications
            </h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use constitutes acceptance of modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              7. Contact
            </h2>
            <p>
              For questions regarding these terms, contact us through the website enquiry form.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
