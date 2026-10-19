import Image from "next/image";
import Link from "../ui/LocalLink";
import { isoDate, type Post } from "@/content";
import { formatDate, tr } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { ArrowUpRight } from "../Icons";

export default function PostCard({ p, large = false }: { p: Post; large?: boolean }) {
  const lang = getLang();
  const iso = p.date ? isoDate(p.date) : undefined;
  // Dates are stored in English ("November 29, 2025"); Indonesian visitors see "29 November 2025"
  const date = lang === "id" && iso ? formatDate(lang, iso) : p.date;
  return (
    <Link
      href={`/blog/${p.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-[border-color,box-shadow] duration-500 hover:border-teal/50 hover:shadow-[0_24px_60px_-30px_rgba(0,47,119,.35)] ${
        large ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-teal-tint ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[440px]" : "aspect-[16/10]"}`}>
        {p.img && (
          <Image
            src={p.img}
            alt=""
            fill
            sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-105"
          />
        )}
      </div>
      <div className={`flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7 ${large ? "lg:p-12" : ""}`}>
        <div>
          {/* Row is always reserved so titles line up across cards */}
          <p className="min-h-5 text-sm text-teal-deep">{p.date && <time dateTime={iso}>{date}</time>}</p>
          <h3 className={`mt-2 font-medium leading-tight tracking-[-0.015em] text-navy ${large ? "text-[clamp(1.75rem,3.2vw,3rem)]" : "text-2xl"}`}>
            {p.title}
          </h3>
          <p className={`mt-3 leading-relaxed text-muted ${large ? "line-clamp-4 text-lg" : "line-clamp-3"}`}>{p.excerpt}</p>
        </div>
        <span className="inline-flex items-center gap-2 font-medium text-navy">
          {tr(lang, "Read article", "Baca artikel")}
          <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
