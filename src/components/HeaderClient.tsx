"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { links, nav } from "@/lib/site";
import { dict, langs, stripLang, switchLang } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import NextLink from "next/link";
import Link from "./ui/LocalLink";
import { ArrowUpRight, Close, Menu, User } from "./Icons";

export type Promo = { title: string; when: string; href: string } | null;

const copy = dict({
  en: {
    home: "The Yoga Rescue home",
    info: "Info & registration",
    account: "My account",
    buyShort: "Class cards",
    buy: "Buy a class card",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main",
    mobile: "Mobile",
    language: "Language",
  },
  id: {
    home: "Beranda The Yoga Rescue",
    info: "Info & pendaftaran",
    account: "Akun saya",
    buyShort: "Kartu kelas",
    buy: "Beli kartu kelas",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    main: "Utama",
    mobile: "Seluler",
    language: "Bahasa",
  },
});

const langNames = { en: "English", id: "Bahasa Indonesia" } as const;

export default function HeaderClient({ promo }: { promo: Promo }) {
  const lang = useLang();
  const c = copy[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Pages without a dark hero (e.g. 404) mark themselves so the header starts solid
  const [forceSolid, setForceSolid] = useState(false);
  const rawPath = usePathname();
  const pathname = stripLang(rawPath);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
    setForceSolid(!!document.querySelector("[data-header-solid]"));
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock page scroll, make the page behind it inert,
  // close on Escape, and move focus into the menu (and back to the toggle on close).
  useEffect(() => {
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    if (!open) {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      return;
    }
    document.documentElement.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    const first = menuRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || forceSolid;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {promo && (
        <Link
          href={promo.href}
          className="group flex min-h-10 items-center justify-center gap-x-2 bg-navy px-4 py-2 text-center text-sm text-white transition-colors hover:bg-[#00245c]"
        >
          <span className="font-medium text-teal">{promo.title}</span>
          <span className="text-white/85">· {promo.when}</span>
          <span className="hidden items-center gap-1 underline-offset-4 group-hover:underline sm:inline-flex">
            {c.info} <ArrowUpRight width={14} height={14} />
          </span>
        </Link>
      )}

      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-calm ${
          solid ? "bg-white/95 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <Link href="/" aria-label={c.home} className="shrink-0">
            <Image
              src="/img/logo.png"
              alt="The Yoga Rescue"
              width={228}
              height={143}
              priority
              className={`h-14 w-auto transition-[filter] duration-500 max-sm:h-[52px] ${solid ? "" : "brightness-0 invert"}`}
            />
          </Link>

          <nav aria-label={c.main} className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`relative py-2 text-[15px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      isActive(n.href) ? "after:scale-x-100" : "after:scale-x-0"
                    } ${solid ? "text-ink hover:text-teal-deep" : "text-white"}`}
                  >
                    {n.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <div
              role="group"
              aria-label={c.language}
              className={`hidden h-9 items-center rounded-full border p-0.5 text-[13px] font-semibold tracking-wide transition-colors sm:inline-flex ${
                solid ? "border-line" : "border-white/30"
              }`}
            >
              {langs.map((l) => (
                <NextLink
                  key={l}
                  href={switchLang(pathname, l)}
                  hrefLang={l}
                  lang={l}
                  aria-label={langNames[l]}
                  aria-current={l === lang ? "true" : undefined}
                  title={langNames[l]}
                  className={`inline-flex h-full items-center rounded-full px-2.5 uppercase transition-colors ${
                    l === lang
                      ? solid
                        ? "bg-ink text-white"
                        : "bg-white text-ink"
                      : solid
                        ? "text-ink hover:bg-teal-tint"
                        : "text-white hover:bg-white/15"
                  }`}
                >
                  {l}
                </NextLink>
              ))}
            </div>
            <a
              href={links.account}
              aria-label={c.account}
              className={`hidden size-11 items-center justify-center rounded-full transition-colors sm:inline-flex ${
                solid ? "text-ink hover:bg-teal-tint" : "text-white hover:bg-white/10"
              }`}
            >
              <User />
            </a>
            <Link
              href={links.tickets}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-teal-deep px-4 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-teal-dark active:scale-[0.97] sm:px-5"
            >
              <span className="sm:hidden">{c.buyShort}</span>
              <span className="max-sm:hidden">{c.buy}</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? c.closeMenu : c.openMenu}
              className={`inline-flex size-11 items-center justify-center rounded-full transition-colors xl:hidden ${
                solid ? "text-ink hover:bg-teal-tint" : "text-white hover:bg-white/10"
              }`}
            >
              {open ? <Close width={22} height={22} /> : <Menu width={22} height={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-menu"
            aria-label={c.mobile}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`${promo ? "h-[calc(100dvh-108px)]" : "h-[calc(100dvh-68px)]"} overflow-y-auto overscroll-contain bg-white px-4 pb-10 pt-4 sm:px-6 xl:hidden`}
          >
            <ul className="divide-y divide-line">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-2xl ${isActive(n.href) ? "text-teal-deep" : "text-ink"}`}
                  >
                    {n.label[lang]}
                    <ArrowUpRight className="text-teal-deep" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.account} className="inline-flex h-12 items-center rounded-full border border-line px-5 text-ink">
                {c.account}
              </a>
              <NextLink
                href={switchLang(pathname, lang === "id" ? "en" : "id")}
                hrefLang={lang === "id" ? "en" : "id"}
                lang={lang === "id" ? "en" : "id"}
                className="inline-flex h-12 items-center rounded-full border border-line px-5 text-ink"
              >
                {langNames[lang === "id" ? "en" : "id"]}
              </NextLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
