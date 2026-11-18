"use client";

import { useEffect, useRef } from "react";
import {
  OPCIONES_DURACION,
  RUBROS,
  TIPOS,
  formatAnios,
} from "@/lib/filtrar";

const claseCampo =
  "w-full rounded-lg border border-texto/15 bg-white/90 px-3 py-2 text-texto shadow-sm placeholder:text-texto/50";

function Campo({ id, etiqueta, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm text-secundario/75">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

function Opciones({ id, valor, onChange, vacio, lista }) {
  return (
    <select id={id} value={valor} onChange={(e) => onChange(e.target.value)} className={claseCampo}>
      <option value="">{vacio}</option>
      {lista.map((x) => (
        <option key={x} value={x}>
          {x}
        </option>
      ))}
    </select>
  );
}

export default function Filtros({ filtros, universidades, modalidades, rangoInvalido, cantidadActivos, onCambiar }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(min-width: 640px)").matches && panelRef.current) {
      panelRef.current.open = true;
    }
  }, []);

  return (
    <details ref={panelRef} className="panel-filtros rounded-2xl p-4 sm:p-5">
      <summary className="flex cursor-pointer items-center gap-3 text-lg font-semibold text-texto">
        <span>Filtros</span>
        {cantidadActivos > 0 && (
          <span className="rounded-full bg-fondo px-2.5 py-0.5 text-xs font-semibold text-white">
            {cantidadActivos} activos
          </span>
        )}
      </summary>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-3">
          <Campo id="f-q" etiqueta="Buscar por nombre de la carrera">
            <input
              id="f-q"
              type="search"
              value={filtros.q}
              maxLength={100}
              placeholder="Por ejemplo: administración"
              onChange={(e) => onCambiar("q", e.target.value)}
              className={claseCampo}
            />
          </Campo>
        </div>

        <Campo id="f-rubro" etiqueta="Rubro">
          <Opciones id="f-rubro" valor={filtros.rubro} onChange={(v) => onCambiar("rubro", v)} vacio="Todos los rubros" lista={RUBROS} />
        </Campo>

        <Campo id="f-tipo" etiqueta="Tipo de carrera">
          <Opciones id="f-tipo" valor={filtros.tipo} onChange={(v) => onCambiar("tipo", v)} vacio="Todos los tipos" lista={TIPOS} />
        </Campo>

        <Campo id="f-uni" etiqueta="Universidad">
          <Opciones id="f-uni" valor={filtros.uni} onChange={(v) => onCambiar("uni", v)} vacio="Todas las universidades" lista={universidades} />
        </Campo>

        <Campo id="f-mod" etiqueta="Modalidad">
          <Opciones id="f-mod" valor={filtros.mod} onChange={(v) => onCambiar("mod", v)} vacio="Todas las modalidades" lista={modalidades} />
        </Campo>

        <Campo id="f-desde" etiqueta="Duración: desde">
          <select id="f-desde" value={filtros.desde} onChange={(e) => onCambiar("desde", e.target.value)} className={claseCampo}>
            <option value="">Sin mínimo</option>
            {OPCIONES_DURACION.map((n) => (
              <option key={n} value={String(n)}>
                {formatAnios(n)}
              </option>
            ))}
          </select>
        </Campo>

        <Campo id="f-hasta" etiqueta="Duración: hasta">
          <select id="f-hasta" value={filtros.hasta} onChange={(e) => onCambiar("hasta", e.target.value)} className={claseCampo}>
            <option value="">Sin máximo</option>
            {OPCIONES_DURACION.map((n) => (
              <option key={n} value={String(n)}>
                {formatAnios(n)}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      {rangoInvalido && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-error">
          El mínimo de duración no puede ser mayor que el máximo.
        </p>
      )}
    </details>
  );
}
