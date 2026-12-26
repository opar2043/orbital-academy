import { siFacebook, siInstagram, siTiktok, siWhatsapp, siYoutube } from "simple-icons";

const paths = {
  facebook: siFacebook.path,
  instagram: siInstagram.path,
  tiktok: siTiktok.path,
  whatsapp: siWhatsapp.path,
  youtube: siYoutube.path,
};

export function BrandIcon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
