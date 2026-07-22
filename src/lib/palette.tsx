import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PaletteId = "default" | "ocean" | "mint" | "sky" | "lavender";

export const palettes: { id: PaletteId; label: string; swatches: string[] }[] = [
  { id: "default", label: "Aurora (default)", swatches: ["#020617", "#6366F1", "#EC4899", "#06B6D4"] },
  { id: "ocean", label: "Ocean Sunset", swatches: ["#F0FDFA", "#5EEAD4", "#FB7185", "#0F766E"] },
  { id: "mint", label: "Mint & Peach", swatches: ["#F7FEE7", "#A7F3D0", "#FDBA74", "#059669"] },
  { id: "sky", label: "Sky & Rose", swatches: ["#F0F9FF", "#7DD3FC", "#F9A8D4", "#0284C7"] },
  { id: "lavender", label: "Lavender & Lime", swatches: ["#FAF5FF", "#C4B5FD", "#BEF264", "#7C3AED"] },
];

const PaletteCtx = createContext<{ palette: PaletteId; setPalette: (p: PaletteId) => void }>({
  palette: "default",
  setPalette: () => {},
});

function apply(p: PaletteId) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  palettes.forEach((pl) => root.classList.remove(`palette-${pl.id}`));
  root.classList.add(`palette-${p}`);
}

export function PaletteProvider({ children }: { children: ReactNode }) {
  const [palette, setPaletteState] = useState<PaletteId>("default");

  useEffect(() => {
    const saved = (localStorage.getItem("palette") as PaletteId) || "default";
    setPaletteState(saved);
    apply(saved);
  }, []);

  const setPalette = (p: PaletteId) => {
    setPaletteState(p);
    localStorage.setItem("palette", p);
    apply(p);
  };

  return <PaletteCtx.Provider value={{ palette, setPalette }}>{children}</PaletteCtx.Provider>;
}

export const usePalette = () => useContext(PaletteCtx);
