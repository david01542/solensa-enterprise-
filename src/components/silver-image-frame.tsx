import Image from "next/image";

export function SilverImageFrame({
  src = "/images/solensa/showcase/silver-wire-mesh.webp",
  alt,
  caption,
  className = "",
}: {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={`site-silver-visual ${className}`}>
      <Image fill priority src={src} alt={alt} sizes="(max-width: 760px) 100vw, 46vw" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
