import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import Workshop from "@/components/Workshop";
import InfoGrid from "@/components/InfoGrid";
import Breakfast from "@/components/Breakfast";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import { initLang, type LangParams } from "@/lib/lang";

// The workshop promo and header bar depend on today's date
export const revalidate = 3600;

export default async function Home({ params }: LangParams) {
  await initLang(params);
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Explore />
        <Workshop />
        <InfoGrid />
        <Breakfast />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
