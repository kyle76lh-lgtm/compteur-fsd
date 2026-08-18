"use client";

import { useEffect, useMemo, useState } from "react";

const START = new Date("2026-07-22T00:00:00+02:00").getTime();
const YEAR_MS = 365.2425 * 24 * 60 * 60 * 1000;

const scenarios = [
  { value: 2700, label: "Maximum théorique", note: "Adoption quasi totale · efficacité supposée de 80 %" },
  { value: 1500, label: "Intermédiaire", note: "Hypothèse haute, mais efficacité et adoption réduites" },
  { value: 500, label: "Déploiement progressif", note: "Effet initial plus proche d’une flotte encore limitée" },
];

function formatCounter(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 6,
    maximumFractionDigits: 6,
  }).format(value);
}

export default function Home() {
  const [now, setNow] = useState(START);
  const [annualLives, setAnnualLives] = useState(2700);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 100);
    return () => window.clearInterval(timer);
  }, []);

  const lives = Math.max(0, ((now - START) / YEAR_MS) * annualLives);
  const selected = useMemo(
    () => scenarios.find((scenario) => scenario.value === annualLives) ?? scenarios[0],
    [annualLives],
  );

  const share = () => {
    const text = `${formatCounter(lives)} vies auraient théoriquement pu être préservées depuis le 22 juillet 2026, selon le scénario ${annualLives.toLocaleString("fr-FR")} vies/an. Voir le calcul et ses limites :`;
    window.open(
      `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <main>
      <section className="hero">
        <nav className="topbar" aria-label="Navigation principale">
          <a className="brand" href="#top" aria-label="Retour en haut">
            <span className="pulse" />
            <span>COMPTEUR FSD TESLA · FRANCE</span>
          </a>
          <button className="share-small" onClick={share}>Partager sur X ↗</button>
        </nav>

        <div id="top" className="hero-content">
          <p className="eyebrow">Depuis le refus annoncé le 22 juillet 2026</p>
          <h1>Combien de vies auraient pu être préservées&nbsp;?</h1>
          <div className="counter" aria-live="off" aria-label={`${lives.toFixed(2)} vies théoriques`}>
            {formatCounter(lives)}
          </div>
          <p className="counter-label">vies potentielles · estimation en temps réel</p>

          <div className="rate-line">
            <span className="live-dot" />
            <strong>+{(annualLives / YEAR_MS * 1000).toFixed(8).replace(".", ",")}</strong>
            <span>vie par seconde</span>
          </div>

          <div className="scenario" aria-labelledby="scenario-title">
            <div>
              <p id="scenario-title">Scénario affiché</p>
              <strong>{selected.label}</strong>
              <span>{selected.note}</span>
            </div>
            <div className="segmented" role="group" aria-label="Choisir une estimation annuelle">
              {scenarios.map((scenario) => (
                <button
                  key={scenario.value}
                  className={annualLives === scenario.value ? "active" : ""}
                  onClick={() => setAnnualLives(scenario.value)}
                  aria-pressed={annualLives === scenario.value}
                >
                  {scenario.value.toLocaleString("fr-FR")} / an
                </button>
              ))}
            </div>
          </div>

          <p className="warning">
            <span>!</span>
            Ce compteur illustre une hypothèse contrefactuelle. Il ne mesure pas des décès réellement attribuables à la décision française.
          </p>
        </div>
      </section>

      <section className="method" id="methode">
        <div className="section-heading">
          <p className="eyebrow dark">Le calcul, sans boîte noire</p>
          <h2>D’où viennent les 2&nbsp;700 vies par an&nbsp;?</h2>
          <p>L’ordre de grandeur maximal combine la mortalité routière française avec l’efficacité avancée par Tesla pour une adoption généralisée.</p>
        </div>

        <div className="equation" aria-label="3432 décès multipliés par 80 pour cent donnent environ 2700 vies par an">
          <div><b>3&nbsp;432</b><span>décès routiers en France en 2024</span></div>
          <i>×</i>
          <div><b>80&nbsp;%</b><span>réduction théorique extrapolée</span></div>
          <i>=</i>
          <div className="result"><b>≈ 2&nbsp;700</b><span>vies / an · arrondi</span></div>
        </div>

        <div className="source-grid">
          <article>
            <span className="number">01</span>
            <h3>La base française</h3>
            <p>L’ONISR recense 3&nbsp;193 personnes tuées en métropole et 3&nbsp;432 avec les outre-mer en 2024. Le scénario maximal utilise ce dernier total.</p>
            <a href="https://www.onisr.securite-routiere.gouv.fr/etat-de-linsecurite-routiere/bilans-annuels-de-la-securite-routiere/bilan-2024-de-la-securite-routiere" target="_blank" rel="noreferrer">Bilan définitif ONISR 2024 ↗</a>
          </article>
          <article>
            <span className="number">02</span>
            <h3>L’hypothèse Tesla</h3>
            <p>Tesla extrapole qu’une adoption généralisée pourrait éviter environ 80&nbsp;% des morts et collisions liées aux erreurs humaines. En Europe, la marque revendique 5,2× moins de collisions sur 65&nbsp;millions de km.</p>
            <a href="https://www.notateslaapp.com/news/4510/tesla-fsd-safety-stats-from-europe-52x-safer-than-humans" target="_blank" rel="noreferrer">Données européennes rapportées ↗</a>
          </article>
          <article>
            <span className="number">03</span>
            <h3>Le point de départ</h3>
            <p>Le 22 juillet 2026, Philippe Tabarot a indiqué qu’une autorisation «&nbsp;en l’état&nbsp;» n’était pas possible, estimant les contreparties de sécurité insuffisantes.</p>
            <a href="https://www.aa.com.tr/fr/science-et-technologie/fsd-de-tesla-la-france-refuse-une-autorisation-en-l-%C3%A9tat-/4007101" target="_blank" rel="noreferrer">Compte rendu du 23 juillet 2026 ↗</a>
          </article>
        </div>
      </section>

      <section className="limits">
        <div>
          <p className="eyebrow">Ce que le compteur ne dit pas</p>
          <h2>Une estimation utile seulement si ses limites restent visibles.</h2>
        </div>
        <ul>
          <li><strong>Données auto-déclarées.</strong> Les statistiques FSD sont publiées par Tesla et ne constituent pas un essai indépendant randomisé.</li>
          <li><strong>Comparaisons contestées.</strong> Reuters rapporte que des chercheurs jugent certaines comparaisons non équivalentes : gravité des collisions, âge des véhicules, routes et conducteurs.</li>
          <li><strong>Adoption irréaliste à court terme.</strong> Autoriser une fonction ne signifie pas équiper instantanément tout le parc français.</li>
          <li><strong>Niveau 2 supervisé.</strong> Le conducteur reste responsable et doit surveiller la route en permanence.</li>
        </ul>
        <a className="reuters" href="https://www.investing.com/news/stock-market-news/exclusivetesla-presented-misleading-full-selfdriving-safety-data-to-european-regulators-4741367" target="_blank" rel="noreferrer">Lire l’enquête Reuters sur les limites des données ↗</a>
      </section>

      <footer>
        <p>Un compteur citoyen, transparent et paramétrable.</p>
        <button onClick={share}>Partager ce compteur sur X ↗</button>
        <span>Mise à jour locale en continu · aucune donnée personnelle collectée</span>
      </footer>
    </main>
  );
}
