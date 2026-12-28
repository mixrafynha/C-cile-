import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { cityPages, citySeo, faqGroups } from "../data.js";

export const pages = {
  "/": {
    title: "Entreprise de nettoyage à Lunel | Cécile Nettoyage",
    description: "Nettoyage de maisons, bureaux et locations saisonnières à Lunel, Vendargues, Mauguio et alentours. Demandez votre devis de nettoyage.",
  },
  "/services": {
    title: "Nos services de nettoyage | Maisons, bureaux et locations",
    description: "Ménage à domicile, bureaux, commerces, locations saisonnières et remise en état autour de Lunel. Demandez votre devis.",
  },
  "/formules": {
    title: "Formules de nettoyage selon votre besoin | Cécile Nettoyage",
    description: "Découvrez les formules de nettoyage pour maison, bureau ou location autour de Lunel. Une prestation adaptée à votre espace.",
  },
  "/catalogue": {
    title: "Catalogue des prestations de nettoyage | Cécile Nettoyage",
    description: "Catalogue des prestations pour maisons, bureaux, commerces, locations saisonnières, vitres et remise en état autour de Lunel.",
  },
  "/secteurs": {
    title: "Zones d’intervention autour de Lunel | Cécile Nettoyage",
    description: "Cécile Nettoyage intervient à Lunel, Vendargues, Mauguio, Baillargues, Castelnau-le-Lez, Lattes, Montpellier et alentours.",
  },
  "/faq": {
    title: "FAQ devis et prestations de nettoyage | Cécile Nettoyage",
    description: "Questions fréquentes sur le ménage, les bureaux, les locations, les devis et les zones d’intervention autour de Lunel.",
  },
  "/contact": {
    title: "Devis nettoyage à Lunel | Cécile Nettoyage",
    description: "Demandez un devis pour le nettoyage de votre maison, bureau, Airbnb ou une remise en état à Lunel, Vendargues ou Mauguio.",
  },
  "/nettoyage-bureaux": { title: "Nettoyage de bureaux | Cécile Nettoyage", description: "Nettoyage et entretien de bureaux, espaces communs et locaux professionnels autour de Lunel et Montpellier. Demandez un devis." },
  "/menage-domicile": { title: "Ménage à domicile | Cécile Nettoyage", description: "Ménage à domicile régulier ou ponctuel pour maisons et appartements autour de Lunel et Montpellier. Demandez un devis adapté." },
  "/nettoyage-airbnb": { title: "Nettoyage Airbnb et locations saisonnières | Cécile Nettoyage", description: "Nettoyage de locations saisonnières entre deux séjours autour de Lunel, Montpellier et La Grande-Motte. Demandez un devis." },
  "/tarifs-nettoyage": { title: "Tarifs de nettoyage et devis | Cécile Nettoyage", description: "Comprendre le tarif d’un ménage, de bureaux ou d’une location saisonnière et demander un devis adapté autour de Lunel et Montpellier." },
  "/nettoyage-commerces": { title: "Nettoyage de commerces et boutiques | Cécile Nettoyage", description: "Nettoyage de boutiques, magasins et locaux commerciaux autour de Lunel et Montpellier. Entretien régulier ou ponctuel sur devis." },
  "/mentions-legales": { title: "Mentions légales | Cécile Nettoyage", description: "Mentions légales du site Cécile Nettoyage.", noindex: true },
  "/politique-confidentialite": { title: "Politique de confidentialité | Cécile Nettoyage", description: "Politique de confidentialité du site Cécile Nettoyage.", noindex: true },
  "/cookies": { title: "Politique cookies | Cécile Nettoyage", description: "Informations sur les cookies et le stockage local utilisés par Cécile Nettoyage.", noindex: true },
};

export function getSeoData(pathname) {
  const normalizedPathname = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const citySlug = normalizedPathname.startsWith("/nettoyage/") ? normalizedPathname.split("/").filter(Boolean)[1] : null;
  const city = cityPages.find((item) => item.slug === citySlug);
  const page = city ? citySeo[city.slug] : pages[normalizedPathname];
  return { city, data: page || { title: "Page introuvable | Cécile Nettoyage", description: "La page demandée est introuvable.", noindex: true } };
}

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export default function SEO() {
  const { pathname } = useLocation();
  const normalizedPathname = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const { city, data: page } = getSeoData(normalizedPathname);

  useEffect(() => {
    const data = page || {
      title: "Page introuvable | Cécile Nettoyage",
      description: "La page demandée est introuvable.",
      noindex: true,
    };
    const canonical = `${window.location.origin}${normalizedPathname}`;
    const ogImage = `${window.location.origin}/og-image.png`;
    const robots = data.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

    document.title = data.title;
    upsertMeta('meta[name="description"]', { name: "description", content: data.description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: robots });
    upsertMeta('meta[name="googlebot"]', { name: "googlebot", content: robots });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: data.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: data.description });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "fr_FR" });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: "Cécile Nettoyage" });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: ogImage });
    upsertMeta('meta[property="og:image:width"]', { property: "og:image:width", content: "1200" });
    upsertMeta('meta[property="og:image:height"]', { property: "og:image:height", content: "630" });
    upsertMeta('meta[property="og:image:alt"]', { property: "og:image:alt", content: "Cécile Nettoyage - Maison, bureaux et locations à Lunel 34400" });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: data.title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: data.description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: ogImage });
    upsertMeta('meta[name="twitter:image:alt"]', { name: "twitter:image:alt", content: "Cécile Nettoyage - Maison, bureaux et locations à Lunel 34400" });
    upsertLink("canonical", canonical);

    const faqItems = faqGroups.flatMap((group) => group.items);

    const schemaData = [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Cécile Nettoyage",
        url: `${window.location.origin}/`,
        inLanguage: "fr-FR",
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${window.location.origin}/#business`,
        name: "Cécile Nettoyage",
        url: `${window.location.origin}/`,
        description: "Services de nettoyage pour particuliers, professionnels et locations saisonnières à Lunel, Vendargues, Mauguio et alentours.",
        address: { "@type": "PostalAddress", addressLocality: "Lunel", postalCode: "34400", addressCountry: "FR" },
        areaServed: ["Lunel", "Vendargues", "Mauguio", "Baillargues", "Castelnau-le-Lez", "Lattes", "La Grande-Motte", "Montpellier"].map((name) => ({ "@type": "City", name })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services de nettoyage",
          itemListElement: ["Ménage à domicile", "Nettoyage de bureaux", "Nettoyage de locations saisonnières", "Remise en état"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
      },
    ];
    if (normalizedPathname === "/faq") {
      schemaData.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      });
    }
    if (city) {
      schemaData.push({
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Entreprise de nettoyage à ${city.name}`,
        serviceType: ["Ménage à domicile", "Nettoyage de bureaux", "Nettoyage de commerces", "Nettoyage de locations saisonnières", "Nettoyage de vitres", "Remise en état"],
        provider: { "@id": `${window.location.origin}/#business` },
        areaServed: { "@type": "City", name: city.name },
        url: canonical,
      });
      schemaData.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${window.location.origin}/` },
          { "@type": "ListItem", position: 2, name: "Zones d’intervention", item: `${window.location.origin}/secteurs` },
          { "@type": "ListItem", position: 3, name: `Nettoyage à ${city.name}`, item: canonical },
        ],
      });
    }

    let schema = document.head.querySelector("script[data-seo-schema]");
    if (!schema) {
      schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.dataset.seoSchema = "true";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(schemaData);
  }, [page, normalizedPathname, city]);

  return null;
}
