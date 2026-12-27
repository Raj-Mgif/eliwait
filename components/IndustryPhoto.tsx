import Image from "next/image";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

// One square photo per industry, public/images/industries/<id>.jpg (at least 1200x1200), cropped to fit each slot.
// next.config.ts lists the files that exist at build time; a missing one shows the placeholder. Decorative: alt="".
export function IndustryPhoto({ id, className = "", sizes }: { id: string; className?: string; sizes: string }) {
  if (!process.env.INDUSTRY_PHOTOS?.split(",").includes(id)) return <PhotoPlaceholder className={className} />;
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      <Image src={`/images/industries/${id}.jpg`} alt="" fill sizes={sizes} className="object-cover" />
    </div>
  );
}
