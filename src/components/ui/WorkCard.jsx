import "./workcard.css";

function Poster({ src, alt }) {
  if (src) {
    return <img src={src} alt={alt} className="wc-img" loading="lazy" />;
  }
  return (
    <div className="wc-placeholder" aria-hidden="true">
      {(alt?.[0] || "?").toUpperCase()}
    </div>
  );
}

export default function WorkCard(props = {}) {
  const {
    id,
    type = "oeuvre",
    titre = "",
    image_url,
    tmdb_data,
    highlight = false,
    ratio = "4:3",
  } = props;

  const tag = tmdb_data?.tag ?? tmdb_data?.tags; // tolère les 2 clés
  const href = type === "film" ? `/film/${id}` : `/oeuvres/${id}`;

  return (
    <>
      <a className="work-card" href={href}>
        <div className="wc-media" style={{ "--ratio": ratio }}>
          <Poster src={image_url} alt={titre} />
          <div className="wc-overlay" />
          {tag && (
            <span className={`wc-tag ${highlight ? "is-highlight" : ""}`}>
              {tag}
            </span>
          )}
        </div>
      </a>
      {/* <div className="wc-title" title={titre}>{titre}</div> */}
    </>
  );
}
