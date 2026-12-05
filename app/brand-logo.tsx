import Image from "next/image";

export function BrandLogo() {
  return (
    <Image
      src="/talent-bridge-logo.webp"
      alt="Talent Bridge for Consulting"
      width={632}
      height={228}
      sizes="(max-width: 760px) 147px, 175px"
    />
  );
}
