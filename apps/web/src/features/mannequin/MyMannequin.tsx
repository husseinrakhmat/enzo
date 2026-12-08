"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { Seg, Spark, css } from "@/features/looks/fx";
import type { Fit } from "@/features/profile/fit";
import { DEFAULTS, readKind, recommend, saveKind, type Age, type Gender } from "./body";
import { Mannequin, useTilt } from "./Mannequin";

/** Profil: "Mening manekenim" — o'lchov lentasi bilan jonli bog'langan maneken */
export function MyMannequin({ fit, setFit, t, locale }: { fit: Fit; setFit: (f: Fit) => void; t: Messages["mannequin"]; locale: Locale }) {
  const [kind, setKind] = useState<{ g: Gender; a: Age }>({ g: "f", a: "adult" });
  useEffect(() => { const id = requestAnimationFrame(() => setKind(readKind())); return () => cancelAnimationFrame(id); }, []);
  const stage = useTilt<HTMLDivElement>();
  const body = { ...kind, h: fit.h, c: fit.c, w: fit.w, p: fit.p };
  const rec = recommend(body);
  const dims = t.dims.split("|"), gs = t.g.split("|"), as = t.a.split("|");
  const pick = (g: Gender, a: Age) => {
    setKind({ g, a }); saveKind(g, a);
    setFit({ ...fit, ...DEFAULTS[g][a] });
  };
  return (
    <div className="my-mq">
      <div ref={stage} className="mqs-stage my-mq-stage">
        <Mannequin body={body} wear={[]} frame="fixed" delay={150} className="mx-auto h-[62svh] max-h-[620px]"
          pins={(["h", "c", "w", "p"] as const).map((k, i) => ({ label: dims[i], value: `${fit[k]} ${t.cm}` }))} />
      </div>
      <div className="mqs-stagger grid content-center gap-6">
        <p className="text-sm leading-relaxed text-ink-soft" style={css({ "--i": 0 })}>{t.pLead}</p>
        <div className="grid gap-2" style={css({ "--i": 1 })}>
          <span className="eyebrow">{t.gender}</span>
          <Seg label={t.gender} value={kind.g} options={(["f", "m"] as const).map((g, i) => ({ k: g, label: gs[i] }))} onChange={(g) => pick(g, kind.a)} />
        </div>
        <div className="grid gap-2" style={css({ "--i": 2 })}>
          <span className="eyebrow">{t.age}</span>
          <Seg label={t.age} value={kind.a} options={(["kid", "teen", "adult"] as const).map((a, i) => ({ k: a, label: as[i] }))} onChange={(a) => pick(kind.g, a)} />
        </div>
        <div className="my-mq-rec glass" style={css({ "--i": 3 })}>
          <small>{t.rec.replace(/\s*\{s\}.*/, "").replace(/:$/, "")}</small>
          <b key={rec}>{rec}</b>
        </div>
        <Link href={`/${locale}/catalog#ai-look`} className="lk-fab lk-fab-static" style={css({ "--i": 4 })}>
          <span className="lk-fab-in"><Spark />{t.pTry}</span>
        </Link>
      </div>
    </div>
  );
}
