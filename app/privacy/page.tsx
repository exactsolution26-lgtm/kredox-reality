import Link from "next/link";

// ISR: Revalidate privacy page every 86400 seconds (24 hours)
export const revalidate = 86400;

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>

        {/* Last Updated */}
        <p className="text-sm mb-12" style={{ color: '#9AA3B2' }}>
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        {/* Content */}
        <div className="space-y-8 text-lg leading-relaxed" style={{ color: '#C7CCD6' }}>
          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              1. Information We Collect
            </h2>
            <p>
              We collect information you provide directly, including name, mobile number, property preferences, and enquiry details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              2. How We Use Your Information
            </h2>
            <p>
              We use collected information to respond to your enquiries, match properties to your requirements, and communicate regarding properties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              3. Information Sharing
            </h2>
            <p>
              We do not sell or share your personal information with third parties except as necessary to fulfill your property enquiries.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              4. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              5. Your Rights
            </h2>
            <p>
              You may request access, correction, or deletion of your personal information by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-4 text-white" style={{ fontWeight: 500 }}>
              6. Contact
            </h2>
            <p>
              For privacy-related questions, contact us through the website enquiry form.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
