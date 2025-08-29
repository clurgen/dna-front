import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const OeuvresPage = ({ type }) => {
  const [oeuvres, setOeuvres] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    if (type !== "all") {
      axios
        .get(`${API_URL}oeuvres/type/${type}`)
        .then((res) => setOeuvres(res.data))
        .catch((err) => setError(err.message));
    } else {
      axios
        .get(`${API_URL}oeuvres`)
        .then((res) => setOeuvres(res.data))
        .catch((err) => setError(err.message));
    }
  }, [type]);

  const filteredOeuvres = oeuvres.filter((o) =>
    o.titre.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredOeuvres.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedOeuvres = filteredOeuvres.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handleClick = (id, type) => {
    if (type != "film") {
      navigate(`/oeuvres/${id}`);
    } else {
      navigate(`/film/${id}`);
    }
  };

  if (error) return <p>Erreur : {error}</p>;

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <input
        type="text"
        placeholder="Rechercher..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: 20, padding: 8, width: 300 }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 5,
          justifyItems: "center",
        }}
      >
        {paginatedOeuvres.map((o) => (
          <div
            key={o.id}
            style={{ cursor: "pointer" }}
            onClick={() => handleClick(o.id, o.type)}
          >
            {o.image_url ? (
              <img src={o.image_url} alt={o.titre} width="150" />
            ) : (
              <div style={{ width: 150, height: 225, background: "#ccc" }}>
                Pas d'image
              </div>
            )}
            <p>{o.titre}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setCurrentPage(n)}
            style={{
              margin: "0 5px",
              padding: "5px 10px",
              background: n === currentPage ? "#444" : "#ddd",
              color: n === currentPage ? "#fff" : "#000",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};
export default OeuvresPage;
