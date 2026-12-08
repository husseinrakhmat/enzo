// To'lov usullari: brend ranglaridagi ixcham SVG nishonlar (tashqi rasm yuklamaydi)
const W = 54, H = 30;

function Badge({ label, children, bg = "#fff" }: { label: string; children: React.ReactNode; bg?: string }) {
  return (
    <span className="pay-badge" title={label}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={label}>
        <rect width={W} height={H} rx="6" fill={bg} />
        {children}
      </svg>
    </span>
  );
}

const T = { fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 700, textAnchor: "middle" as const };

export function PayBadges({ cash }: { cash: string }) {
  return (
    <>
      <Badge label="Click">
        <circle cx="11" cy="15" r="5" fill="#00a3e8" /><circle cx="11" cy="15" r="2" fill="#fff" />
        <text x="33" y="19" fontSize="11" fill="#1d2d3c" {...T}>click</text>
      </Badge>
      <Badge label="Payme">
        <text x="27" y="19.5" fontSize="12" fill="#0d1e2c" {...T}>pay<tspan fill="#33cccc">me</tspan></text>
      </Badge>
      <Badge label="Uzum" bg="#7000ff">
        <text x="27" y="19.5" fontSize="12" fill="#fff" {...T}>uzum</text>
      </Badge>
      <Badge label="Visa">
        <text x="27" y="20.5" fontSize="14" fill="#1a1f71" fontStyle="italic" {...T} fontWeight={800}>VISA</text>
      </Badge>
      <Badge label="Humo" bg="#0b2a4a">
        <circle cx="10" cy="15" r="4" fill="#f5b400" />
        <text x="32" y="18.5" fontSize="9" fill="#fff" {...T} letterSpacing=".4">HUMO</text>
      </Badge>
      <Badge label="Uzcard">
        <text x="27" y="18.5" fontSize="9" fill="#1b75bb" {...T} letterSpacing=".3">UZCARD</text>
      </Badge>
      <Badge label={cash} bg="transparent">
        <rect x=".5" y=".5" width={W - 1} height={H - 1} rx="5.5" fill="none" stroke="currentColor" strokeOpacity=".3" />
        <rect x="11" y="10" width="18" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="20" cy="15.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M33 13h9M33 18h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </Badge>
    </>
  );
}
