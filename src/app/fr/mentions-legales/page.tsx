import type { Metadata } from "next";
import "../fr.css";

const siteUrl = "https://travel.bizaito.com";
const title = "Mentions légales et liens affiliés";
const description =
  "Éditeur, hébergement, estimations de budget, données personnelles et liens affiliés du calculateur de budget voyage en français de BIZAITO Trip.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: `${title} | BIZAITO Trip` },
  description,
  applicationName: "BIZAITO Trip",
  authors: [{ name: "BIZAITO", url: "https://bizaito.com" }],
  creator: "BIZAITO",
  publisher: "BIZAITO",
  alternates: { canonical: "/fr/mentions-legales/" },
  openGraph: { title, description, url: `${siteUrl}/fr/mentions-legales/`, locale: "fr_FR", type: "website", siteName: "BIZAITO Trip", images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "BIZAITO Trip" }] },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <div className="frp">
      <header className="frp-head">
        <div className="frp-wrap">
          <a className="frp-brand" href="/fr/">BIZAITO <span>Trip</span> · fr</a>
          <nav aria-label="Sections">
            <a href="/fr/">Calculateur</a>
            <a href="https://bestpickjournal.com/fr/">Comparatifs</a>
            <a href="https://neostools.com/fr">Calculateurs</a>
          </nav>
        </div>
      </header>

      <main className="frp-main">
        <div className="frp-wrap">
          <p className="frp-eyebrow">Informations légales</p>
          <h1 className="frp-h1">Mentions légales et liens affiliés</h1>
          <p className="frp-lead">Dernière mise à jour : 12 décembre 2026.</p>

          <section className="frp-section">
            <h2>Éditeur</h2>
            <ul>
              <li><strong>Raison sociale :</strong> BIZAITO</li>
              <li><strong>Représentant :</strong> Kwangho You (유광호)</li>
              <li><strong>Numéro d’entreprise :</strong> 496-11-03655 (Corée du Sud)</li>
              <li><strong>Déclaration de vente à distance :</strong> 2026-Seoul-Gangseo-3410</li>
              <li><strong>Adresse :</strong> 25, Geumnanghwa-ro 23-gil, Gangseo-gu, Séoul, Corée du Sud</li>
              <li><strong>Contact :</strong> <a href="mailto:support@travel.bizaito.com">support@travel.bizaito.com</a></li>
            </ul>
          </section>

          <section className="frp-section">
            <h2>Hébergement</h2>
            <p>Le site est diffusé par Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, États-Unis).</p>
          </section>

          <section className="frp-section">
            <h2>Estimations de budget</h2>
            <p>
              Le calculateur produit une estimation arithmétique à partir des montants que vous saisissez. Les valeurs proposées par défaut sont des ordres
              de grandeur pour un voyageur partant de France, et non des tarifs garantis. Les prix des vols, hébergements, transferts et cartes de données
              sont fixés par leurs fournisseurs au moment de la réservation.
            </p>
          </section>

          <section className="frp-section">
            <h2>Liens affiliés</h2>
            <p>
              Certains liens de cette page sont des liens affiliés : si vous réservez après avoir cliqué, une commission peut nous être versée, sans surcoût
              pour vous. Ces liens sont signalés dans l’encadré où ils apparaissent.
            </p>
          </section>

          <section className="frp-section">
            <h2>Données personnelles</h2>
            <p>
              Le calculateur fonctionne dans votre navigateur : les montants que vous saisissez ne sont envoyés à aucun serveur. Aucun compte n’est demandé.
              Des statistiques agrégées de visite peuvent être collectées, et les liens affiliés peuvent déposer des cookies de suivi chez le partenaire.
              Pour toute demande, écrivez à <a href="mailto:support@travel.bizaito.com">support@travel.bizaito.com</a>.
            </p>
          </section>

          <section className="frp-section">
            <h2>Retour au calculateur</h2>
            <ul className="frp-links">
              <li>
                <a href="/fr/">
                  <strong>Calculateur de budget voyage</strong>
                  <span>Estimer transport, hébergement, repas et activités en euros.</span>
                </a>
              </li>
            </ul>
          </section>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  { "@type": "WebPage", name: title, url: `${siteUrl}/fr/mentions-legales/`, inLanguage: "fr", description },
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      { "@type": "ListItem", position: 1, name: "BIZAITO Trip", item: `${siteUrl}/fr/` },
                      { "@type": "ListItem", position: 2, name: "Mentions légales", item: `${siteUrl}/fr/mentions-legales/` },
                    ],
                  },
                ],
              }),
            }}
          />

          <footer className="frp-foot">
            <nav aria-label="Liens de pied de page">
              <a href="/fr/">Accueil</a>
              <a href="/fr/mentions-legales/">Mentions légales</a>
              <a href="https://neostools.com/fr">Calculateurs gratuits</a>
            </nav>
          </footer>
        </div>
      </main>
    </div>
  );
}
