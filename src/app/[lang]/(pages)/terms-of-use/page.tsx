import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";

const meta = dict({
  en: {
    title: "Terms of Use | The Yoga Rescue",
    description: "Terms for attending classes, workshops and events at The Yoga Rescue, and for using our website.",
  },
  id: {
    title: "Syarat Penggunaan | The Yoga Rescue",
    description: "Ketentuan untuk mengikuti kelas, workshop, dan acara di The Yoga Rescue, serta untuk menggunakan situs web kami.",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return meta[lang];
}

export default async function Page({ params }: LangParams) {
  await initLang(params);
  return <LegalPage doc="terms-of-use" />;
}
