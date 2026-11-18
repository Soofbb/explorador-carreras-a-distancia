import { formatAnios, formatFecha, urlSegura } from "@/lib/filtrar";

export default function TarjetaCarrera({ carrera }) {
  const c = carrera;
  const link = urlSegura(c.url_oficial);
  const fecha = formatFecha(c.fecha_verificacion);

 return (
  <article className="flex w-full flex-col gap-3 rounded-2xl bg-superficie p-5 text-center">
    <h2 className="min-h-[3.5rem] text-xl font-semibold leading-snug">
      {c.nombre}
    </h2>

    <p className="text-secundario">
      {c.universidad}
      {c.sede ? ` · ${c.sede}` : ""}
    </p>

    <ul className="flex flex-wrap justify-center gap-2 text-sm">
      <li className="rounded-full bg-acento px-3 py-1 font-semibold text-fondo">
        {c.tipo}
      </li>
      <li className="rounded-full border border-secundario/60 px-3 py-1">
        {c.rubro}
      </li>
      <li className="rounded-full border border-secundario/60 px-3 py-1">
        {c.modalidad}
      </li>
      <li className="rounded-full border border-secundario/60 px-3 py-1">
        Gestión {c.gestion?.toLowerCase()}
      </li>
    </ul>

    <p>
      Duración: <strong>{formatAnios(c.duracion_anios)}</strong>
    </p>

    <div className="mt-auto flex flex-col items-center gap-1 pt-2 text-sm">
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit font-semibold text-acento underline underline-offset-4 hover:text-acento/80"
        >
          Ver sitio oficial (se abre en una pestaña nueva)
        </a>
      ) : (
        <span className="text-secundario">Sitio oficial sin confirmar</span>
      )}
      <span className="text-secundario">
        {fecha ? `Verificado el ${fecha}` : "Sin verificar"}
      </span>
    </div>
  </article>
);
}