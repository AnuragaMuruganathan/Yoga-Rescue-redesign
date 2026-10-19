import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "../Reveal";
import { Container } from "./Section";
import { tr } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default function CtaBand({
  title,
  text,
  actions,
  img = "/img/site/header_studio5.jpg",
  alt = tr(getLang(), "The Yoga Rescue studio", "Studio The Yoga Rescue"),
}: {
  title: ReactNode;
  text?: ReactNode;
  actions: ReactNode;
  img?: string;
  alt?: string;
}) {
  return (
    <section className="pb-14 pt-14 lg:pb-20 lg:pt-20">
      <Container>
        <Reveal className="grid overflow-hidden rounded-[22px] bg-navy text-white lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:p-14">
            <h2 className="text-balance text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              {title}
            </h2>
            <div>
              {text && <p className="mb-6 max-w-md text-lg text-white/75">{text}</p>}
              <div className="flex flex-wrap gap-3">{actions}</div>
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <Image src={img} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
