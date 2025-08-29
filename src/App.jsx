import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./css/theme.css";
import "./App.css";
import "./lib/http-loading"; // ← active les intercepteurs une fois
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import GlobalLoader from "./components/GlobalLoader";

import OeuvresPages from "./components/pages/OeuvresPages";
import OeuvreDetail from "./components/pages/OeuvresDetail";
import EpisodeDetail from "./components/pages/EpisodeDetail";
import FilmDetail from "./components/pages/FilmDetail";
import Home from "./components/pages/Home";
import Team from "./components/pages/equipe/Equipe";

export default function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="films" element={<OeuvresPages type="film" />} />
          <Route path="series" element={<OeuvresPages type="serie" />} />
          <Route path="animes" element={<OeuvresPages type="anime" />} />
          <Route path="catalogue" element={<OeuvresPages type="all" />} />
          <Route
            path="series-anime"
            element={<OeuvresPages type="serie-anime" />}
          />
          <Route path="/oeuvres/:id" element={<OeuvreDetail />} />
          <Route path="/episodes/:id" element={<EpisodeDetail />} />
          <Route path="/film/:id" element={<FilmDetail />} />
          <Route path="/equipe" element={<Team />} />
        </Routes>
        <Footer />
      </Router>
      <GlobalLoader />
    </>
  );
}
