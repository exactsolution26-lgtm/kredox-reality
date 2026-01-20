import { properties, type Property } from "../../data/properties";
import Link from "next/link";
import { notFound } from "next/navigation";
import { canShowOnWebsite, normalizeStatus } from "../../data/statusLogic";
import PropertyEnquiry from "../../components/PropertyEnquiry";
import type { Metadata } from "next";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((p: Property) => p.id === id);

  if (!property) {
    return {
      title: "Property Not Found | Kredox Reality",
      description: "The requested property could not be found.",
    };
  }

  const normalizedProperty = normalizeStatus(property);
  const priceText = normalizedProperty.price
    ? `₹${normalizedProperty.price.toLocaleString("en-IN")}`
    : "Price on Request";

  // Fallback safe text if data missing
  const title = normalizedProperty.title || "Property";
  const propertyType = normalizedProperty.propertyType || "Property";
  const zone = normalizedProperty.zone || "Delhi";
  const areas = normalizedProperty.areas?.join(", ") || "Delhi";
  const bhkText = normalizedProperty.category === "Residential" && normalizedProperty.bhk 
    ? `${normalizedProperty.bhk} BHK ` 
    : "";

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yoursite.com';
  const canonicalUrl = `${baseUrl}/property/${id}`;

  return {
    title: `${title} | Kredox Reality`,
    description: `${bhkText}${propertyType} in ${zone} Delhi. ${priceText}. ${areas}.`,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

// ISR: Revalidate property pages every 300 seconds (5 minutes)
// Dynamic route - regenerated on-demand with ISR
export const revalidate = 300;

export default async function PropertyDetail({ params }: Props) {
  const { id } = await params;
  const property = properties.find((p: Property) => p.id === id);

  if (!property) {
    notFound();
  }

  // First normalize property (auto-archive if 90 days passed)
  const normalizedProperty = normalizeStatus(property);

  // Then check if property should be visible on website
  const isVisible = canShowOnWebsite(normalizedProperty);

  if (!isVisible) {
    return (
      <section className="px-6 md:px-20 py-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4" style={{ fontWeight: 600 }}>Property Not Available</h1>
          <p className="text-slate-400 mb-6">
            This property is not currently available for viewing.
          </p>
          <Link
            href="/"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  // Use normalized property for rendering
  const propertyToShow = normalizedProperty;

  // Build key highlights inline
  const highlights: string[] = [];
  if (propertyToShow.bhk) highlights.push(`${propertyToShow.bhk} BHK`);
  if (propertyToShow.ownershipType) highlights.push(propertyToShow.ownershipType);
  highlights.push(`${propertyToShow.zone} Delhi`);
  highlights.push(propertyToShow.status);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0B1320' }}>
      {/* 1. Hero Image / Banner - Full width, 55-60vh */}
      <div className="w-full h-[60vh] bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <p style={{ color: '#9AA3B2' }} className="text-lg">Property Image</p>
      </div>

      {/* 2. Property Info - Max width container */}
      <div className="max-w-[1300px] mx-auto px-6 md:px-12 py-16 md:py-[120px]">
        {/* Back link */}
        <Link
          href="/"
          className="inline-block mb-12 hover:text-white transition text-sm"
          style={{ color: '#9AA3B2' }}
        >
          ← Back to Properties
        </Link>

        {/* Property Headline - Big, Bold, One line */}
        <h1 className="text-5xl md:text-6xl mb-4 text-white" style={{ fontWeight: 600 }}>
          {propertyToShow.title}
        </h1>

        {/* Location - Smaller, Muted */}
        <p className="text-lg mb-6" style={{ color: '#9AA3B2' }}>
          {propertyToShow.zone} Delhi • {propertyToShow.areas.join(", ")}
        </p>

        {/* Price - Strong emphasis, separate line */}
        <div className="mb-12">
          <p className="text-3xl md:text-4xl text-white" style={{ fontWeight: 500 }}>
            {propertyToShow.price
              ? `₹${propertyToShow.price.toLocaleString("en-IN")}`
              : "Price on Request"}
            {propertyToShow.dealType === "Rent" && propertyToShow.price && (
              <span className="text-xl" style={{ color: '#9AA3B2', fontWeight: 400 }}> / month</span>
            )}
          </p>
        </div>

        {/* 3. Key Highlights - Inline, pipe separated */}
        <div className="mb-12 pb-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-lg" style={{ color: '#C7CCD6' }}>
            {highlights.join(" • ")}
          </p>
        </div>

        {/* 4. Description - Short, elegant, 3-4 lines */}
        <div className="mb-16 max-w-3xl">
          <p className="text-lg leading-relaxed" style={{ color: '#C7CCD6' }}>
            {propertyToShow.category === "Residential" 
              ? `Premium ${propertyToShow.propertyType} in ${propertyToShow.areas[0]}, ${propertyToShow.zone} Delhi. ${propertyToShow.bhk ? `Spacious ${propertyToShow.bhk}-bedroom` : "Well-designed"} property ${propertyToShow.ownershipType ? `with ${propertyToShow.ownershipType} ownership` : ""}. Located in a prime area with excellent connectivity and modern amenities.`
              : `Premium ${propertyToShow.propertyType} space in ${propertyToShow.areas[0]}, ${propertyToShow.zone} Delhi. Ideal for ${propertyToShow.dealType === "Rent" ? "leasing" : "investment"}. Prime location with excellent connectivity and modern infrastructure.`
            }
          </p>
        </div>

        {/* 5. Enquiry Box - Minimal, clean */}
        <div className="max-w-md">
          <PropertyEnquiry propertyId={propertyToShow.id} />
        </div>
      </div>
    </div>
  );
}
