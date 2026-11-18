export default function SinResultados({ onLimpiar }) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-secundario/60 bg-superficie/40 p-8 text-center">
      <p className="text-lg font-semibold">No encontramos carreras con esos filtros.</p>
      <p className="mt-1">Probá quitar alguno o ampliar el rango de duración.</p>
      <button
        type="button"
        onClick={onLimpiar}
        className="mt-4 rounded-lg bg-acento px-5 py-2 font-semibold text-fondo hover:bg-acento/85"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
