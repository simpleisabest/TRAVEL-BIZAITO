import type { Metadata } from "next";
import "./fr.css";
import { FrBudget } from "@/components/fr-budget";

const siteUrl = "https://travel.bizaito.com";
const title = "Calculateur de budget voyage en euros (gratuit)";
const description =
  "Estimer le coût d’un voyage depuis la France : transport, hébergement, repas et activités. Calcul immédiat, montants modifiables, sans inscription.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: `${title} | BIZAITO Trip` },
  description,
  applicationName: "BIZAITO Trip",
  keywords: ["budget voyage", "calculateur budget", "coût voyage", "voyage France", "estimation dépenses voyage"],
  authors: [{ name: "BIZAITO", url: "https://bizaito.com" }],
  creator: "BIZAITO",
  publisher: "BIZAITO",
  appleWebApp: { capable: true, title: "BIZAITO Trip", statusBarStyle: "default" },
  alternates: { canonical: "/fr/", languages: { fr: "/fr/" } },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${siteUrl}/fr/`,
    siteName: "BIZAITO Trip",
    title,
    description,
    images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: "BIZAITO Trip — calculateur de budget voyage" }],
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const AFF = {
  flights: "https://tp.media/r?campaign_id=100&marker=820906&p=4114&sub_id=catalog-aviasales&trs=615785&u=https%3A%2F%2Fwww.aviasales.com%2F",
  esim: "https://tp.media/r?campaign_id=102&marker=820906&p=2762&sub_id=drimsim-esim&trs=615785&u=https%3A%2F%2Fdrimsim.com%2F",
  luggage: "https://tp.media/r?campaign_id=209&marker=820906&p=5867&sub_id=radicalstorage-luggage&trs=615785&u=https%3A%2F%2Fradicalstorage.com%2F",
  transfer: "https://tp.media/r?campaign_id=1&marker=820906&p=647&sub_id=kiwitaxi-transfer&trs=615785&u=https%3A%2F%2Fwww.kiwitaxi.com%2F",
};

const faq = [
  [
    "Combien prévoir pour une semaine de vacances depuis la France ?",
    "Tout dépend de la destination et du confort. Une semaine en Espagne ou au Portugal en milieu de gamme se situe souvent autour de 700 à 900 € par personne, transport compris ; une semaine au Japon demande plutôt 2 000 à 2 500 €. Le calculateur permet de remplacer nos ordres de grandeur par vos prix réels.",
  ],
  [
    "Quelle part du budget représente le logement ?",
    "En milieu de gamme, l’hébergement représente souvent 30 à 40 % du budget, les repas 15 à 20 %, les transports sur place 5 à 10 %, et le vol entre 10 et 40 % selon la distance. C’est la ligne qui varie le plus d’une destination à l’autre.",
  ],
  [
    "Faut-il réserver le vol avant de fixer le reste du budget ?",
    "Oui, dans la mesure du possible. Le prix du vol conditionne le total, et il varie beaucoup selon la date. Réservez d’abord le transport et l’hébergement, puis ajustez les dépenses quotidiennes en fonction de ce qui reste.",
  ],
  [
    "Les montants proposés sont-ils à jour ?",
    "Ce sont des ordres de grandeur, pas des tarifs garantis. Les prix changent chaque semaine selon la saison et la disponibilité. Chaque montant est modifiable, et l’estimation finale dépend uniquement de vos saisies.",
  ],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Calculateur de budget voyage",
      applicationCategory: "TravelApplication",
      operatingSystem: "Tout navigateur",
      isAccessibleForFree: true,
      inLanguage: "fr",
      url: `${siteUrl}/fr/`,
      description,
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function FrenchTravelPage() {
  return (
    <div className="frp">
      <header className="frp-head">
        <div className="frp-wrap">
          <a className="frp-brand" href="/fr/">BIZAITO <span>Trip</span> · fr</a>
          <nav aria-label="Sections">
            <a href="https://bestpickjournal.com/fr/" hrefLang="fr">Comparatifs</a>
            <a href="https://neostools.com/fr" hrefLang="fr">Calculateurs</a>
          </nav>
        </div>
      </header>

      <main className="frp-main">
        <div className="frp-wrap">
          <p className="frp-eyebrow">Outil gratuit · sans inscription</p>
          <h1 className="frp-h1">Estimer le budget d&apos;un voyage, avant de réserver</h1>
          <p className="frp-lead">
            Le budget d&apos;un séjour se décide en cinq lignes : transport, hébergement, repas, transports sur place et activités. Choisissez une
            destination, ajustez les montants avec vos propres prix, et vous obtenez le total par personne.
          </p>

          <div className="frp-card">
            <FrBudget />
          </div>

          <section className="frp-section" aria-labelledby="lire">
            <h2 id="lire">Comment se lit le résultat</h2>
            <p>
              Le calculateur divise le budget en lignes séparées, ce qui permet de voir immédiatement quelle partie coûte le plus cher. Une destination
              lointaine pèse surtout sur le vol ; une destination proche pèse sur l&apos;hébergement et les repas. Le poste « divers » à 8 % couvre les
              petites dépenses : consignes, taxes locales, pourboires, achats imprévus.
            </p>
            <p>
              Les montants par défaut sont des ordres de grandeur pour un voyageur qui part de France. Ils ne comprennent ni l&apos;assurance voyage, ni les
              frais bancaires à l&apos;étranger, ni les achats personnels — trois postes qui s&apos;ajoutent souvent à la fin du séjour.
            </p>
          </section>

          <section className="frp-section" aria-labelledby="reserver">
            <h2 id="reserver">Les trois postes à réserver en premier</h2>
            <ol>
              <li><strong>Le vol</strong> : c&apos;est la ligne la plus variable. À deux ou trois mois du départ, le prix peut doubler sur certaines liaisons.</li>
              <li><strong>L&apos;hébergement</strong> : le prix par nuit dépend de la saison et du quartier, pas seulement de la ville.</li>
              <li><strong>Les données mobiles</strong> : une carte de données à l&apos;étranger coûte bien moins qu&apos;un pass journalier si vous restez plus de trois jours.</li>
            </ol>

            <div className="frp-aff">
              <h2>Pour aller plus loin</h2>
              <p>Liens affiliés : si vous réservez après un clic, nous pouvons percevoir une commission, sans surcoût pour vous. Rien ici n&apos;influence le calcul.</p>
              <a href={AFF.flights} target="_blank" rel="noopener noreferrer sponsored">Comparer les vols</a>
              <a href={AFF.esim} target="_blank" rel="noopener noreferrer sponsored">Données mobiles à l&apos;étranger (eSIM)</a>
              <a href={AFF.transfer} target="_blank" rel="noopener noreferrer sponsored">Transfert aéroport (KiwiTaxi)</a>
              <a href={AFF.luggage} target="_blank" rel="noopener noreferrer sponsored">Consigne de bagages</a>
              <p className="frp-disclosure">
                Aucun tarif affiché ici n&apos;est un prix garanti : les disponibilités et les prix sont fixés par les fournisseurs au moment de la réservation.
              </p>
            </div>
          </section>

          <section className="frp-section" aria-labelledby="comparatifs">
            <h2 id="comparatifs">À lire avant de partir</h2>
            <ul className="frp-links">
              <li>
                <a href="https://bestpickjournal.com/fr/avis/esim-voyage-france/" hrefLang="fr">
                  <strong>Quelle eSIM pour voyager depuis la France ?</strong>
                  <span>Itinérance, SIM locale, eSIM à forfait, carte à l&apos;usage : les quatre routes et leur coût.</span>
                </a>
              </li>
              <li>
                <a href="https://bestpickjournal.com/fr/avis/vpn-securite-en-ligne/" hrefLang="fr">
                  <strong>VPN et sécurité en ligne</strong>
                  <span>Ce qui protège vraiment vos comptes pendant un déplacement.</span>
                </a>
              </li>
              <li>
                <a href="https://neostools.com/fr/calculateur/pourcentage" hrefLang="fr">
                  <strong>Calculateur de pourcentage</strong>
                  <span>Vérifier une remise, un taux ou une hausse de prix.</span>
                </a>
              </li>
            </ul>
          </section>

          <section className="frp-section frp-faq" aria-labelledby="faq">
            <h2 id="faq">Questions fréquentes</h2>
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>

          <footer className="frp-foot">
            <nav aria-label="Liens de pied de page">
              <a href="/fr/">Accueil</a>
              <a href="https://bestpickjournal.com/fr/" hrefLang="fr">Comparatifs en français</a>
              <a href="https://neostools.com/fr" hrefLang="fr">Calculateurs gratuits</a>
              <a href="/fr/mentions-legales/">Mentions légales</a>
              <a href="mailto:support@travel.bizaito.com">Contact</a>
            </nav>
            <p className="frp-operator">
              BIZAITO Trip est un service de BIZAITO · Représentant : Kwangho You (유광호) · Numéro d&apos;entreprise 496-11-03655 ·
              Déclaration de vente à distance 2026-Seoul-Gangseo-3410 · 25, Geumnanghwa-ro 23-gil, Gangseo-gu, Séoul, Corée du Sud.
            </p>
            <p className="frp-operator">
              Les estimations sont indicatives et ne constituent pas une offre commerciale. Les prix des vols, hébergements et services sont fixés par leurs
              fournisseurs. Certains liens de cette page sont affiliés et signalés comme tels.
            </p>
          </footer>
        </div>
      </main>

      <nav className="frp-bottom" aria-label="Navigation rapide">
        <a href="/fr/">Accueil</a>
        <a href="https://bestpickjournal.com/fr/">Comparatifs</a>
        <a href="https://neostools.com/fr">Calculateurs</a>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
