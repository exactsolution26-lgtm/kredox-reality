import { properties, type Property } from "../data/properties";
import PropertyCard from "./PropertyCard";
import { canShowOnWebsite, normalizeStatus } from "../data/statusLogic";

export default function PropertyList() {
  // First normalize all properties (auto-archive if 90 days passed)
  const normalizedProperties: Property[] = properties.map((property) =>
    normalizeStatus(property)
  );

  // Filter for featured properties only (isFeatured === true)
  const featuredProperties = normalizedProperties.filter(
    (property) => {
      const prop = property as Property & { isFeatured?: boolean };
      return prop.isFeatured === true && canShowOnWebsite(property);
    }
  );

  // Hard limit: maximum 3 featured properties
  const displayProperties = featuredProperties.slice(0, 3);

  return (
    <section className="px-6 md:px-12 py-24 bg-[#0a0e1a]">
      <div className="max-w-[1300px] mx-auto">
        {/* Very big, bold heading */}
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white tracking-tight mb-6">
          Featured Developments
        </h2>
        {/* One line description */}
        <p className="text-lg text-slate-400 mb-16 max-w-2xl">
          Curated selection of premium properties in prime Delhi locations
        </p>

        {/* Featured properties - grid layout only, max 3 */}
        <div className="grid md:grid-cols-3 gap-8">
          {displayProperties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            price={property.price}
            status={
              property.status === "Draft" || property.status === "Archived"
                ? "Available"
                : (property.status as "Available" | "Sold" | "Rented")
            }
            zone={`${property.zone} Delhi`}
            areas={property.areas}
          />
        ))}
        </div>
      </div>
    </section>
  );
}
