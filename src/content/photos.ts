import type { StaticImageData } from "next/image";

// Real photos of the academy only. To add one, put the file in src/assets:
//
//   import classroom from "@/assets/classroom.jpg";
//   export const heroPhoto: Photo | null = { src: classroom, alt: "..." };

export type Photo = {
  src: StaticImageData;
  /** Describe what the photo shows, in Bangla. */
  alt: string;
};

/** Shown inside the orbit ring. While null, the logo is shown instead. */
export const heroPhoto: Photo | null = null;

/** While empty, the gallery section and its menu link are hidden. */
export const galleryPhotos: Photo[] = [];
