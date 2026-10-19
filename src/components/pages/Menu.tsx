import { getContent } from "@/content";
import { getLang } from "@/lib/lang";
import Reveal from "../Reveal";

/** Whole menu at a glance: category cards flow into balanced columns, so there are no empty gaps. */
export default function Menu() {
  const { menu } = getContent(getLang());
  return (
    <div className="gap-3 [column-fill:balance] md:columns-2 xl:columns-3">
      {menu.map((m, i) => (
        <Reveal key={m.cat} delay={(i % 3) * 0.05} className="mb-3 break-inside-avoid">
          <section
            aria-label={m.cat}
            className="rounded-[22px] border border-line bg-white p-6 sm:p-7"
          >
            <h3 className="text-2xl font-medium tracking-[-0.015em] text-navy">{m.cat}</h3>
            <ul className="mt-4 divide-y divide-line">
              {m.items.map((it) => (
                <li key={it.name} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-medium text-navy">{it.name}</span>
                    <span className="shrink-0 font-medium tabular-nums text-teal-deep">{it.price}</span>
                  </div>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{it.desc}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
