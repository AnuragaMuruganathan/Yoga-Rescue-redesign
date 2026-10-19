import Link from "../ui/LocalLink";
import { getContent } from "@/content";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { links } from "@/lib/site";
import Prose from "../ui/Prose";
import { Section } from "../ui/Section";

const docs = [
  { key: "terms-of-use", href: links.terms },
  { key: "privacy-policy", href: links.privacy },
  { key: "refund-policy", href: links.refund },
] as const;

type DocKey = (typeof docs)[number]["key"];

const copy = dict<{ labels: Record<DocKey, string>; nav: string }>({
  en: {
    labels: { "terms-of-use": "Terms of Use", "privacy-policy": "Privacy Policy", "refund-policy": "Refund Policy" },
    nav: "Legal",
  },
  id: {
    labels: { "terms-of-use": "Syarat Penggunaan", "privacy-policy": "Kebijakan Privasi", "refund-policy": "Kebijakan Pengembalian Dana" },
    nav: "Legal",
  },
});

export default function LegalPage({ doc }: { doc: DocKey }) {
  const lang = getLang();
  const c = copy[lang];
  const { legal } = getContent(lang);
  const current = { label: c.labels[doc] };
  return (
    <>
      <div className="bg-navy pb-12 pt-[150px] text-white lg:pb-16 lg:pt-[180px]">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <h1 className="text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.035em]">{current.label}</h1>
        </div>
      </div>
      <Section className="pb-14 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label={c.nav} className="lg:col-span-3">
            <ul className="flex gap-2 overflow-x-auto lg:sticky lg:top-32 lg:grid">
              {docs.map((d) => (
                <li key={d.key} className="shrink-0">
                  <Link
                    href={d.href}
                    aria-current={d.key === doc ? "page" : undefined}
                    className={`flex h-12 items-center rounded-full px-5 font-medium transition-colors lg:rounded-2xl ${
                      d.key === doc ? "bg-navy text-white" : "bg-teal-tint text-navy hover:bg-[#d6f3f8]"
                    }`}
                  >
                    {c.labels[d.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="max-w-3xl lg:col-span-9">
            <Prose blocks={legal[doc]} />
          </article>
        </div>
      </Section>
    </>
  );
}
