import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { images } from "../data.js";

const pages = {
  "/nettoyage-bureaux": {
    eyebrow: "Nettoyage professionnel",
    title: "Nettoyage de bureaux et locaux professionnels",
    lead: "Cécile Nettoyage accompagne les entreprises qui souhaitent garder des bureaux, espaces communs et sanitaires propres, avec une prestation définie selon leur lieu et leur organisation.",
    image: images.officeOptimized,
    alt: "Bureau propre et entretenu",
    sections: [
      ["Un entretien adapté à vos bureaux", "La prestation peut concerner les surfaces de travail, les espaces d’accueil, les sols, les sanitaires et les zones de passage. Le contenu est défini avant l’intervention selon vos priorités réelles."],
      ["Régulier ou ponctuel", "Vous pouvez demander un entretien récurrent ou une intervention ponctuelle. La fréquence, les horaires possibles et les zones à traiter sont précisés dans votre demande de devis."],
      ["Une demande de devis claire", "Indiquez la ville, le type de locaux, la surface approximative, la fréquence souhaitée et les contraintes de votre activité. Cécile Nettoyage vous répond selon les possibilités d’intervention."]
    ],
    faqs: [["Quels espaces peuvent être entretenus ?", "Les bureaux, espaces d’accueil, sanitaires, sols, surfaces et zones de passage peuvent être étudiés selon la configuration du lieu."], ["Proposez-vous un entretien régulier ?", "Oui, une fréquence régulière peut être étudiée selon vos besoins et les possibilités d’intervention."], ["Comment demander un devis pour des bureaux ?", "Décrivez vos locaux, leur ville, leur surface approximative, la fréquence souhaitée et vos disponibilités via la page Contact."]]
  },
  "/menage-domicile": {
    eyebrow: "Ménage à domicile",
    title: "Ménage à domicile pour maisons et appartements",
    lead: "Cécile Nettoyage propose des interventions de ménage à domicile, régulières ou ponctuelles, pour les particuliers qui souhaitent déléguer l’entretien de leur maison ou appartement.",
    image: images.ecoOptimized,
    alt: "Intérieur propre et lumineux",
    sections: [
      ["Un ménage centré sur vos priorités", "Les sols, poussières, cuisine, salle de bain et surfaces du quotidien peuvent être inclus selon le contenu convenu avant le passage. Chaque logement est différent : la prestation est donc cadrée avec vous."],
      ["Une intervention régulière ou ponctuelle", "Vous pouvez demander un entretien récurrent pour maintenir votre logement propre ou une intervention ponctuelle pour un besoin précis, un grand nettoyage ou une remise au propre."],
      ["Obtenir un devis ménage", "Précisez la ville, le type de logement, sa surface approximative, les tâches prioritaires, la fréquence souhaitée et vos disponibilités. Le devis est étudié selon les possibilités d’intervention."]
    ],
    faqs: [["Faites-vous le ménage dans les maisons et appartements ?", "Oui, une demande peut être étudiée pour une maison ou un appartement selon le secteur et le contenu souhaité."], ["Le ménage peut-il être régulier ?", "Oui, un entretien régulier ou ponctuel peut être envisagé selon vos priorités et les disponibilités."], ["Annoncez-vous un tarif fixe ?", "Non. Le tarif dépend notamment du logement, de sa surface, du contenu demandé, de la fréquence et de l’état du lieu. Un devis adapté est préférable."]]
  },
  "/nettoyage-airbnb": {
    eyebrow: "Locations saisonnières",
    title: "Nettoyage Airbnb et locations saisonnières",
    lead: "Cécile Nettoyage aide les propriétaires, gestionnaires et conciergeries à préparer leurs locations saisonnières entre deux séjours, selon le logement et les possibilités d’intervention.",
    image: images.airbnbOptimized,
    alt: "Cuisine propre dans une location saisonnière",
    sections: [
      ["Préparer le logement entre deux séjours", "La remise au propre peut porter sur la cuisine, la salle de bain, les sols, les surfaces et les détails visibles avant l’arrivée suivante. Le contenu est défini selon le logement."],
      ["Une organisation adaptée au besoin", "La demande peut concerner une intervention ponctuelle ou une organisation récurrente. Les dates, les priorités et les conditions d’accès doivent être précisées avant de confirmer la prestation."],
      ["Un devis pour votre location", "Indiquez la ville, le type de logement, sa surface, les dates ou la fréquence souhaitée et les tâches attendues. Cécile Nettoyage confirme ce qui est possible selon le planning."]
    ],
    faqs: [["Nettoyez-vous les locations saisonnières entre deux séjours ?", "Oui, une remise au propre entre deux séjours peut être étudiée selon le logement, les dates et les possibilités d’intervention."], ["Travaillez-vous avec les conciergeries ?", "Les demandes de propriétaires, gestionnaires ou conciergeries peuvent être étudiées selon le secteur et l’organisation souhaitée."], ["Proposez-vous la gestion des clés ou le check-in ?", "La page concerne le nettoyage et la remise au propre. Les services de clés, check-in ou gestion complète ne sont pas annoncés ici."]]
  }
};

const areas = ["Lunel", "Montpellier", "Vendargues", "Mauguio", "Baillargues", "Castelnau-le-Lez", "Lattes", "La Grande-Motte"];

export function commercialPages() { return pages; }

export default function Commercial({ path }) {
  const page = pages[path] || pages["/nettoyage-bureaux"];
  return <main>
    <Hero page eyebrow={page.eyebrow} title={page.title} text={page.lead} image={page.image} imageAlt={page.alt} />
    <section className="section">
      <div className="section-heading"><p className="eyebrow">Cécile Nettoyage</p><h2>{page.sections[0][0]}</h2><p>{page.sections[0][1]}</p></div>
      <div className="city-service-grid">{page.sections.slice(1).map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="section city-services-wrap"><div className="section-heading"><p className="eyebrow">Zones d’intervention</p><h2>Une prestation autour de Lunel et Montpellier</h2><p>{areas.join(", ")}.</p></div><div className="city-service-grid">{areas.map((area) => <Link className="button button-secondary" key={area} to={`/nettoyage/${area.toLowerCase().replaceAll(" ", "-").replace("la-grande-motte", "la-grande-motte").replace("castelnau-le-lez", "castelnau-le-lez")}`}>Nettoyage à {area}</Link>)}</div></section>
    <section className="section city-faq"><div className="section-heading"><p className="eyebrow">Questions fréquentes</p><h2>Les réponses avant votre devis</h2></div><div className="faq-list">{page.faqs.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
    <section className="section city-cta"><div><p className="eyebrow">Votre besoin</p><h2>Demandez un devis adapté</h2><p>Décrivez le lieu, la ville, la fréquence souhaitée et les priorités de votre prestation.</p></div><Link className="button button-primary" to="/contact">Demander un devis</Link></section>
  </main>;
}
