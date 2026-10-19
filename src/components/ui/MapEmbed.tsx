import { links } from "@/lib/site";
import { MapPin } from "../Icons";
import { tr } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

/**
 * Google Maps iframe with a visible fallback underneath, so the box never sits
 * empty while the map loads or when a browser blocks third-party frames.
 */
export default function MapEmbed({ className = "" }: { className?: string }) {
  const lang = getLang();
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-teal-tint ${className}`}>
      <a
        href={links.maps}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-navy"
      >
        <MapPin width={32} height={32} className="text-teal-deep" />
        <span className="font-medium">Jln. Puri Gading, Gg. Persada, Jimbaran</span>
        <span className="font-medium text-teal-deep underline underline-offset-4">{tr(lang, "Open in Google Maps", "Buka di Google Maps")}</span>
      </a>
      <iframe
        title={tr(lang, "Map to The Yoga Rescue", "Peta lokasi The Yoga Rescue")}
        src={links.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
