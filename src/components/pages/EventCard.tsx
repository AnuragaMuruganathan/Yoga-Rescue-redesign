import Image from "next/image";
import Link from "../ui/LocalLink";
import type { EventItem } from "@/content";
import { ArrowUpRight, Calendar, User } from "../Icons";

export default function EventCard({ e, large = false }: { e: EventItem; large?: boolean }) {
  return (
    <Link
      href={`/events/${e.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-[border-color,box-shadow] duration-500 hover:border-teal/50 hover:shadow-[0_24px_60px_-30px_rgba(0,47,119,.35)] ${
        large ? "lg:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${e.poster ? "bg-[#a9c58a]" : "bg-teal-tint"} ${large ? "aspect-[16/10] lg:aspect-auto lg:w-[58%]" : "aspect-[16/10]"}`}>
        <Image
          src={e.img}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className={`${e.poster ? "object-contain" : "object-cover"} transition-transform duration-[1.2s] ease-calm group-hover:scale-105`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[13px] font-medium text-navy">{e.tag}</span>
      </div>
      <div className={`flex flex-1 flex-col justify-between gap-6 p-6 ${large ? "lg:p-10" : ""}`}>
        <div>
          <h3 className={`font-medium leading-tight tracking-[-0.015em] text-navy ${large ? "text-[clamp(1.75rem,3vw,2.75rem)]" : "text-2xl"}`}>
            {e.title}
          </h3>
          <ul className="mt-4 grid gap-2 text-[15px] text-ink">
            <li className="flex items-center gap-2.5">
              <Calendar width={17} height={17} className="shrink-0 text-teal-deep" />
              {e.when} · {e.time}
            </li>
            <li className="flex items-center gap-2.5">
              <User width={17} height={17} className="shrink-0 text-teal-deep" />
              {e.teacher}
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          <span className="text-lg font-medium text-teal-deep">{e.price}</span>
          <span className="flex size-11 items-center justify-center rounded-full bg-teal-tint text-navy transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-teal-deep group-hover:text-white">
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </Link>
  );
}
