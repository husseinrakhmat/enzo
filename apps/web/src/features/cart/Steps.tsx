// Xarid yo'li: Savat → Ma'lumotlar → To'lov → Tayyor; chiziq joriy qadamgacha to'lib boradi
export function Steps({ labels, current }: { labels: string; current: number }) {
  const s = labels.split("|");
  return (
    <ol className="bag-steps" style={{ ["--c" as string]: current / (s.length - 1) }}>
      <span className="bag-steps-line" aria-hidden><span /></span>
      {s.map((l, k) => (
        <li key={l} className={k < current ? "is-done" : k === current ? "is-now" : ""} style={{ ["--k" as string]: k }} aria-current={k === current ? "step" : undefined}>
          <span className="bag-steps-dot">{k < current ? "✓" : k + 1}</span><span className="bag-steps-l">{l}</span>
        </li>
      ))}
    </ol>
  );
}
