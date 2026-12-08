import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#17171D] text-[#F7F5EF]">
      <Image fill priority src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85" alt="Technology components in an engineering environment" sizes="100vw" className="object-cover opacity-30"/>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.96),rgba(16,16,20,.45))]"/>
      <div className="container-main relative"><p className="eyebrow text-[#C59DFF]">404 / Page not found</p><h1 className="display mt-8 text-7xl sm:text-9xl">A path not yet built.</h1><p className="mt-7 max-w-xl text-white/65">The page you requested may have moved or does not exist.</p><Link href="/" className="mt-10 inline-flex items-center gap-3 border-b border-white/30 pb-3 text-sm"><ArrowLeft size={16}/>Return home</Link></div>
    </section>
  );
}
