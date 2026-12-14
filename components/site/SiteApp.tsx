"use client";

import type { FormDef } from "@/lib/types";
import { SiteProvider, useSite } from "./context";
import type { Cards, ContentDict } from "./context";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Calculator } from "./Calculator";
import { Services, Process, WhyUs, ColorStudio, Gallery, Testimonials, Faq } from "./Sections";
import { CtaBanner, Footer, FloatingActions, Toast } from "./Footer";
import { BookingModal } from "./BookingModal";

function Page() {
  const { lang } = useSite();
  return (
    <div className={`site-root${lang === "bn" ? " lang-bn" : ""}`}>
      <Header />
      <main>
        <Hero />
        <Calculator />
        <Services />
        <Process />
        <WhyUs />
        <ColorStudio />
        <Gallery />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
      <BookingModal />
      <FloatingActions />
      <Toast />
    </div>
  );
}

export default function SiteApp(props: { content: ContentDict; cards: Cards; form: FormDef | null }) {
  return (
    <SiteProvider {...props}>
      <Page />
    </SiteProvider>
  );
}
