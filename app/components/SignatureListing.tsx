import Link from "next/link";
import { properties, type Property } from "../data/properties";
import { canShowOnWebsite, normalizeStatus } from "../data/statusLogic";

export default function SignatureListing() {
  // First normalize all properties (auto-archive if 90 days passed)
  const normalizedProperties = properties.map((property) =>
    normalizeStatus(property)
  );

  // Filter for signature property only (isSignature === true)
  const signatureProperty = normalizedProperties.find(
    (property) => property.isSignature === true && canShowOnWebsite(property)
  );

  // Null guard - return early if no signature property
  if (!signatureProperty) {
    return null;
  }

  const status = signatureProperty.status === "Draft" || signatureProperty.status === "Archived"
    ? "Available"
    : (signatureProperty.status as "Available" | "Sold" | "Rented");

  return (
    <section className="px-6 md:px-12 py-12 md:py-[120px]" style={{ backgroundColor: '#111827' }}>
      <div className="max-w-[1300px] mx-auto">
        {/* Label */}
        <p className="text-sm mb-8 md:mb-6 tracking-wider uppercase leading-relaxed" style={{ color: '#9AA3B2', lineHeight: '1.6' }}>
          Signature Listing
        </p>

        {/* Single Column Layout */}
        <div className="space-y-10 md:space-y-8">
          {/* Full-width property image - explicitly bound to signature-main.jpg */}
          <div 
            className="w-full h-[400px] md:h-[500px] bg-cover bg-center overflow-hidden card"
            style={{
              backgroundImage: "url('/images/signature-main.jpg')",
            }}
          >
            <div className="w-full h-full bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>

          {/* Details */}
          <div className="space-y-8 text-center md:text-left">
            {/* Title - Luxury serif heading */}
            <h2 className="text-4xl md:text-5xl text-white leading-tight" style={{ fontWeight: 600 }}>
              {signatureProperty.title}
            </h2>

            {/* Location */}
            <p className="text-lg leading-relaxed" style={{ color: '#C7CCD6', lineHeight: '1.75' }}>
              {signatureProperty.zone} Delhi • {signatureProperty.areas.join(", ")}
            </p>

            {/* Key Details - Inline */}
            <div className="flex flex-wrap gap-2 md:gap-4" style={{ color: '#9AA3B2' }}>
              {signatureProperty.bhk && (
                <span>{signatureProperty.bhk} BHK</span>
              )}
              {signatureProperty.ownershipType && (
                <span>• {signatureProperty.ownershipType}</span>
              )}
              <span>• {signatureProperty.propertyType}</span>
              <span>• {status}</span>
            </div>

            {/* Price */}
            <div className="pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <p className="text-3xl md:text-4xl text-white" style={{ fontWeight: 500 }}>
                {signatureProperty.price
                  ? `₹${signatureProperty.price.toLocaleString("en-IN")}`
                  : "Price on Request"}
              </p>
            </div>

            {/* CTA - Large tap-friendly button (≥44px height) */}
            <div className="pt-6 md:pt-4">
              <Link
                href={`/property/${signatureProperty.id}`}
                className="inline-block btn-primary hover-gold w-full md:w-auto text-center px-10 py-5 text-base md:text-sm"
                aria-label={`View details for ${signatureProperty.title}`}
                style={{
                  minHeight: '56px', // ≥44px for mobile tap-friendly
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: '1.5'
                }}
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
