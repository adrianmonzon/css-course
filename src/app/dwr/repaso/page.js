import RepasoPlayground from "@/components/playgrounds/RepasoPlayground";

export const metadata = { title: "Repaso Final — DWR" };

export default function RepasoPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Repaso Final Interactivo</h1>
      <p className="text-text-muted mb-8 text-sm">
        Playground interactivo que cubre los 10 temas del curso DWR — con controles en vivo, sliders,
        dropdowns y simuladores de viewport.
      </p>

      <RepasoPlayground />
    </div>
  );
}
