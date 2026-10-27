import Image from "next/image";
import type { OrganizationLogoData } from "@/data/content";

export function OrganizationLogo({ logo }: { logo: OrganizationLogoData }) {
  return (
    <div className="organization-logo">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        loading="lazy"
      />
    </div>
  );
}
