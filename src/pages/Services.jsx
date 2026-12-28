import Hero from "../components/Hero.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { images, services } from "../data.js";

export default function Services() {
  return (
    <main>
      <Hero
        page
        eyebrow="Services"
        title="Nos services de nettoyage pour maisons, bureaux et locations."
        text="Ménage à domicile, bureaux, commerces, locations saisonnières et remise en état autour de Lunel."
        image={images.officeImage}
      />
      <section className="section service-grid service-grid-large">
        {services.map(([number, title, text, detail, image]) => (
          <ServiceCard key={number} number={number} title={title} text={text} detail={detail} image={image} />
        ))}
      </section>
      <section className="section"><div className="section-heading"><p className="eyebrow">Choisir une prestation</p><h2>Un contenu défini selon votre lieu et vos priorités.</h2><p>Chaque demande est étudiée selon le type d’espace, la surface, la fréquence souhaitée et les tâches prioritaires. Demandez un devis pour préciser votre besoin.</p></div></section>
    </main>
  );
}
