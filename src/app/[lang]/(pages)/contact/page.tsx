import type { Metadata } from "next";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import MapEmbed from "@/components/ui/MapEmbed";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/pages/ContactForm";
import { Facebook, Instagram, MapPin, Phone, WhatsApp } from "@/components/Icons";

const copy = dict({
  en: {
    meta: {
      title: "Contact | The Yoga Rescue",
      description: "Questions? Contact The Yoga Rescue in Jimbaran, Bali by WhatsApp or message.",
    },
    title: "Questions? We love to hear them.",
    lead: "The fastest way to reach us is WhatsApp.",
    alt: "Frangipani flower",
    formTitle: "Message us on WhatsApp",
    formText: "Fill this in and WhatsApp opens with your message ready to send.",
    visit: "Visit",
    phone: "Phone / WhatsApp",
  },
  id: {
    meta: {
      title: "Kontak | The Yoga Rescue",
      description: "Ada pertanyaan? Hubungi The Yoga Rescue di Jimbaran, Bali lewat WhatsApp atau pesan.",
    },
    title: "Ada pertanyaan? Kami senang mendengarnya.",
    lead: "Cara tercepat menghubungi kami adalah lewat WhatsApp.",
    alt: "Bunga kamboja",
    formTitle: "Kirim pesan via WhatsApp",
    formText: "Isi formulir ini, lalu WhatsApp akan terbuka dengan pesan Anda yang siap dikirim.",
    visit: "Kunjungi kami",
    phone: "Telepon / WhatsApp",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return copy[lang].meta;
}

export default async function ContactPage({ params }: LangParams) {
  const lang = await initLang(params);
  const c = copy[lang];
  return (
    <>
      <PageHero
        size="md"
        title={c.title}
        lead={c.lead}
        img="/img/frangipani.jpg"
        alt={c.alt}
      />
      <Section className="pb-14 lg:pb-20">
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="self-start rounded-[22px] border border-line p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] text-navy">{c.formTitle}</h2>
            <p className="mb-6 mt-2 text-muted">{c.formText}</p>
            <ContactForm />
          </Reveal>

          <div className="grid gap-3 lg:col-span-5">
            <Reveal delay={0.06} className="rounded-[22px] bg-navy p-7 text-white sm:p-9">
              <ul className="grid gap-6">
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal">
                    <MapPin />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">{c.visit}</span>
                    Jln. Puri Gading, Gg. Persada, Jimbaran, Kuta Selatan, Badung, Bali 80361
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal">
                    <Phone />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">{c.phone}</span>
                    <a href="tel:+6281237137979" className="font-medium hover:text-teal">
                      +62 812 3713 7979
                    </a>
                  </span>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={links.whatsapp} className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep px-5 font-medium transition-colors hover:bg-white hover:text-navy">
                  <WhatsApp width={18} height={18} /> WhatsApp
                </a>
                <a href={links.instagram} aria-label="Instagram" className="flex size-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-navy">
                  <Instagram />
                </a>
                <a href={links.facebook} aria-label="Facebook" className="flex size-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-navy">
                  <Facebook />
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <MapEmbed className="h-full min-h-[300px]" />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
