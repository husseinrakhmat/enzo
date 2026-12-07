"use client";
import { useState } from "react";
import { Button, Card, Checkbox, Eyebrow, Progress, SearchInput, Segmented, Toast, Toggle } from "@/components/ui";

const swatches = [["Sage", "#6B7F6E"], ["Moss", "#A7B8A7"], ["Mist", "#D9E1D9"], ["Ivory", "#F4EFE8"], ["Sand", "#C9BDAF"]];

export function Kit() {
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);
  const [tab, setTab] = useState<"home" | "catalog" | "profile">("home");
  const [toast, setToast] = useState(true);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card><Eyebrow index="01">Ranglar</Eyebrow>
        <div className="mt-6 flex justify-between">{swatches.map(([n, c]) => (
          <div key={n} className="text-center"><div className="size-14 rounded-full shadow-soft" style={{ background: c }} /><p className="mt-2 text-sm">{n}</p><p className="text-[11px] text-ink-soft">{c}</p></div>
        ))}</div>
      </Card>
      <Card><Eyebrow index="02">Shrift</Eyebrow>
        <div className="mt-4 flex items-center gap-8"><span className="text-8xl font-normal">Aa</span>
          <div className="border-l border-line pl-6 text-[15px] leading-7"><p className="font-medium">Inter</p><p className="font-light text-ink-soft">Light</p><p className="text-ink-soft">Regular</p><p className="font-medium">Medium</p><p className="font-semibold">Semibold</p></div></div>
      </Card>
      <Card><Eyebrow index="03">Tugmalar</Eyebrow>
        <div className="mt-6 flex gap-4"><Button>Xarid qilish →</Button><Button variant="secondary">Batafsil</Button></div>
      </Card>
      <Card><Eyebrow index="04">Qidiruv</Eyebrow>
        <SearchInput className="mt-6" placeholder="Kiyim qidirish..." action={<span className="text-ink-soft">⚙︎</span>} />
      </Card>
      <Card><Eyebrow index="05">Tanlash</Eyebrow>
        <div className="mt-6 grid grid-cols-2 gap-4"><Toggle checked={on} onChange={setOn} label="Yoqilgan" /><Checkbox defaultChecked label="Belgilangan" /><Toggle checked={off} onChange={setOff} label={"O'chirilgan"} /><Checkbox label="Belgilanmagan" /></div>
      </Card>
      <Card><Eyebrow index="06">Progress</Eyebrow><div className="mt-8"><Progress value={72} /></div></Card>
      <Card><Eyebrow index="07">Xabarnoma</Eyebrow>
        <div className="mt-6">{toast ? <Toast title="Tayyor!" text="O'zgarishlar saqlandi." onClose={() => setToast(false)} /> : <Button variant="secondary" onClick={() => setToast(true)}>{"Qayta ko'rsatish"}</Button>}</div>
      </Card>
      <Card><Eyebrow index="08">Tablar</Eyebrow>
        <div className="mt-6"><Segmented value={tab} onChange={setTab} items={[{ value: "home", label: "Bosh" }, { value: "catalog", label: "Katalog" }, { value: "profile", label: "Profil" }]} /></div>
      </Card>
    </div>
  );
}
