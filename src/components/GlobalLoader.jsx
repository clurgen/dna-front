import { useEffect, useState } from "react";
import { useLoadingStore } from "../store/loading";
import loaderGif from "../assets/chibi/chibiLoader.gif";

export default function GlobalLoader() {
  const count = useLoadingStore((s) => s.count);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (count > 0) setVisible(true);
    else {
      const id = setTimeout(() => setVisible(false), 120); // évite le flicker
      return () => clearTimeout(id);
    }
  }, [count]);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-auto">
      <div className="absolute inset-0 bg-black/40" />
      <img
        src={loaderGif}
        alt="Chargement…"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28"
        style={prefersReduced ? { animation: "none" } : undefined}
      />
    </div>
  );
}
