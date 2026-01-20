export default function WhyKredox() {
  return (
    <section className="px-6 md:px-12 py-16 md:py-[120px]" style={{ backgroundColor: '#0B1320' }}>
      <div className="max-w-[1300px] mx-auto">
        <h2 className="text-4xl md:text-5xl mb-20 text-white tracking-tight" style={{ fontWeight: 600 }}>
          Why Kredox
        </h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1 */}
          <div className="text-center md:text-left">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto md:mx-0" style={{ backgroundColor: '#151F32', border: '1px solid rgba(255,255,255,0.08)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontWeight: 500 }}>
              Curated South Delhi Inventory
            </h3>
            <p className="leading-relaxed" style={{ color: '#C7CCD6' }}>
              Handpicked properties in prime locations, verified for quality and authenticity
            </p>
          </div>

          {/* Column 2 */}
          <div className="text-center md:text-left">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto md:mx-0" style={{ backgroundColor: '#151F32', border: '1px solid rgba(255,255,255,0.08)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontWeight: 500 }}>
              Verified Owners & Properties
            </h3>
            <p className="leading-relaxed" style={{ color: '#C7CCD6' }}>
              Every listing verified with owners, ensuring transparent and secure transactions
            </p>
          </div>

          {/* Column 3 */}
          <div className="text-center md:text-left">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto md:mx-0" style={{ backgroundColor: '#151F32', border: '1px solid rgba(255,255,255,0.08)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontWeight: 500 }}>
              Discreet, Professional Advisory
            </h3>
            <p className="leading-relaxed" style={{ color: '#C7CCD6' }}>
              Confidential service for high-net-worth clients with personalized property solutions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
