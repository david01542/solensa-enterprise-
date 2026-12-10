import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative min-h-[540px] overflow-hidden bg-[#10232D] text-[#FBF7F3] sm:min-h-[600px]">
      {image && (
        <Image
          fill
          priority
          src={image}
          alt={imageAlt ?? ""}
          sizes="100vw"
          className="object-cover opacity-28"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(236,136,102,0.18),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.52))]"
      />
      <div className="container-main relative flex min-h-[540px] items-end pb-16 pt-36 sm:min-h-[600px]">
        <div className="max-w-4xl">
          <p className="eyebrow mb-7 text-[#F4A588]">{eyebrow}</p>
          <h1 className="display text-5xl sm:text-7xl lg:text-[88px]">{title}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#FBF7F3]/75">{description}</p>
        </div>
        <ArrowDown aria-hidden="true" className="absolute bottom-16 right-12 hidden text-[#F4A588] lg:block" size={26} />
      </div>
    </section>
  );
}
