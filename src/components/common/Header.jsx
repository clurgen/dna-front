import "../../css/header.css";
import logo from "../../assets/DNA-logo-v3.png";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiTv,
  FiFilm,
  FiStar,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // fermeture clic extérieur / ESC
  useEffect(() => {
    const onDoc = (e) => {
      if (open && boxRef.current && !boxRef.current.contains(e.target))
        setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className={`site-header ${open ? "is-open" : ""}`}>
      <div className="container">
        <div className="left">
          <Link to="/">
            <img src={logo} className="brand" />
          </Link>
        </div>

        <nav className="nav center">
          <NavLink to="/catalogue">
            <FiBookOpen /> Catalogue
          </NavLink>
          <NavLink to="/nouveautes">
            <FiStar /> Nouveautés
          </NavLink>
          <NavLink to="/animes">
            <FiTv /> Animes
          </NavLink>
          <NavLink to="/series-anime">
            <FiTv /> Séries animés
          </NavLink>
          <NavLink to="/films">
            <FiFilm /> Films
          </NavLink>
        </nav>

        <div className="right">
          <button
            className="iconbtn"
            aria-label="Recherche"
            onClick={() => setOpen((v) => !v)}
          >
            <FiSearch />
          </button>
          <button className="iconbtn" aria-label="Compte">
            <FiUser />
          </button>
        </div>
      </div>

      {/* SUB BAR (recherche) */}
      <div className="dna-sub" ref={boxRef} aria-hidden={!open}>
        <form className="search" onSubmit={submit}>
          <FiSearch className="s-ico" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un titre, un épisode…"
            aria-label="Recherche"
          />
          {q && (
            <button type="button" className="clear" onClick={() => setQ("")}>
              <FiX />
            </button>
          )}
        </form>
      </div>
    </header>
  );
}
