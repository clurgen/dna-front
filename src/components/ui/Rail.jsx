import "./rail.css";
import WorkCard from "./WorkCard";

export default function Rail({ items = [] }) {
  const snap = items.length >= 6;
  return (
    <div className={`rail ${snap ? "rail--snap" : ""}`}>
      {items.filter(Boolean).map((it, i) => (
        <div key={it.id ?? i} className="rail__item">
          <WorkCard {...it} />
        </div>
      ))}
    </div>
  );
}
