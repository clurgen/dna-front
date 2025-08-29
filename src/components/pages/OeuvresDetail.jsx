import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const OeuvreDetail = () => {
  const { id } = useParams();
  const [oeuvre, setOeuvre] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [saisons, setSaisons] = useState([]);
  const [saisonCourante, setSaisonCourante] = useState(1);
  const pathVignette = `${API_URL}vignettes/`;

  useEffect(() => {
    axios
      .get(`${API_URL}oeuvres/id/${id}`)
      .then((res) => setOeuvre(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  useEffect(() => {
    axios
      .get(`${API_URL}episodes/oeuvre/${id}`)
      .then((res) => {
        const grouped = groupBySaison(res.data);
        setEpisodes(res.data);
        setSaisons(grouped);
      })
      .catch((err) => console.error(err));
  }, [id]);

  const groupBySaison = (episodes) => {
    const grouped = {};
    for (const ep of episodes) {
      ep.vignette_url = pathVignette + ep.id + ".jpg";
      const saison = ep.saison || 1;
      if (!grouped[saison]) grouped[saison] = [];
      grouped[saison].push(ep);
    }
    return grouped;
  };

  if (!oeuvre) return <p>Chargement...</p>;

  const episodesAffiches = saisons[saisonCourante] || [];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
      <h2>{oeuvre.titre}</h2>
      {oeuvre.description && (
        <p style={{ marginBottom: 20 }}>{oeuvre.description}</p>
      )}

      {/* Pagination des saisons */}
      {Object.keys(saisons).length > 1 && (
        <div style={{ marginBottom: 20, display: "flex", gap: 8 }}>
          {Object.keys(saisons).map((saison) => (
            <button
              key={saison}
              onClick={() => setSaisonCourante(Number(saison))}
              style={{
                padding: "6px 12px",
                background: saisonCourante === Number(saison) ? "#444" : "#ccc",
                color: saisonCourante === Number(saison) ? "#fff" : "#000",
                border: "none",
                cursor: "pointer",
              }}
            >
              Saison {saison}
            </button>
          ))}
        </div>
      )}

      {/* Épisodes */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        {episodesAffiches.map((ep) => (
          <div key={ep.id} style={{ textAlign: "center" }}>
            {ep.vignette_url ? (
              <Link to={`/episodes/${ep.id}`}>
                <img
                  src={`${API_URL}vignettes/${ep.id}.jpg`}
                  alt={ep.titre}
                  width={200}
                />
              </Link>
            ) : (
              <Link to={`/episodes/${ep.id}`}>
                <div style={{ height: 150, background: "#ccc" }}>
                  Pas de vignette
                </div>
              </Link>
            )}
            <p style={{ marginTop: 8 }}>
              {oeuvre.titre} Saison {ep.saison} Épisode {ep.numero}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OeuvreDetail;
