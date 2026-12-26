import { socials } from "@/content/site";
import { BrandIcon } from "./BrandIcon";

export function SocialLinks() {
  return (
    <ul className="social-links">
      {socials.map((social) => (
        <li key={social.href}>
          <a href={social.href} target="_blank" rel="noopener noreferrer">
            <span className={`social-badge social-${social.icon}`}>
              <BrandIcon name={social.icon} size={20} />
            </span>
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
