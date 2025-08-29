export function truncateAtWord(text = "", max = 180, suffix = "…") {
  const t = String(text).replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;

  // prends un peu plus large pour éviter de tomber pile sur un espace
  const slice = t.slice(0, max + 1);
  const cut = slice.lastIndexOf(" ");
  if (cut > 0) {
    return (
      slice.slice(0, cut).replace(/[.,;:!?-]$/u, "") + // retire ponctuation finale collée
      suffix
    );
  }
  // texte sans espace (ex: japonais) → coupe brut au max
  return t.slice(0, max) + suffix;
}
