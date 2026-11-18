// Lógica de filtros, orden y URL. Funciones puras, sin dependencias.

export const RUBROS = [
  "Económicas",
  "Sociales",
  "Humanidades",
  "Exactas y Naturales",
  "Ingeniería y Tecnología",
  "Salud",
  "Artes y Diseño",
  "Educación",
  "Derecho",
];
export const TIPOS = ["Tecnicatura", "Licenciatura", "Profesorado", "Otro título"];
export const MODALIDADES = ["A distancia"];
export const ORDENES = [
  { valor: "nombre", texto: "Nombre (A–Z)" },
  { valor: "duracion-asc", texto: "Duración: menor a mayor" },
  { valor: "duracion-desc", texto: "Duración: mayor a menor" },
];

export const DURACION_MIN = 1;
export const DURACION_MAX = 5;
// Opciones para el rango de duración: 1, 1.5, 2 ... 5 años
export const OPCIONES_DURACION = Array.from(
  { length: (DURACION_MAX - DURACION_MIN) * 2 + 1 },
  (_, i) => DURACION_MIN + i / 2
);

export const FILTROS_VACIOS = {
  q: "",
  rubro: "",
  tipo: "",
  uni: "",
  mod: "",
  desde: "",
  hasta: "",
  orden: "nombre",
};

export function formatAnios(n) {
  if (n === null || n === undefined) return "Sin confirmar";
  return n === 1 ? "1 año" : `${String(n).replace(".", ",")} años`;
}

function normalizar(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Los parámetros de la URL se tratan como NO confiables: se validan siempre.
export function parseFiltros(searchParams) {
  const texto = (clave) => (searchParams.get(clave) ?? "").trim().slice(0, 100);
  const deLista = (clave, lista) => {
    const v = texto(clave);
    return lista.includes(v) ? v : "";
  };
  const anios = (clave) => {
    const bruto = searchParams.get(clave);
    if (bruto === null || bruto.trim() === "") return "";
    const n = Number(bruto);
    return Number.isFinite(n) && n >= DURACION_MIN && n <= DURACION_MAX
      ? String(n)
      : "";
  };
  return {
    q: texto("q"),
    rubro: deLista("rubro", RUBROS),
    tipo: deLista("tipo", TIPOS),
    uni: texto("uni"),
    mod: deLista("mod", MODALIDADES),
    desde: anios("desde"),
    hasta: anios("hasta"),
    orden: deLista(
      "orden",
      ORDENES.map((o) => o.valor)
    ) || "nombre",
  };
}

export function aQueryString(filtros) {
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor === "" || valor === FILTROS_VACIOS[clave]) continue;
    params.set(clave, valor);
  }
  return params.toString();
}

export function filtrarYOrdenar(carreras, f) {
  const q = normalizar(f.q);
  const desde = f.desde === "" ? null : Number(f.desde);
  const hasta = f.hasta === "" ? null : Number(f.hasta);

  const resultado = carreras.filter((c) => {
    if (q && !normalizar(c.nombre).includes(q)) return false;
    if (f.rubro && c.rubro !== f.rubro) return false;
    if (f.tipo && c.tipo !== f.tipo) return false;
    if (f.uni && c.universidad !== f.uni) return false;
    if (f.mod && c.modalidad !== f.mod) return false;
    if (desde !== null || hasta !== null) {
      // Si no se conoce la duración, no puede cumplir un rango
      if (c.duracion_anios === null || c.duracion_anios === undefined) return false;
      if (desde !== null && c.duracion_anios < desde) return false;
      if (hasta !== null && c.duracion_anios > hasta) return false;
    }
    return true;
  });

  const porNombre = (a, b) => a.nombre.localeCompare(b.nombre, "es");
  const dur = (c) => c.duracion_anios ?? null;
  resultado.sort((a, b) => {
    if (f.orden === "duracion-asc" || f.orden === "duracion-desc") {
      const da = dur(a);
      const db = dur(b);
      if (da === null && db === null) return porNombre(a, b);
      if (da === null) return 1; // sin dato, siempre al final
      if (db === null) return -1;
      if (da !== db) return f.orden === "duracion-asc" ? da - db : db - da;
    }
    return porNombre(a, b);
  });
  return resultado;
}

// Lista de filtros activos para mostrar como botones que se pueden quitar
export function filtrosActivos(f) {
  const lista = [];
  if (f.q) lista.push({ clave: "q", texto: `Nombre: “${f.q}”` });
  if (f.rubro) lista.push({ clave: "rubro", texto: f.rubro });
  if (f.tipo) lista.push({ clave: "tipo", texto: f.tipo });
  if (f.uni) lista.push({ clave: "uni", texto: f.uni });
  if (f.mod) lista.push({ clave: "mod", texto: f.mod });
  if (f.desde) lista.push({ clave: "desde", texto: `Desde ${formatAnios(Number(f.desde))}` });
  if (f.hasta) lista.push({ clave: "hasta", texto: `Hasta ${formatAnios(Number(f.hasta))}` });
  return lista;
}

// Solo se aceptan links http(s); evita esquemas peligrosos como javascript:
export function urlSegura(valor) {
  if (!valor) return null;
  try {
    const url = new URL(valor);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function formatFecha(valor) {
  if (!valor) return null;
  const fecha = new Date(`${valor}T00:00:00`);
  return Number.isNaN(fecha.getTime()) ? null : fecha.toLocaleDateString("es-AR");
}
