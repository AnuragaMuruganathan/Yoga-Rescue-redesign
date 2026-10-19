import type { Metadata } from "next";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import Btn from "@/components/ui/Btn";
import { Section } from "@/components/ui/Section";
import MapEmbed from "@/components/ui/MapEmbed";
import Reveal from "@/components/Reveal";
import { MapPin, Phone, WhatsApp } from "@/components/Icons";

const copy = dict({
  en: {
    meta: {
      title: "Our Location | The Yoga Rescue",
      description: "Find The Yoga Rescue at Jln. Puri Gading, Gg. Persada, Jimbaran, Bali. Minutes from Ungasan and Uluwatu.",
    },
    title: "Find us in Jimbaran",
    lead: "A quiet lane off Jln. Puri Gading in Jimbaran, south Bali, close to Ungasan and Uluwatu.",
    open: "Open in Google Maps",
    directions: "Get directions",
    phone: "Telephone / WhatsApp",
    message: "Message us",
  },
  id: {
    meta: {
      title: "Lokasi Kami | The Yoga Rescue",
      description: "Temukan The Yoga Rescue di Jln. Puri Gading, Gg. Persada, Jimbaran, Bali. Hanya beberapa menit dari Ungasan dan Uluwatu.",
    },
    title: "Temukan kami di Jimbaran",
    lead: "Di gang yang tenang di Jln. Puri Gading, Jimbaran, Bali selatan, dekat Ungasan dan Uluwatu.",
    open: "Buka di Google Maps",
    directions: "Petunjuk arah",
    phone: "Telepon / WhatsApp",
    message: "Kirim pesan",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function LocationPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  return (
    <>
      <PageHero
        size="md"
        title={c.title}
        lead={c.lead}
        actions={
          <Btn href={links.maps} icon={<MapPin width={18} height={18} />}>
            {c.open}
          </Btn>
        }
      />
      <Section className="pb-14 lg:pb-20">
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <MapEmbed className="h-full min-h-[420px] lg:min-h-[520px]" />
          </Reveal>
          <div className="grid content-start gap-3 lg:col-span-4">
            <Reveal delay={0.06} className="flex flex-col justify-between gap-6 rounded-[22px] bg-navy p-7 text-white sm:p-9">
              <MapPin width={28} height={28} className="text-teal" />
              <div>
                <p className="text-2xl font-medium leading-snug">Jln. Puri Gading, Gg. Persada</p>
                <p className="mt-2 text-white/75">Jimbaran, Kuta Selatan, Kabupaten Badung, Bali 80361, Indonesia</p>
              </div>
              <a href={links.maps} className="inline-flex h-12 items-center justify-center rounded-full bg-teal-deep font-medium transition-colors hover:bg-white hover:text-navy">
                {c.directions}
              </a>
            </Reveal>
            <Reveal delay={0.12} className="flex flex-col justify-between gap-5 rounded-[22px] bg-teal-tint p-7 sm:p-9">
              <Phone width={26} height={26} className="text-teal-deep" />
              <div>
                <p className="text-sm text-muted">{c.phone}</p>
                <a href="tel:+6281237137979" className="text-xl font-medium text-navy hover:text-teal-deep">
                  +62 812 3713 7979
                </a>
              </div>
              <a href={links.whatsapp} className="inline-flex items-center gap-2 font-medium text-teal-deep hover:underline">
                <WhatsApp width={18} height={18} /> {c.message}
              </a>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
