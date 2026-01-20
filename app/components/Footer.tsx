export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-12" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#0B1320' }}>
      <div className="max-w-[1300px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8">
          <div>
            <p className="text-xl tracking-tight text-white" style={{ fontWeight: 500 }}>
              KREDOX <span style={{ color: '#9AA3B2' }}>REALITY</span>
            </p>
            <p className="text-sm mt-2" style={{ color: '#9AA3B2' }}>
              Premium Real Estate Advisory | Delhi
            </p>
          </div>
          <div className="text-sm" style={{ color: '#9AA3B2' }}>
            <p>© 2025 Kredox Reality. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
