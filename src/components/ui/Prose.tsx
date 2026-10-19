import Image from "next/image";
import type { Block } from "@/content";

/** Renders scraped article blocks (headings, paragraphs, list items, images). */
export default function Prose({ blocks, imgAlt = "" }: { blocks: Block[]; imgAlt?: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: number) => {
    if (!list.length) return;
    out.push(
      <ul key={`ul-${key}`} className="my-5 grid gap-2.5">
        {list.map((li, i) => (
          <li key={i} className="flex gap-3 text-[17px] leading-relaxed text-ink">
            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-teal-deep" />
            {li}
          </li>
        ))}
      </ul>
    );
    list = [];
  };

  blocks.forEach((b, i) => {
    if (b.t === "li") return void list.push(b.v);
    flush(i);
    if (b.t === "h")
      out.push(
        <h2 key={i} className="mb-3 mt-10 text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-navy first:mt-0">
          {b.v}
        </h2>
      );
    else if (b.t === "p")
      out.push(
        <p key={i} className="my-4 text-[17px] leading-[1.75] text-ink/90">
          {b.v}
        </p>
      );
    else if (b.t === "img")
      out.push(
        <div key={i} className="relative my-8 aspect-[3/2] overflow-hidden rounded-[22px] bg-teal-tint">
          <Image src={b.v} alt={imgAlt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
        </div>
      );
  });
  flush(blocks.length);
  return <div>{out}</div>;
}
