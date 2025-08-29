import "../../../css/equipe.css";
import chibiAkuma from "../../../assets/chibi/Chibi_akuma.png";
import chibiArrogant from "../../../assets/chibi/Chibi_arrogant.png";
import chibiBizarre from "../../../assets/chibi/Chibi_bizarre.png";
import figaro from "../../../assets/Figaro.png";
import roger from "../../../assets/Roger.png";

const TEAM = [
  {
    title: "DIRECTION",
    members: [
      {
        name: "Clément",
        role: "Directeur / Front-end",
        passions: ["Anime"],
        favAnime: "Magi the Labyrinth of Magic",
        favCharacter: "Simon (Gurren Lagann)",
        avatar: chibiArrogant, // ou import
      },
    ],
  },
  {
    title: "TECH",
    members: [
      {
        name: "Clément",
        role: "Back-end / DevOps",
        passions: ["Node"],
        favAnime: "My teen romantic comedy is wrong as I expected",
        favCharacter:
          "Hachiman (My teen romantic comedy is wrong as I expected)",
        avatar: chibiBizarre,
      },
      {
        name: "Clément",
        role: "Player & Streaming",
        passions: ["Tir à l'arc"],
        favAnime: "Wakfu",
        favCharacter: "Armin (Shingeki no Kyojin)",
        avatar: chibiAkuma,
      },
    ],
  },
  {
    title: "CONTENUS",
    members: [
      {
        name: "Gol D Roger",
        role: "Responsable marketing & Roi des pirates",
        passions: ["Piraterie"],
        favAnime: "Vik le Viking",
        favCharacter: "Ace (One Piece)",
        avatar: roger,
      },
    ],
  },
  {
    title: "Support",
    members: [
      {
        name: "Figaro",
        role: "Incroyable Assistant",
        passions: ['"Devenir le Dieu de ce nouveau monde"'],
        favAnime: "Pinocchio",
        favCharacter: "Geppetto (Pinocchio)",
        avatar: figaro,
      },
    ],
  },
];
function TeamCard({ member }) {
  return (
    <article className="team-card">
      <div className="team-card__avatar">
        <img
          src={member.avatar}
          alt={`Avatar de ${member.name}`}
          loading="lazy"
        />
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <div className="team-card__role">{member.role}</div>

        <dl className="team-card__facts">
          {member.passions?.length ? (
            <>
              <dt>Passions</dt>
              <dd>{member.passions.join(", ")}</dd>
            </>
          ) : null}
          {member.favAnime ? (
            <>
              <dt>Anime préféré</dt>
              <dd>{member.favAnime}</dd>
            </>
          ) : null}
          {member.favCharacter ? (
            <>
              <dt>Personnage préféré</dt>
              <dd>{member.favCharacter}</dd>
            </>
          ) : null}
        </dl>
      </div>
    </article>
  );
}

function TeamSection({ section }) {
  return (
    <section className="team-section" aria-labelledby={`sec-${section.title}`}>
      <h2 className="team-section__title" id={`sec-${section.title}`}>
        {section.title}
      </h2>
      <div className="team-grid">
        {section.members.map((member, i) => (
          <TeamCard key={member.name + i} member={member} />
        ))}
      </div>
    </section>
  );
}

export default function Team() {
  return (
    <div className="team-page">
      <header className="team-hero">
        <h1>L’ÉQUIPE DNA</h1>
      </header>

      <div className="team-wrap">
        {TEAM.map((section, i) => (
          <TeamSection key={section.title + i} section={section} />
        ))}
      </div>
    </div>
  );
}
