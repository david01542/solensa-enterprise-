import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SolensaVisualField } from "@/components/solensa-visual-field";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <SolensaVisualField />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(190,197,202,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.96),rgba(16,35,45,0.48))]"
      />
      <div className="container-main relative">
        <p className="eyebrow text-[var(--solensa-platinum)]">404 / Page not found</p>
        <h1 className="display mt-8 text-6xl sm:text-8xl lg:text-9xl">A path not yet built.</h1>
        <p className="mt-7 max-w-xl text-[var(--solensa-white)]/74">
          The page you requested may have moved or does not exist.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 border-b border-[var(--solensa-platinum)]/45 pb-3 text-sm text-[var(--solensa-platinum)] transition hover:border-[var(--solensa-white)] hover:text-[var(--solensa-white)]"
        >
          <ArrowLeft size={16} />
          Return home
        </Link>
      </div>
    </section>
  );
}
