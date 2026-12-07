import { Kit } from "./Kit";

export const metadata = { title: "ENZO UI kit", robots: { index: false } };

export default function UiKitPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-14">
      <h1 className="display text-center text-5xl">ENZO / KIT</h1>
      <p className="eyebrow mt-4 mb-12 text-center tracking-[0.5em] text-ink-soft">Interface study</p>
      <Kit />
    </main>
  );
}
