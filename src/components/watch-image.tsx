import Image from "next/image";

// Mahsulot rasmini nafis "yorug'lik-qutisi" (light tile) ichida ko'rsatadi.
// Rasm foni oq bo'lgani uchun ochiq tile luxury katalog uslubini beradi.
export default function WatchImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white ${className ?? ""}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain p-4"
      />
    </div>
  );
}
