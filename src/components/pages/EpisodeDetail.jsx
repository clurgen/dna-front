// src/pages/EpisodeDetail.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import LecteurVideo from "./LecteurVideo";
import "../../css/episode-details.css";
import "../../css/netflix-player.css";
import loaderGif from "../../assets/chibi/chibiLoader.gif";

import pub1 from "../../assets/pubs/fma op.mp4";

const API_URL = import.meta.env.VITE_API_URL;

const EpisodeDetail = () => {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const [chemin, setChemin] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}episodes/${id}`)
      .then((res) => setEpisode(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  useEffect(() => {
    axios
      .get(`${API_URL}fichiers/episode/${id}`)
      .then((res) => {
        const path = res.data?.[0]?.chemin;
        if (path) {
          setChemin(path);
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!episode)
    return (
      <img
        src={loaderGif}
        alt="Chargement…"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2800 h-2800"
      />
    );

  return (
    <div className="episode-detail-container">
      <header className="hero">
        <h1 className="episode-title">{episode.titre}</h1>
        <div className="meta">
          <span className="chip">Saison {episode.saison}</span>
          <span className="chip">Épisode {episode.numero}</span>
        </div>
      </header>
      {episode.description && (
        <p className="episode-description">{episode.description}</p>
      )}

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
        <p>
          <strong>Saison :</strong> {episode.saison}
        </p>
        <p>
          <strong>Episode :</strong> {episode.numero}
        </p>
        <p>
          <strong>Fichier :</strong> {episode.titre}
        </p>
      </div>
    </div>
  );
};

export default EpisodeDetail;
