import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 px-4 bg-[#F4FAFC] text-center">
      <div className="max-w-lg mx-auto">
        <div className="w-20 h-20 rounded-full bg-blue-50 text-[#219EBC] mx-auto mb-6 flex items-center justify-center">
          <AlertTriangle className="w-10 h-10" aria-hidden="true" />
        </div>
        <p className="font-display text-6xl font-bold text-[#219EBC] mb-2">404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-slate-600 text-base mb-8">
          The page you are looking for may have moved or does not exist. Use the button below to
          return to the homepage.
        </p>
        <Link
          href="/"
          className="min-h-[48px] px-8 py-3 rounded-full bg-[#FFB703] hover:bg-[#219EBC] text-[#023047] hover:text-white font-semibold text-base transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Go Back Home</span>
        </Link>
      </div>
    </section>
  );
}
