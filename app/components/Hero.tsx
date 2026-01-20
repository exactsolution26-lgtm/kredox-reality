export default function Hero() {
  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ height: '85vh' }}>
      {/* Full-width background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3')",
        }}
      >
        {/* Dark gradient overlay - black to transparent */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      {/* Content - Center aligned */}
      <div className="relative z-10 max-w-[1300px] mx-auto w-full px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          {/* Heading (H1) */}
          <h1 className="text-white mb-6" style={{ fontWeight: 600, fontSize: '36px', lineHeight: '1.1' }}>
            Luxury Homes Crafted for Visionaries
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-[#C7CCD6] leading-relaxed mb-10">
            Curated South Delhi residences & investments for discerning clients
          </p>

          {/* Buttons - Stacked vertically */}
          <div className="flex flex-col gap-4 md:gap-6 items-center">
            <button className="btn-primary hover-gold">
              View Signature Listings
            </button>
            <button className="btn-outline">
              Request Private Call Back
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}