import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-transparent">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
        <Link href="/" className="text-xl hover:opacity-80 tracking-tight text-white" style={{ fontWeight: 500, transition: 'all 0.5s ease' }}>
          KREDOX <span style={{ color: '#9AA3B2' }}>REALITY</span>
        </Link>

        <nav className="hidden md:flex gap-8 text-sm" style={{ color: '#C7CCD6' }}>
          <Link href="/" className="hover:text-white" style={{ transition: 'all 0.5s ease' }}>
            Properties
          </Link>
          <Link href="/" className="hover:text-white" style={{ transition: 'all 0.5s ease' }}>
            About
          </Link>
          <Link href="/" className="hover:text-white" style={{ transition: 'all 0.5s ease' }}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
  