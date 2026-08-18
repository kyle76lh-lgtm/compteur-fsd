const START = new Date("2026-07-22T00:00:00+02:00").getTime();
const YEAR_MS = 365.2425 * 24 * 60 * 60 * 1000;
const scenarios = {
  2700: ["Maximum théorique", "Adoption quasi totale · efficacité supposée de 80 %"],
  1500: ["Intermédiaire", "Hypothèse haute, mais efficacité et adoption réduites"],
  500: ["Déploiement progressif", "Effet initial plus proche d’une flotte encore limitée"],
};
let annualLives = 2700;
const counter = document.querySelector("#counter");
const rate = document.querySelector("#rate");
const formatter = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 6, maximumFractionDigits: 6 });
function currentLives() { return Math.max(0, ((Date.now() - START) / YEAR_MS) * annualLives); }
function update() { counter.textContent = formatter.format(currentLives()); }
document.querySelectorAll("[data-value]").forEach((button) => button.addEventListener("click", () => {
  annualLives = Number(button.dataset.value);
  document.querySelectorAll("[data-value]").forEach((item) => item.classList.toggle("active", item === button));
  document.querySelector("#scenario-label").textContent = scenarios[annualLives][0];
  document.querySelector("#scenario-note").textContent = scenarios[annualLives][1];
  rate.textContent = `+${(annualLives / YEAR_MS * 1000).toFixed(8).replace(".", ",")}`;
  update();
}));
document.querySelectorAll(".share").forEach((button) => button.addEventListener("click", () => {
  const text = `${formatter.format(currentLives())} vies auraient théoriquement pu être préservées depuis le 22 juillet 2026, selon le scénario ${annualLives.toLocaleString("fr-FR")} vies/an. Voir le calcul et ses limites :`;
  window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(location.href)}`, "_blank", "noopener,noreferrer");
}));
update();
setInterval(update, 100);
