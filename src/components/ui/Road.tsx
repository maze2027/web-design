/** Pure-CSS perspective road with streaming lane dashes (GPU-composited, no JS). */
export function Road({ className = "", speed = "0.7s" }: { className?: string; speed?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden [perspective:420px] [perspective-origin:50%_0%] [mask-image:linear-gradient(to_bottom,transparent,black_55%)] ${className}`}>
      <div className="road-plane absolute bottom-0 left-1/2 h-[320%] w-[min(900px,130vw)] -translate-x-1/2" style={{ ["--road-speed" as string]: speed }}>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.025)_12%,rgba(255,255,255,.04)_50%,rgba(255,255,255,.025)_88%,transparent)]" />
        <div className="absolute inset-y-0 left-[12%] w-[3px] bg-white/20" />
        <div className="absolute inset-y-0 right-[12%] w-[3px] bg-white/20" />
        <div className="road-dash absolute inset-y-0 left-[37.5%] w-[4px] -translate-x-1/2" />
        <div className="road-dash absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 road-dash--neon" />
        <div className="road-dash absolute inset-y-0 left-[62.5%] w-[4px] -translate-x-1/2" />
      </div>
    </div>
  );
}
