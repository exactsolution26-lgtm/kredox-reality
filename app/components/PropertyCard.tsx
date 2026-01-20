import Link from "next/link";

type Props = {
  id: string;
  title: string;
  price?: number;
  status: "Available" | "Sold" | "Rented";
  zone: string;
  areas: string[];
};

export default function PropertyCard({
  id,
  title,
  price,
  status,
  zone,
  areas,
}: Props) {
  return (
    <Link
      href={`/property/${id}`}
      className="block group card overflow-hidden"
      aria-label={`View property: ${title}`}
    >
      {/* Property image on top */}
      <div 
        className="w-full h-64 bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')",
        }}
      >
        {/* Status badge overlay */}
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
              status === "Available"
                ? "bg-green-600/90 text-white"
                : status === "Sold"
                ? "bg-red-600/90 text-white"
                : "bg-yellow-600/90 text-white"
            }`}
          >
            {status}
          </span>
        </div>
        {/* Subtle overlay on hover - brightness + soft border only, no scale/zoom effects */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10" style={{ transition: 'all 0.5s ease' }}></div>
      </div>

      {/* Card content */}
      <div className="p-6 md:p-8">
        {/* Property name */}
        <h3 className="text-xl mb-3 md:mb-2 text-white group-hover:text-slate-300 leading-relaxed" style={{ fontWeight: 500, transition: 'all 0.5s ease', lineHeight: '1.6' }}>
          {title}
        </h3>

        {/* Location - soft */}
        <p className="text-sm mb-5 md:mb-4 leading-relaxed" style={{ color: '#9AA3B2', lineHeight: '1.6' }}>
          {zone} • {areas.join(", ")}
        </p>

        {/* Price - subtle highlight */}
        <p className="text-2xl text-white" style={{ fontWeight: 500 }}>
          {price ? `₹${price.toLocaleString("en-IN")}` : "Price on Request"}
        </p>
      </div>
    </Link>
  );
}
