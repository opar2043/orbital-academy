// Single source of truth for facts about the academy.
// Only add details here that the owner has confirmed.

export const site = {
  name: "অরবিটাল একাডেমি",
  nameEn: "Orbital Academy",
  tagline: "LEARN · LEAD · ACHIEVE",
  address:
    "বিএম ইউনিয়ন স্কুল অ্যান্ড কলেজ সংলগ্ন, আমিন আবাসিক এলাকা, বন্দর, নারায়ণগঞ্জ",
  /** The first number is the main one: call buttons and WhatsApp use it. */
  phones: [
    { label: "+880 1309-299606", e164: "+8801309299606" },
    { label: "+880 1718-917224", e164: "+8801718917224" },
  ],
  phoneHref: "tel:+8801309299606",
  whatsapp: "https://wa.me/8801309299606",
  email: "orbitalacademybandar@gmail.com",
  map: "https://www.google.com/maps?cid=12365262253173840138",
  mapEmbed: "https://www.google.com/maps?cid=12365262253173840138&hl=bn&output=embed",
  description:
    "বন্দর, নারায়ণগঞ্জের অরবিটাল একাডেমি। গুণগত শিক্ষা, অভিজ্ঞ শিক্ষক, মাল্টিমিডিয়াভিত্তিক ক্লাস এবং পড়াশোনায় প্রযুক্তি ব্যবহারের সঠিক দিকনির্দেশনা।",
} as const;

export const founder = {
  name: "মুহাম্মদ মাসুদ ভূইঁয়া",
  role: "প্রতিষ্ঠাতা পরিচালক",
  organisation: "Orbital Academy & BITS",
  location: "বন্দর, নারায়ণগঞ্জ",
  videoId: "blHEoIThWnA",
  videoTitle: "ভিডিও: মানসম্মত শিক্ষা ও আধুনিক দক্ষতা, আমাদের বন্দরেই",
} as const;

export const facebookPage = "https://www.facebook.com/OrbitalAcademy";
export const facebookGroup = "https://www.facebook.com/groups/1632151681859004/";

export const socials = [
  { icon: "facebook", label: "ফেসবুক পেজ", href: facebookPage },
  {
    icon: "facebook",
    label: "ফেসবুক আইডি",
    href: "https://www.facebook.com/OrbitalAcademyBandar",
  },
  { icon: "facebook", label: "ফেসবুক গ্রুপ", href: facebookGroup },
  { icon: "youtube", label: "ইউটিউব", href: "https://www.youtube.com/@OrbitalAcademyy" },
  { icon: "tiktok", label: "টিকটক", href: "https://www.tiktok.com/@orbitalacademybandar" },
  { icon: "instagram", label: "ইনস্টাগ্রাম", href: "https://www.instagram.com/orbitalbandar" },
] as const;

/** Builds a WhatsApp link with the message already filled in. */
export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const whatsappGreeting = whatsappLink(
  "আসসালামু আলাইকুম। অরবিটাল একাডেমি সম্পর্কে জানতে চাই।",
);

/** Set NEXT_PUBLIC_SITE_URL to the real domain when deploying. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
