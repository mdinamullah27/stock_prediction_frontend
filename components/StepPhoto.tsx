import { getTranslations } from "@/lib/locale-server";
import Image from "next/image";

export type StepImage = {
  name: string;
  alt: string;
};

export const fastPhotos = {
  face: { name: "fast-face", alt: "A caregiver watching as a man tries to smile" },
  arms: { name: "fast-arms", alt: "A man holding his arms forward with one arm lower than the other" },
  speech: { name: "fast-speech", alt: "A caregiver listening to a man as he tries to speak" },
  time: { name: "fast-time", alt: "A caregiver making a phone call beside the person with symptoms" },
} satisfies Record<string, StepImage>;

export async function StepPhoto({ photo }: { photo: StepImage }) {
  const t = await getTranslations();

  return (
    <figure className="step-photo">
      <Image
        src={`/editorial/steps/${photo.name}.webp`}
        alt={t(photo.alt)}
        width={768}
        height={384}
        sizes="(min-width: 1200px) 320px, (min-width: 760px) 30vw, 90vw"
      />
    </figure>
  );
}
