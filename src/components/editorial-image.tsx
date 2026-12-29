import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
};

export function EditorialImage({
  src,
  alt,
  label = "",
  className = "",
  sizes = "(max-width: 760px) 100vw, 50vw",
  priority = false,
  position = "50% 50%",
}: EditorialImageProps) {
  return (
    <figure className={`editorial-image ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="editorial-image-photo"
        style={{ objectPosition: position }}
      />
      <span aria-hidden="true" className="editorial-image-grade" />
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}
