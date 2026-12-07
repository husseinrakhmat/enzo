// Birinchi tashrifdagi pardali kirish (sof CSS; har sessiyada bir marta — <head> skripti data-intro qo'yadi)
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro-logo font-logo">
        {"ENZO".split("").map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}
      </div>
      <span className="intro-line" />
    </div>
  );
}
