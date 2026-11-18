import { formatAnios, formatFecha, urlSegura } from "@/lib/filtrar";

export default function TarjetaCarrera({ carrera }) {
  const c = carrera;
  const link = urlSegura(c.url_oficial);
  const fecha = formatFecha(c.fecha_verificacion);

  return (
    <article className="card-carrera flex w-full flex-col gap-2 rounded-2xl p-4 text-center sm:gap-3 sm:p-5">
      <h2 className="text-lg font-semibold leading-snug sm:text-xl">{c.nombre}</h2>

      <p className="text-sm text-secundario/75 sm:text-base">
        {c.universidad}
        {c.sede ? ` · ${c.sede}` : ""}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <ul className="flex flex-wrap justify-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
        <li className="inline-flex items-center rounded-full border border-[#071B2B]/10 bg-[#98DED9] px-2.5 py-1 font-semibold text-[#071B2B] sm:px-3">
  {c.tipo}
</li>
          <li className="rounded-full border border-secundario/25 px-2.5 py-1 sm:px-3">{c.rubro}</li>
          <li className="rounded-full border border-secundario/25 px-2.5 py-1 sm:px-3">{c.modalidad}</li>
          <li className="rounded-full border border-secundario/25 px-2.5 py-1 sm:px-3">Gestión {c.gestion?.toLowerCase()}</li>
        </ul>
        <p className="whitespace-nowrap text-sm">
          Duración: <strong>{formatAnios(c.duracion_anios)}</strong>
        </p>
      </div>

      <div className="mt-1 flex flex-col items-center gap-1 pt-1 text-sm sm:mt-auto sm:pt-2">
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="link-oficial w-fit font-semibold text-acento underline underline-offset-4 hover:text-texto"
          >
            Sitio oficial <span className="flecha-link" aria-hidden="true">↗</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        ) : (
          <span className="text-secundario/75">Sitio oficial sin confirmar</span>
        )}
        <span className="text-secundario/70">
          {fecha ? `Verificado el ${fecha}` : "Sin verificar"}
        </span>
      </div>
    </article>
  );
}
