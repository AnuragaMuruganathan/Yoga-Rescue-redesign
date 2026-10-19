import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFoundBody from "@/components/NotFoundBody";

export default function NotFound() {
  return (
    <>
      <Header />
      <main data-header-solid id="main" tabIndex={-1} className="bg-teal-tint pb-20 pt-[180px] text-navy outline-none">
        <NotFoundBody />
      </main>
      <Footer />
    </>
  );
}
