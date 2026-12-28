import Hero from "../components/Hero.jsx";
import PackageCard from "../components/PackageCard.jsx";
import { images, packages } from "../data.js";

export default function Formules() {
  return (
    <main>
      <Hero
        page
        eyebrow="Formules"
        title="Formules de nettoyage selon votre besoin."
        text="Des niveaux clairs pour nettoyer maison, bureau ou location autour de Lunel."
        image={images.heroDesktop}
      />
      <section className="section package-grid page-package-grid">
        {packages.map((pack) => (
          <PackageCard key={pack.label} pack={pack} />
        ))}
      </section>
      <section className="section"><div className="section-heading"><p className="eyebrow">Quelle formule choisir ?</p><h2>Un niveau de prestation adapté à votre espace.</h2><p>Décrivez le lieu, la fréquence et les zones prioritaires pour recevoir une proposition cohérente avec votre besoin.</p></div></section>
    </main>
  );
}
