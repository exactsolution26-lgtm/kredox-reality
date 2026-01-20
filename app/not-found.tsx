import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0B1320' }}>
      <div className="text-center px-6">
        <h1 className="text-4xl md:text-5xl mb-4 text-white" style={{ fontWeight: 600 }}>
          Page Not Found
        </h1>
        <p className="text-lg mb-8" style={{ color: '#9AA3B2' }}>
          The page you're looking for doesn't exist.
        </p>
        <Link
          href="/"
          className="inline-block btn-primary hover-gold"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
