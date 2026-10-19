"use client";

import Btn from "./ui/Btn";
import { links } from "@/lib/site";
import { dict } from "@/lib/i18n";
import { useLang } from "./LangProvider";

// not-found pages get no params, so the copy reads the language from context
const copy = dict({
  en: { title: "This page took a deep breath and drifted off.", home: "Back home", schedule: "Class schedule" },
  id: { title: "Halaman ini menarik napas panjang dan melayang pergi.", home: "Kembali ke beranda", schedule: "Jadwal kelas" },
});

export default function NotFoundBody() {
  const c = copy[useLang()];
  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <p className="text-[clamp(5rem,16vw,12rem)] font-medium leading-none tracking-[-0.05em] text-teal-deep">404</p>
      <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-tight tracking-[-0.03em]">{c.title}</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        <Btn href="/">{c.home}</Btn>
        <Btn href={links.schedule} variant="ghostDark" arrow={false}>
          {c.schedule}
        </Btn>
      </div>
    </div>
  );
}
