import Image from "next/image";
import { links } from "@/lib/site";
import { dict, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import Link from "./ui/LocalLink";
import {
  Facebook,
  Instagram,
  MailFilled,
  MapPin,
  Phone,
  WhatsApp,
  YouTube,
} from "./Icons";

const copy = dict({
  en: {
    quickLinks: [
      { label: "Schedule & Pricing", href: links.schedule },
      { label: "Events", href: links.events },
      { label: "Private Classes", href: links.privateYoga },
      { label: "Teacher Trainings", href: links.ytt },
      { label: "Retreats", href: links.retreats },
    ],
    explore: [
      { label: "About", href: links.about },
      { label: "Blog", href: links.blog },
      { label: "Our Teachers", href: links.teachers },
      { label: "FAQs", href: links.faqs },
      { label: "Find us", href: links.location },
    ],
    legal: [
      { label: "Terms of Use", href: links.terms },
      { label: "Privacy Policy", href: links.privacy },
      { label: "Refund Policy", href: links.refund },
    ],
    stayTitle: "Stay in the loop",
    stayText: "New workshops, full-moon sessions and schedule changes are posted on Instagram and WhatsApp first.",
    follow: "Follow on Instagram",
    message: "Message us",
    tagline: ["Move", "Breathe", "Heal"],
    quickTitle: "Quick Links",
    visit: "Visit Us",
    contact: "Contact Us",
    whatsapp: "WhatsApp us",
    form: "Contact form",
    exploreTitle: "Explore",
    rights: "All rights reserved.",
    legalNav: "Legal",
  },
  id: {
    quickLinks: [
      { label: "Jadwal & Harga", href: links.schedule },
      { label: "Acara", href: links.events },
      { label: "Kelas Privat", href: links.privateYoga },
      { label: "Teacher Training", href: links.ytt },
      { label: "Retret", href: links.retreats },
    ],
    explore: [
      { label: "Tentang Kami", href: links.about },
      { label: "Blog", href: links.blog },
      { label: "Pengajar Kami", href: links.teachers },
      { label: "Tanya Jawab", href: links.faqs },
      { label: "Lokasi", href: links.location },
    ],
    legal: [
      { label: "Syarat Penggunaan", href: links.terms },
      { label: "Kebijakan Privasi", href: links.privacy },
      { label: "Kebijakan Pengembalian Dana", href: links.refund },
    ],
    stayTitle: "Tetap terhubung",
    stayText: "Workshop baru, sesi bulan purnama dan perubahan jadwal diumumkan lebih dulu di Instagram dan WhatsApp.",
    follow: "Ikuti di Instagram",
    message: "Kirim pesan",
    tagline: ["Bergerak", "Bernapas", "Pulih"],
    quickTitle: "Tautan Cepat",
    visit: "Kunjungi Kami",
    contact: "Hubungi Kami",
    whatsapp: "WhatsApp kami",
    form: "Formulir kontak",
    exploreTitle: "Jelajahi",
    rights: "Hak cipta dilindungi.",
    legalNav: "Legal",
  },
});

const socials = [
  { href: links.instagram, label: "Instagram", Icon: Instagram },
  { href: links.facebook, label: "Facebook", Icon: Facebook },
  { href: links.whatsapp, label: "WhatsApp", Icon: WhatsApp },
  { href: links.youtube, label: "YouTube", Icon: YouTube },
].filter((s) => s.href);

/* The old newsletter form wasn't connected to any mailing list, so this offers the
   channels the studio actually posts updates on. Swap in a real signup form once a
   provider (Mailchimp, Brevo…) is set up. */
function StayInTouch({ lang }: { lang: Lang }) {
  const c = copy[lang];
  return (
    <div className="grid grid-cols-1 gap-7 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-16">
      <div>
        <h2 className="text-[clamp(2rem,3.2vw,2.5rem)] font-medium leading-tight tracking-[-0.02em]">
          {c.stayTitle}
        </h2>
        <p className="mt-2 max-w-md leading-relaxed text-white/85">
          {c.stayText}
        </p>
      </div>
      <div className="flex flex-wrap gap-3 lg:justify-self-end">
        <a
          href={links.instagram}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-deep px-6 font-medium transition-colors hover:bg-teal-dark"
        >
          <Instagram width={18} height={18} /> {c.follow}
        </a>
        <a
          href={links.whatsapp}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-medium transition-colors hover:bg-white hover:text-navy"
        >
          <WhatsApp width={18} height={18} /> {c.message}
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  const lang = getLang();
  const c = copy[lang];
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <StayInTouch lang={lang} />

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 py-10 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-8 lg:py-11">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:pr-8">
            <div className="inline-flex flex-col items-start">
              <Image
                src="/img/logo.png"
                alt="The Yoga Rescue"
                width={228}
                height={143}
                className="h-[88px] w-auto brightness-0 invert"
              />
              <p className="mt-2 text-sm tracking-[0.02em] text-white/85">
                {c.tagline[0]} <span className="mx-1">•</span> {c.tagline[1]} <span className="mx-1">•</span> {c.tagline[2]}
              </p>
            </div>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-white/40 transition-colors hover:border-teal hover:bg-teal-deep"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={c.quickTitle} className="max-md:order-1">
            <h3 className="mb-4 text-[17px] font-medium">{c.quickTitle}</h3>
            <ul className="grid gap-2.5 text-[15px] text-white/85">
              {c.quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-teal">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div className="max-md:order-3 max-md:col-span-2">
            <h3 className="mb-4 text-[17px] font-medium">{c.visit}</h3>
            <Link href={links.location} className="flex gap-3 text-[15px] leading-relaxed text-white/85 transition-colors hover:text-white">
              <MapPin width={18} height={18} className="mt-0.5 shrink-0 text-teal" />
              <span className="max-w-[16rem]">Jln. Puri Gading, Gg. Persada, Jimbaran, Kuta Selatan, Badung, Bali 80361</span>
            </Link>
          </div>

          {/* Contact */}
          <div className="max-md:order-4 max-md:col-span-2">
            <h3 className="mb-4 text-[17px] font-medium">{c.contact}</h3>
            <ul className="grid gap-3.5 text-[15px] text-white/85">
              <li>
                <a href="tel:+6281237137979" className="flex items-center gap-3 transition-colors hover:text-white">
                  <Phone width={18} height={18} className="shrink-0 text-teal" />
                  +62 812 3713 7979
                </a>
              </li>
              <li>
                <a href={links.whatsapp} className="flex items-center gap-3 transition-colors hover:text-white">
                  <WhatsApp width={18} height={18} className="shrink-0 text-teal" />
                  {c.whatsapp}
                </a>
              </li>
              <li>
                <Link href={links.contact} className="flex items-center gap-3 transition-colors hover:text-white">
                  <MailFilled width={18} height={18} className="shrink-0 text-teal" />
                  {c.form}
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label={c.exploreTitle} className="max-md:order-2">
            <h3 className="mb-4 text-[17px] font-medium">{c.exploreTitle}</h3>
            <ul className="grid gap-2.5 text-[15px] text-white/85">
              {c.explore.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-teal">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/20 py-5 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p>© {new Date().getFullYear()} The Yoga Rescue. {c.rights}</p>
          <ul aria-label={c.legalNav} className="flex flex-wrap items-center">
            {c.legal.map((l, i) => (
              <li key={l.label} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-2.5 h-3 w-px bg-white/40" />}
                <Link href={l.href} className="transition-colors hover:text-teal">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
