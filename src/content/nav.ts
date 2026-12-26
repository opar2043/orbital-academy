import { galleryPhotos } from "./photos";

export const navItems = [
  { href: "#about", label: "আমাদের সম্পর্কে" },
  { href: "#courses", label: "কোর্স" },
  { href: "#admission", label: "ভর্তি" },
  ...(galleryPhotos.length > 0 ? [{ href: "#gallery", label: "গ্যালারি" }] : []),
  { href: "#faq", label: "প্রশ্নোত্তর" },
  { href: "#contact", label: "যোগাযোগ" },
];
