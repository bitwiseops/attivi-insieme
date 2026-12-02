// Pulsante "Ascolta": legge ad alta voce il contenuto della schermata con la
// sintesi vocale del dispositivo. Nessun audio lascia il telefono.
import { T } from "../core/testi";
import { el, icona } from "./dom";

export function pulsanteAscolta(daLeggere: () => HTMLElement): HTMLElement | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const etichetta = el("span", {}, T.ascolta);
  const b = el("button", { class: "btn btn-ascolta", type: "button", "aria-pressed": "false" }, icona("audio"), etichetta);
  const fine = () => {
    b.setAttribute("aria-pressed", "false");
    etichetta.textContent = T.ascolta;
  };
  b.addEventListener("click", () => {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      return fine();
    }
    const testo = [...daLeggere().querySelectorAll("h1, h2, h3, p, li, legend, label")]
      .filter((n) => !n.closest(".non-leggere"))
      .map((n) => n.textContent?.trim())
      .filter(Boolean)
      .join(". ");
    const voce = new SpeechSynthesisUtterance(testo);
    voce.lang = "it-IT";
    voce.rate = 0.9;
    voce.onend = fine;
    voce.onerror = fine;
    b.setAttribute("aria-pressed", "true");
    etichetta.textContent = T.ferma;
    speechSynthesis.speak(voce);
  });
  return b;
}

export function fermaLettura(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
}
