import Image from "next/image";
import Link from "@/components/ui/LocalLink";
import type { Teacher } from "@/content";

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden className={`flex size-full items-center justify-center bg-teal-tint font-medium tracking-[-0.03em] text-teal-deep ${className}`}>
      {name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)}
    </span>
  );
}

export default function TeacherCard({ t }: { t: Teacher }) {
  return (
    <Link href={`/teacher/${t.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-teal-tint">
        {t.img ? (
          <Image
            src={t.img}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-105"
          />
        ) : (
          <Initials name={t.name} className="text-[clamp(2.5rem,6vw,4rem)]" />
        )}
      </div>
      <p className="mt-3 text-lg font-medium text-navy group-hover:text-teal-deep">{t.name}</p>
      <p className="text-sm text-muted">{t.role}</p>
    </Link>
  );
}
