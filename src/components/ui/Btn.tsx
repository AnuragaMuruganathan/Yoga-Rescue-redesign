import Link from "./LocalLink";
import type { ReactNode } from "react";
import { ArrowUpRight } from "../Icons";

const variants = {
  teal: "bg-teal-deep text-white hover:bg-teal-dark",
  navy: "bg-navy text-white hover:bg-teal-dark",
  white: "bg-white text-navy hover:bg-teal-deep hover:text-white",
  ghostLight: "border border-white/40 text-white backdrop-blur-sm hover:bg-white hover:text-navy",
  ghostDark: "border border-navy/20 text-navy hover:border-navy hover:bg-white",
};

export default function Btn({
  href,
  children,
  variant = "teal",
  arrow = true,
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const cls = `group inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] ${
    arrow ? "pr-5" : ""
  } ${variants[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      {children}
      {arrow && (
        <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </>
  );
  // Other sites open in a new tab; the shop on theyogarescue.com opens in place
  const newTab = external && !href.includes("theyogarescue.com");
  return external ? (
    <a href={href} className={cls} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
      {inner}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
