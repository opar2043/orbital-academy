import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "./ButtonLink";
import { SocialLinks } from "./SocialLinks";
import { TextLink } from "./TextLink";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <h2 id="contact-title">যোগাযোগ</h2>
          <address>
            <ul className="contact-list">
              <li>
                <MapPin size={22} aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li>
                <Phone size={22} aria-hidden="true" />
                <span className="phone-list">
                  {site.phones.map((phone) => (
                    <TextLink key={phone.e164} href={`tel:${phone.e164}`}>
                      {phone.label}
                    </TextLink>
                  ))}
                </span>
              </li>
              <li>
                <Mail size={22} aria-hidden="true" />
                <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
              </li>
            </ul>
          </address>
          <ButtonLink href={site.map} variant="outline">
            <MapPin size={18} aria-hidden="true" />
            গুগল ম্যাপে খুলুন
          </ButtonLink>
          <h3 className="social-title">আমাদের সঙ্গে থাকুন</h3>
          <SocialLinks />
        </div>
        <iframe
          className="map"
          src={site.mapEmbed}
          title="গুগল ম্যাপে অরবিটাল একাডেমির অবস্থান"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  );
}
