import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Inner-page hero. With `img` it is a photo hero; without one it is a calm navy band,
 * which suits utility pages and avoids stretching small photos edge to edge.
 * The intro animation is pure CSS (globals.css), so server-rendered text never flashes.
 */
export default function PageHero({
  title,
  lead,
  img,
  alt = "",
  actions,
  children,
  size = "lg",
  position = "center",
}: {
  title: ReactNode;
  lead?: ReactNode;
  img?: string;
  alt?: string;
  actions?: ReactNode;
  children?: ReactNode;
  size?: "lg" | "md";
  position?: string;
}) {
  const height = !img
    ? "pt-44 lg:pt-52"
    : size === "lg"
      ? "min-h-[max(600px,78svh)] pt-36"
      : "min-h-[max(480px,60svh)] pt-36";

  return (
    <section className={`relative isolate flex flex-col justify-end overflow-hidden bg-navy text-white ${height}`}>
      {img && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={img}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover"
            style={{ objectPosition: position }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,24,60,.6)_0%,rgba(0,24,60,.25)_35%,rgba(0,24,60,.85)_100%)]" />
          {/* Extra shade on the left, where the headline sits */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,24,60,.55)_0%,rgba(0,24,60,.15)_50%,transparent_75%)]" />
        </div>
      )}

      <div className="mx-auto w-full max-w-[1400px] px-4 pb-10 sm:px-6 lg:px-10 lg:pb-12">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <h1 className="max-w-4xl overflow-hidden text-balance pb-[0.06em] text-[clamp(2.6rem,6.6vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.035em]">
            <span className="hero-rise block">{title}</span>
          </h1>
          {(lead || actions) && (
            <div className="max-w-md lg:pb-2">
              {lead && (
                <p style={i(0)} className="hero-fade text-lg leading-snug text-white/90">
                  {lead}
                </p>
              )}
              {actions && (
                <div style={i(1)} className="hero-fade mt-6 flex flex-wrap gap-3">
                  {actions}
                </div>
              )}
            </div>
          )}
        </div>
        {children && (
          <div style={i(2)} className="hero-fade mt-8 border-t border-white/25 pt-5">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
