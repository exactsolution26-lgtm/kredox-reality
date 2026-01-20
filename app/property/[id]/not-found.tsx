import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-6 md:px-20 py-20 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl mb-4" style={{ fontWeight: 600 }}>Property Not Found</h1>
        <p className="text-slate-400 mb-6">
          The property you're looking for doesn't exist or has been removed.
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
