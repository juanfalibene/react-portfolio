import React, { useEffect } from "react";
import Header from "../components/Header";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useLanguage } from "../LanguageContext";

export default function ServicesPage() {
  const { language } = useLanguage();

  // Update page title and meta for SEO
  useEffect(() => {
    const title =
      language === "en"
        ? "Capabilities & Services — Juan Falibene | Front-End & Web Developer"
        : "Servicios y Capacidades — Juan Falibene | Desarrollador Front-End & Web";
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        language === "en"
          ? "Front-End & landings (Astro, React), custom WordPress & WooCommerce, AI-augmented workflows, technical audits, and WPO by Juan Falibene — Barcelona."
          : "Desarrollo Front-End y landings (Astro, React), WordPress y WooCommerce a medida, flujos asistidos por IA, auditorías técnicas y WPO por Juan Falibene — Barcelona."
      );
    }
  }, [language]);

  return (
    <div className='services-page-wrapper'>
      <Header />
      <main className='main-container' id='main-services'>
        <Services />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
