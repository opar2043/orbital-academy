import { Phone } from "lucide-react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { heroPhoto } from "@/content/photos";
import { site, whatsappGreeting } from "@/content/site";
import { BrandIcon } from "./BrandIcon";
import { ButtonLink } from "./ButtonLink";
import { OrbitDot } from "./OrbitDot";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <h1 id="hero-title">আমাদের বন্দরেই গুণগত শিক্ষা</h1>
          <p className="tagline" lang="en">
            {site.tagline}
          </p>
          <p className="hero-intro">
            অভিজ্ঞ শিক্ষক, মাল্টিমিডিয়াভিত্তিক ক্লাস আর পড়াশোনায় স্মার্টফোন ও প্রযুক্তি
            ব্যবহারের সঠিক দিকনির্দেশনা নিয়ে শিক্ষার্থীদের পাশে অরবিটাল একাডেমি।
          </p>
          <div className="button-row">
            <ButtonLink href={whatsappGreeting}>
              <BrandIcon name="whatsapp" />
              হোয়াটসঅ্যাপ
            </ButtonLink>
            <ButtonLink href={site.phoneHref} variant="outline">
              <Phone size={18} aria-hidden="true" />
              কল করুন
            </ButtonLink>
          </div>
        </div>
        <div className="orbit">
          <div className="orbit-disc">
            {heroPhoto ? (
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                className="orbit-photo"
                sizes="(min-width: 900px) 400px, 75vw"
                preload
              />
            ) : (
              <Image
                src={logo}
                alt="অরবিটাল একাডেমির লোগো"
                className="orbit-logo"
                sizes="280px"
                preload
              />
            )}
          </div>
          <OrbitDot />
        </div>
      </div>
    </section>
  );
}
