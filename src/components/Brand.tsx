import Image from "next/image";
import logo from "@/assets/logo.png";
import { site } from "@/content/site";

export function Brand({ size = 48 }: { size?: number }) {
  return (
    <a href="#top" className="brand">
      <Image src={logo} alt="" width={size} height={size} />
      <span>{site.name}</span>
    </a>
  );
}
