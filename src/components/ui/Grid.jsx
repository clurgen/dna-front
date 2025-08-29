import "./grid.css";
import WorkCard from "./WorkCard";

export default function Grid({ items = [], minPx = 200 }) {
  const min = `clamp(140px, 45vw, ${minPx}px)`;
  return (
    <div className="grid-grid" style={{ "--min": min }}>
      {items.filter(Boolean).map((it, i) => (
        <WorkCard key={it.id ?? i} {...it} />
      ))}
    </div>
  );
}
