import type { Metadata } from "next";
import LegalPage from "@/components/pages/LegalPage";
import { dict } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";

const meta = dict({
  en: {
    title: "Refund Policy | The Yoga Rescue",
    description: "Refunds, cancellations and changes for classes, member cards and events at The Yoga Rescue.",
  },
  id: {
    title: "Kebijakan Pengembalian Dana | The Yoga Rescue",
    description: "Pengembalian dana, pembatalan, dan perubahan untuk kelas, member card, dan acara di The Yoga Rescue.",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return meta[lang];
}

export default async function Page({ params }: LangParams) {
  await initLang(params);
  return <LegalPage doc="refund-policy" />;
}
