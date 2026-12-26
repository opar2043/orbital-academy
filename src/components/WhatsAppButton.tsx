import { whatsappGreeting } from "@/content/site";
import { BrandIcon } from "./BrandIcon";

export function WhatsAppButton() {
  return (
    <aside aria-label="দ্রুত যোগাযোগ">
      <a
        href={whatsappGreeting}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="হোয়াটসঅ্যাপে মেসেজ করুন"
      >
        <BrandIcon name="whatsapp" size={30} />
      </a>
    </aside>
  );
}
