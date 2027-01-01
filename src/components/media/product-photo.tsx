import Image from "next/image";

export function ProductPhoto({
  src,
  alt,
  sizes,
  priority = false,
  compact = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  compact?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={compact ? "object-contain p-1" : "object-contain p-4"}
    />
  );
}
