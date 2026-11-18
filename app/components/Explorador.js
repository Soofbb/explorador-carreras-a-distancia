"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Filtros from "./Filtros";
import TarjetaCarrera from "./TarjetaCarrera";
import SinResultados from "./SinResultados";
import {
  FILTROS_VACIOS,
  ORDENES,
  aQueryString,
  filtrarYOrdenar,
  filtrosActivos,
  parseFiltros,
} from "@/lib/filtrar";

export default function Explorador({ carreras }) {
  const searchParams = useSearchParams();
  const [filtros, setFiltros] = useState(() => parseFiltros(searchParams));

  const universidades = useMemo(
    () => [...new Set(carreras.map((c) => c.universidad))].sort((a, b) => a.localeCompare(b, "es")),
    [carreras]
  );
  const modalidades = useMemo(
    () => [...new Set(carreras.map((c) => c.modalidad).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es")),
    [carreras]
  );

  // Refleja los filtros en la URL para poder compartir la búsqueda
  useEffect(() => {
    const qs = aQueryString(filtros);
    const destino = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", destino);
  }, [filtros]);

  const resultados = useMemo(() => filtrarYOrdenar(carreras, filtros), [carreras, filtros]);
  const activos = filtrosActivos(filtros);
  const rangoInvalido =
    filtros.desde !== "" && filtros.hasta !== "" && Number(filtros.desde) > Number(filtros.hasta);

  const cambiar = (clave, valor) => setFiltros((f) => ({ ...f, [clave]: valor }));
  const limpiar = () => setFiltros({ ...FILTROS_VACIOS });

  return (
    <>
      <Filtros
        filtros={filtros}
        universidades={universidades}
        modalidades={modalidades}
        rangoInvalido={rangoInvalido}
        cantidadActivos={activos.length}
        onCambiar={cambiar}
      />

      {activos.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Filtros activos">
          {activos.map((a) => (
            <li key={a.clave}>
              <button
                type="button"
                onClick={() => cambiar(a.clave, "")}
                className="inline-flex items-center gap-2 rounded-full bg-fondo px-3 py-1 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-acento"
                aria-label={`Quitar filtro: ${a.texto}`}
              >
                {a.texto}
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-lg" aria-live="polite">
          <strong className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-acento px-3 text-lg text-white shadow-sm">{resultados.length}</strong>{" "}
          {resultados.length === 1 ? "carrera" : "carreras"}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span>Ordenar</span>
            <select
              value={filtros.orden}
              onChange={(e) => cambiar("orden", e.target.value)}
              className="rounded-lg border border-texto/15 bg-white/90 px-3 py-2 text-texto shadow-sm"
            >
              {ORDENES.map((o) => (
                <option key={o.valor} value={o.valor}>
                  {o.texto}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={limpiar}
            className="rounded-lg border border-acento bg-white/70 px-4 py-2 font-semibold text-acento transition-colors hover:bg-acento/10"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {resultados.length === 0 ? (
        <SinResultados onLimpiar={limpiar} />
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {resultados.map((c) => (
            <li key={c.id} className="flex">
              <TarjetaCarrera carrera={c} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
