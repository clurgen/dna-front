import { useEffect, useMemo, useRef, useState } from "react";
import "../../css/hero-carousel.css";
import { truncateAtWord } from "../../utils/text";
import { focusImageOnFace } from "../../utils/focus";

export default function HeroCarousel({
  items = [],
  intervalMs = 6000,
  pauseOnHover = true,
  fullScreen = false,
  headerOffset = 0,
}) {
  const safe = items.filter((i) => i && i.hero_backdrop_path);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const base = "https://image.tmdb.org/t/p/";
  const tmdb = (val, size) =>
    !val ? "" : val.startsWith("http") ? val : `${base}${size}${val}`;
  const hasItems = safe.length > 0;
  const cur = hasItems ? safe[idx % safe.length] : null;
  const next = hasItems ? safe[(idx + 1) % safe.length] : null;
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current)
      focusImageOnFace(imgRef.current, { fallback: "70% 50%" });
  }, [cur?.hero_backdrop_path]);

  // ✅ tous les hooks avant tout return
  useEffect(() => {
    if (next?.hero_backdrop_path) {
      const img = new Image();
      img.src = next.hero_backdrop_path;
    }
  }, [next]);

  useEffect(() => {
    if (paused || safe.length <= 1) return;
    const t = setInterval(
      () => setIdx((i) => (i + 1) % safe.length),
      intervalMs,
    );
    return () => clearInterval(t);
  }, [paused, safe.length, intervalMs]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % safe.length);
      if (e.key === "ArrowLeft")
        setIdx((i) => (i - 1 + safe.length) % safe.length);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [safe.length]);

  const progressKey = useMemo(() => `${idx}-${paused}`, [idx, paused]);

  if (!hasItems) return null; // ← seulement après les hooks

  return (
    <section
      ref={ref}
      tabIndex={0}
      aria-roledescription="carousel"
      className={`hero ${fullScreen ? "hero--fullscreen" : ""}`}
      style={
        fullScreen ? { ["--header-offset"]: `${headerOffset}px` } : undefined
      }
      {...(pauseOnHover
        ? {
            onMouseEnter: () => setPaused(true),
            onMouseLeave: () => setPaused(false),
          }
        : {})}
    >
      <div className="hero__stage">
        <picture className="hero__backdrop-pic">
          <source
            media="(min-width: 768px)"
            srcSet={tmdb(cur.hero_backdrop_path, "w1280")}
          />
          {/* Mobile (fallback) */}
          <img
            ref={imgRef}
            src={tmdb(cur.image_url || cur.poster_path, "w500")}
            alt=""
            className="hero__backdrop"
            loading="eager"
            fetchpriority="high"
          />
        </picture>
        <div className="hero__overlay-vert" />
        <div className="hero__content">
          {cur.hero_logo_path ? (
            <img
              src={`${base}w400${cur.hero_logo_path}`}
              alt={cur.titre}
              className="hero__logo"
            />
          ) : (
            <h1 className="hero__title">{cur.titre}</h1>
          )}

          {!!cur.tmdb_data?.genres?.length && (
            <div className="hero__tags">
              {cur.tmdb_data.genres.map((genre) =>
                genre != "Animation" ? (
                  <span key={genre} className="pill">
                    {genre}
                  </span>
                ) : null,
              )}
            </div>
          )}

          {cur.description && (
            <p className="hero__desc">{truncateAtWord(cur.description, 260)}</p>
          )}

          <div className="hero__ctas">
            <a
              className="btn btn--primary"
              href={
                cur.type == "film"
                  ? `/film/${cur.slug ?? cur.id}`
                  : `/oeuvres/${cur.slug ?? cur.id}`
              }
            >
              REGARDER
            </a>
            <button
              className="btn btn--ghost hero__next-md"
              onClick={() => setIdx((i) => (i + 1) % safe.length)}
            >
              Suivant
            </button>
          </div>
        </div>

        <div className="hero__dots">
          {safe.map((_, i) => (
            <button
              key={i}
              aria-label={`Aller à la slide ${i + 1}`}
              className={`dot ${i === idx ? "is-active" : ""}`}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
