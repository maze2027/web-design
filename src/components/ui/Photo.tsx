import Image from "next/image";
import { IMG, type ImgKey } from "@/config/images";

/** Cover image that fills its (relative) parent. Decorative by default. */
export function Photo({
  img,
  alt = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className = "",
}: {
  img: ImgKey | string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const src = img in IMG ? IMG[img as ImgKey] : img;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
}
