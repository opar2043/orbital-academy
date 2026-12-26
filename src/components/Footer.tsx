import { site } from "@/content/site";
import { Brand } from "./Brand";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand size={64} />
          <p className="tagline" lang="en">
            {site.tagline}
          </p>
          <p className="footer-address">{site.address}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
