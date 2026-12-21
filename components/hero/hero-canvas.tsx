export function HeroCanvas() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {/* Pure radial-gradient ambient lighting (zero GPU blur filter cost) */}
      <div className="glow" />
      <div
        className="absolute top-1/4 -right-20 h-[550px] w-[550px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(109,94,248,0.16), transparent 68%)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/10 h-[450px] w-[450px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(61,224,194,0.10), transparent 68%)",
        }}
      />
    </div>
  );
}
