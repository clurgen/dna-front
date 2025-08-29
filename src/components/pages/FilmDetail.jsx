import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import LecteurVideo from "./LecteurVideo";
import "../../css/episode-details.css";
import "../../css/netflix-player.css";
import pub1 from "../../assets/pubs/fma op.mp4";

const API_URL = import.meta.env.VITE_API_URL;

const FilmDetail = () => {
  const { id } = useParams();
  const [chemin, setChemin] = useState(null);
  const [oeuvre, setOeuvre] = useState(null);
  const [oeuvreId, setOeuvreId] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}fichiers/oeuvre/${id}`)
      .then((res) => {
        setOeuvreId(res.data?.[0]?.oeuvre_id);
        console.log(res.data?.[0]?.oeuvre_id);
        getOeuvres(res.data?.[0]?.oeuvre_id);
        const path = res.data?.[0]?.chemin;
        if (path) {
          setChemin(path);
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  const getOeuvres = (oeuvre_id) => {
    axios
      .get(`${API_URL}oeuvres/id/${oeuvre_id}`)
      .then((res) => {
        setOeuvre(res.data);
      })
      .catch((err) => console.error(err));
  };

  if (!chemin) return <p>Chargement...</p>;

  return (
    <div className="episode-detail-container">
      <header className="hero">
        {oeuvre && <h1 className="episode-title">{oeuvre?.titre}</h1>}
      </header>
      {chemin && (
        <LecteurVideo
          src={`${API_URL}videos/hls?chemin=${encodeURIComponent(chemin)}`}
          chemin={`${chemin}`}
          preRoll={{
            src: pub1, // ta pub (mp4/webm/m3u8)
            type: "video/mp4",
            skipAfter: 10, // secondes avant le bouton
          }}
        />
      )}

      <div className="episode-info">
        {oeuvre && (
          <p>
            <strong>Description :</strong> {oeuvre?.description}
          </p>
        )}
      </div>
    </div>
  );
};
export default FilmDetail;
