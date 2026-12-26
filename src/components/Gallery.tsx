import Image from "next/image";
import { galleryPhotos } from "@/content/photos";

export function Gallery() {
  if (galleryPhotos.length === 0) return null;
  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <h2 id="gallery-title">গ্যালারি</h2>
        <ul className="gallery">
          {galleryPhotos.map((photo) => (
            <li key={photo.src.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                placeholder="blur"
                sizes="(min-width: 900px) 380px, (min-width: 560px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
