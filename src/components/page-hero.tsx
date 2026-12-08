import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function PageHero({ eyebrow, title, description, image, imageAlt }: { eyebrow: string; title: string; description: string; image: string; imageAlt?: string }) {
  return (
    <section className="relative min-h-[620px] bg-[#17171D] text-[#F5F2E9]">
      <Image fill priority src={image} alt={imageAlt ?? ""} sizes="100vw" className="object-cover opacity-40"/>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,23,29,.88),rgba(23,23,29,.2))]"/>
      <div className="container-main relative flex min-h-[620px] items-end pb-16 pt-36">
        <div className="max-w-4xl">
          <p className="eyebrow mb-7 text-[#C59DFF]">{eyebrow}</p>
          <h1 className="display text-6xl sm:text-7xl lg:text-[92px]">{title}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/70">{description}</p>
        </div>
        <ArrowDown className="absolute bottom-16 right-12 hidden lg:block" size={28}/>
      </div>
    </section>
  );
}
