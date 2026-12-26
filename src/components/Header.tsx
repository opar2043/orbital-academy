import { Phone } from "lucide-react";
import { navItems } from "@/content/nav";
import { site } from "@/content/site";
import { Brand } from "./Brand";
import { ButtonLink } from "./ButtonLink";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="header">
      <div className="container header-row">
        <Brand />
        <nav className="desktop-nav" aria-label="প্রধান মেনু">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <ButtonLink href={site.phoneHref} className="header-call">
            <Phone size={18} aria-hidden="true" />
            কল করুন
          </ButtonLink>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
