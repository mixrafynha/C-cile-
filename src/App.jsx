import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Formules from "./pages/Formules.jsx";
import Catalogue from "./pages/Catalogue.jsx";
import Secteurs from "./pages/Secteurs.jsx";
import Contact from "./pages/Contact.jsx";
import SEO from "./components/SEO.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import Legal from "./pages/Legal.jsx";
import NotFound from "./pages/NotFound.jsx";
import FAQ from "./pages/FAQ.jsx";
import Ville from "./pages/Ville.jsx";
import Commercial from "./pages/Commercial.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function RevealOnScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <RevealOnScroll />
      <SEO />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/formules" element={<Formules />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/secteurs" element={<Secteurs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/nettoyage-bureaux" element={<Commercial path="/nettoyage-bureaux" />} />
        <Route path="/menage-domicile" element={<Commercial path="/menage-domicile" />} />
        <Route path="/nettoyage-airbnb" element={<Commercial path="/nettoyage-airbnb" />} />
        <Route path="/tarifs-nettoyage" element={<Commercial path="/tarifs-nettoyage" />} />
        <Route path="/nettoyage-commerces" element={<Commercial path="/nettoyage-commerces" />} />
        <Route path="/nettoyage/:slug" element={<Ville />} />
        <Route path="/mentions-legales" element={<Legal type="mentions" />} />
        <Route path="/politique-confidentialite" element={<Legal type="privacy" />} />
        <Route path="/cookies" element={<Legal type="cookies" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CookieConsent />
    </>
  );
}
