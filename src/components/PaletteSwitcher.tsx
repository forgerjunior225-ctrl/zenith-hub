import { useEffect, useRef, useState } from "react";
import { Palette, Check } from "lucide-react";
import { usePalette, palettes } from "../lib/palette";

export function PaletteSwitcher() {
  const { palette, setPalette } = usePalette();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = palettes.find((p) => p.id === palette) ?? palettes[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-foreground/80 transition hover:border-primary/50 hover:text-foreground"
        aria-label="Change color palette"
      >
        <Palette className="h-3.5 w-3.5" />
        <div className="flex -space-x-1">
          {current.swatches.slice(1, 4).map((c, i) => (
            <span key={i} className="h-3 w-3 rounded-full border border-white/20" style={{ background: c }} />
          ))}
        </div>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-border glass-strong p-1.5 shadow-[var(--shadow-elegant)] animate-in fade-in-0 zoom-in-95">
          <div className="px-2 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">Color palette</div>
          {palettes.map((p) => (
            <button
              key={p.id}
              onClick={() => { setPalette(p.id); setOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition ${palette === p.id ? "bg-primary/20 text-foreground" : "text-foreground/80 hover:bg-surface"}`}
            >
              <div className="flex -space-x-1.5">
                {p.swatches.map((c, i) => (
                  <span key={i} className="h-5 w-5 rounded-full border-2 border-background" style={{ background: c }} />
                ))}
              </div>
              <span className="flex-1 text-left text-xs font-medium">{p.label}</span>
              {palette === p.id && <Check className="h-3.5 w-3.5 text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
