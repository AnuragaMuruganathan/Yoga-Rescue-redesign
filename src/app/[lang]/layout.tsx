import type { Metadata, Viewport } from "next";
import { Ubuntu } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import LangProvider from "@/components/LangProvider";
import { dict, langs } from "@/lib/i18n";
import { initLang, type LangParams } from "@/lib/lang";
import "../globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

// Only /en (rewritten from the root) and /id exist; anything else 404s
export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

const copy = dict({
  en: {
    title: "The Yoga Rescue | Yoga studio in Jimbaran, Bali",
    description:
      "A peaceful yoga shala between Jimbaran and Ungasan, Uluwatu. Daily Hatha, Vinyasa, Ashtanga, Yin and Aerial Yoga for every level.",
    skip: "Skip to content",
  },
  id: {
    title: "The Yoga Rescue | Studio yoga di Jimbaran, Bali",
    description:
      "Shala yoga yang tenang di antara Jimbaran dan Ungasan, Uluwatu. Kelas Hatha, Vinyasa, Ashtanga, Yin dan Aerial Yoga setiap hari untuk semua tingkatan.",
    skip: "Langsung ke konten",
  },
});

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await initLang(params);
  return {
    title: copy[lang].title,
    description: copy[lang].description,
    icons: { icon: "/img/logo.png" },
  };
}

export const viewport: Viewport = {
  themeColor: "#1cc1db",
};

export default async function RootLayout({ children, params }: { children: React.ReactNode } & LangParams) {
  const lang = await initLang(params);
  return (
    <html lang={lang} className={ubuntu.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JS can show it again */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-navy px-5 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {copy[lang].skip}
        </a>
        <LangProvider lang={lang}>
          <MotionProvider>{children}</MotionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
