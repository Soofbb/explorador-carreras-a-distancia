import { Suspense } from "react";
import carreras from "@/data/carreras.json";
import Explorador from "./components/Explorador";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <header className="mb-6 text-center">
  <h1 className="mx-auto max-w-[18ch] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
    Explorador de carreras Argentinas a distancia
  </h1>
  <p className="mx-auto mt-3 max-w-[60ch] text-lg">
    Filtrá por rubro, tipo de carrera, universidad y duración para
    encontrar la opción que más te convenga. Todas las carreras están disponibles en modalidad a distancia.
  </p>
</header>

      <Suspense fallback={<p>Cargando carreras…</p>}>
        <Explorador carreras={carreras} />
      </Suspense>

      <footer className="mt-12 border-t border-secundario/30 pt-4 text-sm text-center">
      Antes de decidir, confirmá siempre la información en el sitio oficial
      de cada universidad.
       <p className="mt-3 text-center text-xs text-secundario/70">
          Sofia L · 2026
        </p>
      </footer>
    </main>
  );
}

