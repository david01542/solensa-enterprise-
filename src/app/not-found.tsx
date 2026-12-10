import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#10232D] text-[#FBF7F3]">
      <Image
        fill
        priority
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
        alt="Technology components in an engineering environment"
        sizes="100vw"
        className="object-cover opacity-24"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.96),rgba(16,35,45,0.48))]"
      />
      <div className="container-main relative">
        <p className="eyebrow text-[#F4A588]">404 / Page not found</p>
        <h1 className="display mt-8 text-6xl sm:text-8xl lg:text-9xl">A path not yet built.</h1>
        <p className="mt-7 max-w-xl text-[#FBF7F3]/74">
          The page you requested may have moved or does not exist.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 border-b border-[#F4A588]/45 pb-3 text-sm text-[#F4A588] transition hover:border-[#FBF7F3] hover:text-[#FBF7F3]"
        >
          <ArrowLeft size={16} />
          Return home
        </Link>
      </div>
    </section>
  );
}
