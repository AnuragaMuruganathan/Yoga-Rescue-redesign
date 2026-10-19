"use client";

import Link from "@/components/ui/LocalLink";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ClassSlot, Day } from "@/content";
import { dict } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

/** A class slot with its teacher's profile slug resolved on the server. */
export type TimetableSlot = ClassSlot & { teacherSlug?: string };

const days: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const filters = [
  { match: [] as string[] },
  { match: ["Hatha", "Morning", "Gentle", "Slow Flow"] },
  { match: ["Vinyasa", "Power", "Inside Flow"] },
  { match: ["Yin"] },
  { match: ["Ashtanga"] },
  { match: ["Aerial", "Wheel"] },
  { match: ["__special"] },
];

// Desktop rows: the same part of the day lines up across all seven columns
const bands = [
  { from: "00:00", to: "08:30" },
  { from: "08:30", to: "12:00" },
  { from: "12:00", to: "16:00" },
  { from: "16:00", to: "18:00" },
  { from: "18:00", to: "24:00" },
];
const inBand = (c: ClassSlot, b: (typeof bands)[number]) => c.start >= b.from && c.start < b.to;

const copy = dict({
  en: {
    filters: ["All classes", "Hatha & Morning", "Vinyasa & Power", "Yin", "Ashtanga", "Aerial & Wheel", "Specials"],
    bands: ["Early morning", "Morning", "Midday", "Afternoon", "Evening"],
    dayShort: { Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri", Sat: "Sat", Sun: "Sun" } as Record<Day, string>,
    filterLabel: "Filter classes",
    dayLabel: "Choose a day",
    todaySr: " (today)",
    today: "Today",
    booking: "Booking required",
    empty: (day: string) => `No matching classes on ${day}.`,
  },
  id: {
    filters: ["Semua kelas", "Hatha & Morning", "Vinyasa & Power", "Yin", "Ashtanga", "Aerial & Wheel", "Kelas khusus"],
    bands: ["Pagi buta", "Pagi", "Siang", "Sore", "Malam"],
    dayShort: { Mon: "Sen", Tue: "Sel", Wed: "Rab", Thu: "Kam", Fri: "Jum", Sat: "Sab", Sun: "Min" },
    filterLabel: "Filter kelas",
    dayLabel: "Pilih hari",
    todaySr: " (hari ini)",
    today: "Hari ini",
    booking: "Perlu reservasi",
    empty: (day: string) => `Tidak ada kelas yang cocok pada hari ${day}.`,
  },
});

const jsDayToDay: Day[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function matches(c: ClassSlot, match: string[]) {
  if (!match.length) return true;
  if (match[0] === "__special") return !!c.special;
  return match.some((m) => c.name.toLowerCase().includes(m.toLowerCase()));
}

function ClassCard({ c, booking }: { c: TimetableSlot; booking: string }) {
  const slug = c.teacherSlug;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border p-3.5 transition-colors ${
        c.special ? "border-teal/40 bg-teal-tint" : "border-line bg-white hover:border-teal/50"
      }`}
    >
      <p className="text-sm font-medium tabular-nums text-teal-deep">
        {c.start} – {c.end}
      </p>
      <p className="mt-1 font-medium leading-snug text-navy">{c.name}</p>
      <p className="mt-1 text-sm text-muted">
        {slug ? (
          <Link href={`/teacher/${slug}`} className="underline-offset-4 hover:text-teal-deep hover:underline">
            {c.teacher}
          </Link>
        ) : (
          c.teacher
        )}
      </p>
      {c.special && (
        <span className="mt-2 inline-flex rounded-full bg-teal-deep px-2.5 py-0.5 text-[13px] font-medium text-white">
          {booking}
        </span>
      )}
    </motion.li>
  );
}

export default function Timetable({ schedule, dayNames }: { schedule: TimetableSlot[]; dayNames: Record<Day, string> }) {
  const t = copy[useLang()];
  const [filter, setFilter] = useState(0);
  const [today, setToday] = useState<Day | null>(null);
  const [active, setActive] = useState<Day>("Mon");

  // Resolve "today" on the client only, so server and client HTML match.
  useEffect(() => {
    const d = jsDayToDay[new Date().getDay()];
    setToday(d);
    setActive(d);
  }, []);

  const byDay = useMemo(() => {
    const m = filters[filter].match;
    return Object.fromEntries(days.map((d) => [d, schedule.filter((c) => c.day === d && matches(c, m))])) as Record<
      Day,
      TimetableSlot[]
    >;
  }, [filter, schedule]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={t.filterLabel}>
        {filters.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setFilter(i)}
            aria-pressed={filter === i}
            className={`h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
              filter === i ? "bg-navy text-white" : "bg-teal-tint text-navy hover:bg-[#d6f3f8]"
            }`}
          >
            {t.filters[i]}
          </button>
        ))}
      </div>

      {/* Mobile / tablet: day tabs */}
      <div className="lg:hidden">
        <div className="mb-4 grid grid-cols-7 gap-1 rounded-2xl bg-teal-tint p-1" role="group" aria-label={t.dayLabel}>
          {days.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={active === d}
              onClick={() => setActive(d)}
              className={`relative h-11 rounded-xl text-sm font-medium transition-colors ${
                active === d ? "bg-white text-navy shadow-sm" : "text-navy/70"
              }`}
            >
              <span aria-hidden>{t.dayShort[d]}</span>
              <span className="sr-only">
                {dayNames[d]}
                {today === d ? t.todaySr : ""}
              </span>
              {today === d && <span aria-hidden className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-teal-deep" />}
            </button>
          ))}
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {byDay[active].map((c) => (
              <ClassCard key={`${c.day}-${c.start}-${c.name}`} c={c} booking={t.booking} />
            ))}
          </AnimatePresence>
        </ul>
        {!byDay[active].length && <p className="rounded-2xl bg-teal-tint p-6 text-muted">{t.empty(dayNames[active])}</p>}
      </div>

      {/* Desktop: full week, rows by time of day */}
      <div className="hidden overflow-hidden rounded-[20px] border border-line lg:block">
        <div className="grid grid-cols-[92px_repeat(7,minmax(0,1fr))] bg-[#f6fbfc]">
          <div />
          {days.map((d) => (
            <p
              key={d}
              className={`flex items-center justify-between gap-1 border-l border-line px-3 py-3 font-medium text-navy ${
                today === d ? "bg-teal-tint" : ""
              }`}
            >
              {dayNames[d]}
              {today === d && <span className="rounded-full bg-teal-deep px-2 py-0.5 text-xs text-white">{t.today}</span>}
            </p>
          ))}
          {bands.map((b, bi) => (
            <div key={b.from} className="contents">
              <p className="border-t border-line px-3 py-3 text-xs font-medium uppercase tracking-[0.06em] text-muted">
                {t.bands[bi]}
              </p>
              {days.map((d) => {
                const list = byDay[d].filter((c) => inBand(c, b));
                return (
                  <ul
                    key={d}
                    className={`grid content-start gap-2 border-l border-t border-line p-2 ${today === d ? "bg-teal-tint/60" : "bg-white"}`}
                  >
                    <AnimatePresence mode="popLayout">
                      {list.map((c) => (
                        <ClassCard key={`${c.day}-${c.start}-${c.name}`} c={c} booking={t.booking} />
                      ))}
                    </AnimatePresence>
                  </ul>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
