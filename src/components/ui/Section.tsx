import type { ReactNode } from "react";
import Reveal from "../Reveal";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

/** Standard page section: tight vertical rhythm shared by every inner page. */
export function Section({
  children,
  className = "",
  id,
  tight = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tight?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${tight ? "py-3" : "pb-3 pt-14 lg:pt-20"} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Big heading with an optional short line beside it — no eyebrow labels. */
export function Heading({
  children,
  aside,
  className = "",
  light = false,
}: {
  children: ReactNode;
  aside?: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <Reveal className={`mb-8 grid gap-4 lg:mb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16 ${className}`}>
      <h2
        className={`text-balance text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {children}
      </h2>
      {aside && (
        <div className={`max-w-md text-lg leading-relaxed lg:justify-self-end ${light ? "text-white/75" : "text-muted"}`}>
          {aside}
        </div>
      )}
    </Reveal>
  );
}

export const accent = (s: string) => <span className="text-teal-deep">{s}</span>;
