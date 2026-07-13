export function Blobs({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-primary/30 blur-3xl animate-float" />
      <div className="absolute top-1/3 right-0 h-[380px] w-[380px] rounded-full bg-pink/25 blur-3xl animate-float" style={{ animationDelay: "-4s" }} />
      <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-cyan/20 blur-3xl animate-float" style={{ animationDelay: "-8s" }} />
    </div>
  );
}
