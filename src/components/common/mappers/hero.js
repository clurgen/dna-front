const CDN_BASE = import.meta.env.REACT_APP_CDN_BASE || "";

const buildUrl = (p) =>
  p ? `${CDN_BASE}${p.startsWith("/") ? "" : "/"}${p}` : "";

export const mapOeuvreToHeroItem = (o) => ({
  id: o.id,
  title: o.titre,
  description: o.resume || o.synopsis || "",
  backdropUrl: buildUrl(o.hero_backdrop_path),
  logoUrl: o.hero_logo_path ? buildUrl(o.hero_logo_path) : undefined,
  tags: [
    o.has_vo ? "VO" : null,
    o.has_vf ? "VF" : null,
    o.is_free ? "Gratuit" : null,
  ].filter(Boolean),
  href: `/oeuvres/${o.slug ?? o.id}`,
});
