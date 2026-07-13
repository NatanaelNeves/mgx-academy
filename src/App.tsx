import { ScrollProgress } from "./components/ScrollProgress";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustMarquee } from "./components/TrustMarquee";
import { HowItWorks } from "./components/HowItWorks";
import { Manifesto } from "./components/Manifesto";
import { Platform } from "./components/Platform";
import { Catalog } from "./components/Catalog";
import { Formation } from "./components/Formation";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { Vision } from "./components/Vision";
import { Waitlist } from "./components/Waitlist";
import { Faq } from "./components/Faq";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { StickyCta } from "./components/StickyCta";
import { BackToTop } from "./components/BackToTop";
import { Preloader } from "./components/Preloader";
import { SideNav } from "./components/SideNav";

export default function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <TrustMarquee />
        <HowItWorks />
        <Platform />
        <Manifesto />
        <Catalog />
        <Formation />
        <Team />
        <Testimonials />
        <Vision />
        <Waitlist />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <BackToTop />
      <SideNav />
      <div className="grain-overlay" aria-hidden />
    </>
  );
}
