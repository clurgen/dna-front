// src/pages/Home.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../common/Layout";
import SectionShell from "../common/SectionShell";
import HeroCarousel from "../ui/HeroCarousel";
import Spotlight from "../ui/Spotlight";
import Rail from "../ui/Rail";
import Grid from "../ui/Grid";
import "../../css/home.css";
import chibi from "../../assets/chibi/chibi-main.png"; // ou .gif

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [items, setItems] = useState([]);
  const [itemsList, setItemList] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}oeuvres`) // adapte le filtre
      .then((res) => {
        setItemList(res.data);
        const filteredItems = res.data
          .filter((o) => o.hero_backdrop_path && o.hero_logo_path)
          .slice(); // clone
        for (let i = filteredItems.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [filteredItems[i], filteredItems[j]] = [
            filteredItems[j],
            filteredItems[i],
          ];
        }
        setItems(filteredItems.slice(0, 8));
      })
      .catch(console.error);
  }, []);

  function itemsByType(type) {
    return itemsList.filter((item) => item.type === type);
  }
  const sections = [
    // { type:"spotlight", item: items[0], description:"La série du moment.", cta:{label:"Regarder", href:"/work/a"} },
    {
      type: "grid",
      title: "Derniers Ajouts",
      items: items.slice(0, 4),
      minCardPx: 190,
    },
    {
      type: "carousel",
      title: "Anime",
      items: itemsByType("anime").slice(0, 6),
    },
    {
      type: "carousel",
      title: "Films",
      items: itemsByType("film").slice(0, 6),
    },
    {
      type: "carousel",
      title: "Series Animés",
      items: itemsByType("serie-anime").slice(0, 6),
    },
  ];

  const filtered =
    items.length < 6
      ? sections.filter((section) => section.type !== "carousel")
      : sections;

  return (
    <div>
      <HeroCarousel fullScreen items={items} headerOffset={64} />
      <Layout>
        <main className="space-y-10">
          {filtered.map((section, i) => {
            if (section.type === "spotlight")
              return (
                <SectionShell key={i}>
                  <Spotlight {...s} />
                </SectionShell>
              );
            if (section.type === "grid")
              return (
                <SectionShell key={i} title={section.title}>
                  <Grid items={section.items} minPx={section.minCardPx} />
                </SectionShell>
              );
            if (section.type === "carousel")
              return (
                <SectionShell key={i} title={section.title}>
                  <Rail items={section.items} />
                </SectionShell>
              );
            return null;
          })}
          <div>
            <section className="info-section" aria-labelledby="info-title">
              <div className="info-card">
                <h2 id="info-title">Un site fait pour me faire recruter !</h2>
                <dl className="info-qa">
                  <div className="qa">
                    <dt>Quels genres d’animés propose DNA ?</dt>
                    <dd>
                      Pour répondre à cette question, je dirais tout d'abord
                      qu'un jeune pirate m'a appris que la piraterie permet
                      parfois de trouver de magnifiques trésors et nakamas et
                      n'y a-t-il pas plus beau trésor que de faire partie des
                      nakamas d'ADN ?
                    </dd>
                    <dd>
                      Ai-je repondu à la question ? Peut être pas, mais foi de
                      Xelor, ce site n'a pas vocation à apporter le moindre kama
                      à l'Enutrof qui sommeille en moi !
                    </dd>
                  </div>

                  <div className="qa">
                    <dt>Quelles sont les possibilités de paramétrage ?</dt>
                    <dd>
                      L'un des problèmes que l'on rencontre lorsque l'on capture
                      des Pokémons sans Pokedex c'est qu'on ne choisit pas
                      toujours de quel type ils sont (mp4, avi, mkv…) toutefois
                      sur DNA il est possible de rencontrer d'incroyables
                      Digimons de diverses qualités, parlant parfois plusieurs
                      langues, avec parfois des sous-titres intégrés permettant
                      de les comprendre.
                    </dd>
                    <dd>
                      En résumé, tout dépend du niveau de qualité du yokai
                      d'origine.
                    </dd>
                  </div>

                  <div className="qa">
                    <dt>Quelles sont les têtes d’affiche ?</dt>
                  </div>
                </dl>
              </div>
              <aside className="info-chibi" aria-hidden="true">
                <picture>
                  {/* Fallback statique si l’utilisateur réduit les animations */}
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={chibi}
                  />
                  <img src={chibi} alt="" />
                </picture>
              </aside>
            </section>
          </div>
        </main>
      </Layout>
    </div>
  );
}
