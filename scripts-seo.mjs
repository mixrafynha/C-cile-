import { mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";

const raw = process.env.SITE_URL?.trim() || "https://www.cecileclean.com";
const base = raw.replace(/\/$/, "");
if (!/^https:\/\//i.test(base)) throw new Error("SITE_URL doit commencer par https://");
const routes = [
  ["/", "weekly", "1.0"], ["/services", "monthly", "0.9"], ["/formules", "monthly", "0.8"], ["/catalogue", "monthly", "0.8"], ["/secteurs", "monthly", "0.9"], ["/faq", "monthly", "0.8"], ["/contact", "monthly", "0.8"],
  ["/nettoyage-bureaux", "monthly", "0.9"], ["/menage-domicile", "monthly", "0.9"], ["/nettoyage-airbnb", "monthly", "0.9"], ["/nettoyage/lunel", "monthly", "0.9"], ["/nettoyage/vendargues", "monthly", "0.9"], ["/nettoyage/mauguio", "monthly", "0.9"], ["/nettoyage/baillargues", "monthly", "0.9"], ["/nettoyage/castelnau-le-lez", "monthly", "0.9"], ["/nettoyage/lattes", "monthly", "0.9"], ["/nettoyage/la-grande-motte", "monthly", "0.9"], ["/nettoyage/montpellier", "monthly", "0.9"], ["/mentions-legales", "monthly", "0.1"], ["/politique-confidentialite", "monthly", "0.1"], ["/cookies", "monthly", "0.1"]
];
routes.splice(3, 0, ["/tarifs-nettoyage", "monthly", "0.9"], ["/nettoyage-commerces", "monthly", "0.9"]);
const indexableRoutes = routes.filter(([route]) => !["/mentions-legales", "/politique-confidentialite", "/cookies"].includes(route));
const seo = {
  "/": ["Entreprise de nettoyage à Lunel | Cécile Nettoyage", "Nettoyage de maisons, bureaux et locations saisonnières à Lunel, Vendargues, Mauguio et alentours. Demandez votre devis de nettoyage."],
  "/services": ["Nos services de nettoyage | Maisons, bureaux et locations", "Ménage à domicile, bureaux, commerces, locations saisonnières et remise en état autour de Lunel. Demandez votre devis."],
  "/formules": ["Formules de nettoyage selon votre besoin | Cécile Nettoyage", "Découvrez les formules de nettoyage pour maison, bureau ou location autour de Lunel. Une prestation adaptée à votre espace."],
  "/catalogue": ["Catalogue des prestations de nettoyage | Cécile Nettoyage", "Catalogue des prestations pour maisons, bureaux, commerces, locations saisonnières, vitres et remise en état autour de Lunel."],
  "/secteurs": ["Zones d’intervention autour de Lunel | Cécile Nettoyage", "Cécile Nettoyage intervient à Lunel, Vendargues, Mauguio, Baillargues, Castelnau-le-Lez, Lattes, Montpellier et alentours."],
  "/faq": ["FAQ devis et prestations de nettoyage | Cécile Nettoyage", "Questions fréquentes sur le ménage, les bureaux, les locations, les devis et les zones d’intervention autour de Lunel."],
  "/contact": ["Devis nettoyage à Lunel | Cécile Nettoyage", "Demandez un devis pour le nettoyage de votre maison, bureau, Airbnb ou une remise en état à Lunel, Vendargues ou Mauguio."],
  "/nettoyage-bureaux": ["Nettoyage de bureaux | Cécile Nettoyage", "Nettoyage et entretien de bureaux, espaces communs et locaux professionnels autour de Lunel et Montpellier. Demandez un devis."],
  "/menage-domicile": ["Ménage à domicile | Cécile Nettoyage", "Ménage à domicile régulier ou ponctuel pour maisons et appartements autour de Lunel et Montpellier. Demandez un devis adapté."],
  "/nettoyage-airbnb": ["Nettoyage Airbnb et locations saisonnières | Cécile Nettoyage", "Nettoyage de locations saisonnières entre deux séjours autour de Lunel, Montpellier et La Grande-Motte. Demandez un devis."],
  "/mentions-legales": ["Mentions légales | Cécile Nettoyage", "Mentions légales du site Cécile Nettoyage."],
  "/politique-confidentialite": ["Politique de confidentialité | Cécile Nettoyage", "Politique de confidentialité du site Cécile Nettoyage."],
  "/cookies": ["Politique cookies | Cécile Nettoyage", "Informations sur les cookies et le stockage local utilisés par Cécile Nettoyage."],
};
seo["/tarifs-nettoyage"] = ["Tarifs de nettoyage et devis | Cécile Nettoyage", "Comprendre le tarif d’un ménage, de bureaux ou d’une location saisonnière et demander un devis adapté autour de Lunel et Montpellier."];
seo["/nettoyage-commerces"] = ["Nettoyage de commerces et boutiques | Cécile Nettoyage", "Nettoyage de boutiques, magasins et locaux commerciaux autour de Lunel et Montpellier. Entretien régulier ou ponctuel sur devis."];
const cityNames = { lunel: "Lunel", vendargues: "Vendargues", mauguio: "Mauguio", baillargues: "Baillargues", "castelnau-le-lez": "Castelnau-le-Lez", lattes: "Lattes", "la-grande-motte": "La Grande-Motte", montpellier: "Montpellier" };
const localSeo = { vendargues: ["Femme de ménage à Vendargues | Ménage à domicile et bureaux", "Besoin d’une femme de ménage à Vendargues ? Cécile Nettoyage propose ménage à domicile, entretien de bureaux et nettoyage ponctuel sur devis."], mauguio: ["Entreprise de nettoyage à Mauguio | Maison, bureaux et locations", "Entreprise de nettoyage à Mauguio pour maisons, appartements, bureaux et locations saisonnières. Entretien régulier, ponctuel et devis personnalisé."], "la-grande-motte": ["Ménage à La Grande-Motte | Locations saisonnières et résidences", "Ménage à La Grande-Motte pour logements, résidences et locations saisonnières. Remise au propre entre séjours et nettoyage ponctuel sur devis."], lunel: ["Société de nettoyage à Lunel | Ménage et entretien professionnel", "Société de nettoyage à Lunel pour particuliers, bureaux et commerces : ménage à domicile, entretien régulier, vitres et remise en état sur devis."], "castelnau-le-lez": ["Entretien de bureaux à Castelnau-le-Lez | Devis nettoyage", "Entretien de bureaux à Castelnau-le-Lez : sols, espaces de travail, sanitaires et zones d’accueil. Prestations régulières ou ponctuelles sur devis."], lattes: ["Nettoyage de bureaux à Lattes | Entretien professionnel", "Nettoyage de bureaux à Lattes pour entreprises, commerces et espaces professionnels. Entretien régulier ou ponctuel, avec devis adapté à vos locaux."], baillargues: ["Entreprise de nettoyage à Baillargues | Maison et bureaux", "Entreprise de nettoyage à Baillargues pour maisons, bureaux et commerces : entretien régulier, nettoyage ponctuel et remise en état sur devis."], montpellier: ["Nettoyage à Montpellier | Ménage, bureaux et locations", "Nettoyage à Montpellier pour particuliers et professionnels : ménage, bureaux, commerces, locations saisonnières et remise en état sur devis."] };
for (const [route] of routes) if (!seo[route] && route.startsWith("/nettoyage/")) seo[route] = localSeo[route.split("/").pop()];

const ssr = await import(pathToFileURL(resolve(".prerender/entry-server.js")).href);
const shell = await readFile("dist/index.html", "utf8");
const assetTags = shell.match(/<link[^>]+(?:stylesheet|icon)[^>]*>/g)?.join("\n") || "";
const scriptTags = shell.match(/<script[^>]+src=[^>]+><\/script>/g)?.join("\n") || "";
const jsonLd = (route) => {
  const [name] = seo[route] || [];
  const city = route.startsWith("/nettoyage/") ? name.replace(/^Entreprise de nettoyage à | \|.*$/g, "") : null;
  const graph = [{ "@type": "WebPage", name, url: `${base}${route}`, inLanguage: "fr-FR" }, { "@type": "WebSite", name: "Cécile Nettoyage", url: `${base}/`, inLanguage: "fr-FR" }, { "@type": "LocalBusiness", "@id": `${base}/#business`, name: "Cécile Nettoyage", url: `${base}/`, description: "Services de nettoyage pour particuliers, professionnels et locations saisonnières à Lunel, Vendargues, Mauguio et alentours.", address: { "@type": "PostalAddress", addressLocality: "Lunel", postalCode: "34400", addressCountry: "FR" }, areaServed: ["Lunel", "Vendargues", "Mauguio", "Baillargues", "Castelnau-le-Lez", "Lattes", "La Grande-Motte", "Montpellier"].map((n) => ({ "@type": "City", name: n })) }];
  if (city) { graph.push({ "@type": "Service", name: `Entreprise de nettoyage à ${city}`, serviceType: "Nettoyage", provider: { "@id": `${base}/#business` }, areaServed: { "@type": "City", name: city }, url: `${base}${route}` }); graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${base}/` }, { "@type": "ListItem", position: 2, name: "Zones d’intervention", item: `${base}/secteurs` }, { "@type": "ListItem", position: 3, name: `Nettoyage à ${city}`, item: `${base}${route}` }] }); }
  if (["/nettoyage-bureaux", "/menage-domicile", "/nettoyage-airbnb"].includes(route)) { const labels = { "/nettoyage-bureaux": "Nettoyage de bureaux", "/menage-domicile": "Ménage à domicile", "/nettoyage-airbnb": "Nettoyage de locations saisonnières" }; graph.push({ "@type": "Service", name: labels[route], serviceType: labels[route], provider: { "@id": `${base}/#business` }, areaServed: ["Lunel", "Montpellier", "Vendargues", "Mauguio", "Baillargues", "Castelnau-le-Lez", "Lattes", "La Grande-Motte"].map((name) => ({ "@type": "City", name })), url: `${base}${route}` }); graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${base}/` }, { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services` }, { "@type": "ListItem", position: 3, name: labels[route], item: `${base}${route}` }] }); }
  if (route === "/faq") graph.push({ "@type": "FAQPage", mainEntity: [{ name: "Quels types de nettoyage propose Cécile Nettoyage ?", answer: "Ménage à domicile, bureaux et commerces, locations saisonnières, grands nettoyages et vitres accessibles selon les possibilités." }, { name: "Comment obtenir un devis de nettoyage ?", answer: "Indiquez la ville, le type de lieu, la surface approximative, la prestation et vos disponibilités via la page Contact." }].map(({ name, answer }) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  if (["/tarifs-nettoyage", "/nettoyage-commerces"].includes(route)) { const labels = { "/tarifs-nettoyage": "Tarifs de nettoyage", "/nettoyage-commerces": "Nettoyage de commerces" }; graph.push({ "@type": "Service", name: labels[route], serviceType: labels[route], provider: { "@id": `${base}/#business` }, areaServed: ["Lunel", "Montpellier", "Vendargues", "Mauguio", "Baillargues", "Castelnau-le-Lez", "Lattes", "La-Grande-Motte"].map((name) => ({ "@type": "City", name })), url: `${base}${route}` }); graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${base}/` }, { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services` }, { "@type": "ListItem", position: 3, name: labels[route], item: `${base}${route}` }] }); }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
};
const documentFor = (route, body) => {
  const [title, description] = seo[route] || ["Page introuvable | Cécile Nettoyage", "La page demandée est introuvable."];
  const canonical = `${base}${route === "/" ? "/" : route}`;
  const noindex = ["/mentions-legales", "/politique-confidentialite", "/cookies"].includes(route);
  const robots = noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const head = `<meta name="description" content="${description}"><meta name="robots" content="${robots}"><meta name="googlebot" content="${robots}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="Cécile Nettoyage"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${base}/og-image.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${base}/og-image.png"><script type="application/ld+json" data-seo-schema="true">${jsonLd(route)}</script>`;
  return `<!doctype html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title>${head}${assetTags}</head><body><div id="root">${body}</div>${scriptTags}</body></html>`;
};
for (const [route] of routes) {
  const body = ssr.render(route);
  const out = route === "/" ? "dist/index.html" : `dist${route}/index.html`;
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, documentFor(route, body));
}
await rm(".prerender", { recursive: true, force: true });
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexableRoutes.map(([route, changefreq, priority]) => `  <url><loc>${base}${route}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`).join("\n")}\n</urlset>\n`;
await mkdir("dist", { recursive: true });
await writeFile("dist/sitemap.xml", xml);
let robots = await readFile("dist/robots.txt", "utf8").catch(() => "User-agent: *\nAllow: /\n");
robots = robots.replace(/\n?# Le sitemap[^\n]*\n?/g, "\n").replace(/\nSitemap:.*$/gm, "").trimEnd();
await writeFile("dist/robots.txt", `${robots}\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`[SEO] sitemap.xml gerado para ${base}`);
