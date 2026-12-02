import Image, { type StaticImageData } from "next/image";

export function EditorialImage({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <figure className="editorial-image">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1320px) 560px, (min-width: 760px) 43vw, 94vw"
      />
    </figure>
  );
}
