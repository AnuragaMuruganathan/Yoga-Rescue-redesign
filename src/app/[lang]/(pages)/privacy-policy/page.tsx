import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";

const meta = dict({
  en: {
    title: "Privacy Policy | The Yoga Rescue",
    description: "How The Yoga Rescue in Jimbaran, Bali collects, uses and protects your personal information.",
  },
  id: {
    title: "Kebijakan Privasi | The Yoga Rescue",
    description: "Cara The Yoga Rescue di Jimbaran, Bali mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda.",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return meta[lang];
}

export default async function Page({ params }: LangParams) {
  await initLang(params);
  return <LegalPage doc="privacy-policy" />;
}
