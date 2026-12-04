import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-bold tracking-[0.18em] text-leaf-green-dark uppercase">
        Page Not Found
      </p>
      <h1 className="font-heading mt-3 text-4xl font-bold text-forest-teal sm:text-5xl">
        404
      </h1>
      <div className="mt-4 h-0.5 w-14 bg-academic-gold" />
      <p className="mt-4 text-base leading-relaxed text-ink-muted">
        The page you are looking for could not be found. Please return to the
        Vision Tree Residential School &amp; College homepage or explore our
        navigation menu above.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-forest-teal px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-teal-light"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
