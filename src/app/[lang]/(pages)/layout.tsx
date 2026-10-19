import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { initLang } from "@/lib/lang";

// Event lists and the workshop bar depend on today's date
export const revalidate = 3600;

export default async function PagesLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  await initLang(params);
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
