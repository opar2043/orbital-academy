import { About } from "@/components/About";
import { Admission } from "@/components/Admission";
import { Contact } from "@/components/Contact";
import { Courses } from "@/components/Courses";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Founder } from "@/components/Founder";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { founder, site, siteUrl, socials } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: site.nameEn,
  slogan: site.tagline,
  description: site.description,
  url: siteUrl,
  logo: new URL("/icon.png", siteUrl).href,
  telephone: site.phones.map((phone) => phone.e164),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "বিএম ইউনিয়ন স্কুল অ্যান্ড কলেজ সংলগ্ন, আমিন আবাসিক এলাকা",
    addressLocality: "বন্দর",
    addressRegion: "নারায়ণগঞ্জ",
    addressCountry: "BD",
  },
  founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
  hasMap: site.map,
  sameAs: socials.map((social) => social.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip-link">
        মূল অংশে যান
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Founder />
        <About />
        <Courses />
        <Admission />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
