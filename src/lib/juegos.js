// Texto que describe cómo se puntúa un juego.
export function textoModo({ modo, objetivo }) {
  return modo === 'objetivo' ? `Objetivo ${objetivo} PV` : 'Acumulativo';
}

// Categorías del juego más las de las expansiones elegidas, sin repetir.
// "Otro" se deja siempre al final.
export function categoriasDePartida(juego, expansionIds = []) {
  if (!juego) return [];

  const base = juego.categorias;
  const extra = (juego.expansiones ?? [])
    .filter((expansion) => expansionIds.includes(expansion.id))
    .flatMap((expansion) => expansion.categorias ?? []);
  const unicas = new Map(
    [...base.filter((c) => c.id !== 'otro'), ...extra, ...base.filter((c) => c.id === 'otro')]
      .map((categoria) => [categoria.id, categoria])
  );

  return [...unicas.values()];
}

// Expansiones que se ofrecen para una edición, separadas en grandes y mini.
export function expansionesDeEdicion(expansiones, edicion) {
  const visibles = expansiones.filter(
    (expansion) => expansion.edicion === edicion || expansion.edicion === 'todas'
  );

  return {
    grandes: visibles.filter((expansion) => expansion.tipo === 'grande'),
    minis: visibles.filter((expansion) => expansion.tipo === 'mini'),
  };
}

// Nombres de las expansiones de una partida. Si las dos ediciones comparten
// nombre, a la nueva se le añade "(nueva)" para distinguirlas.
export function nombresExpansiones(juego, expansionIds = []) {
  const todas = juego?.expansiones ?? [];

  return todas
    .filter((expansion) => expansionIds.includes(expansion.id))
    .map(({ nombre, edicion }) => {
      const repetido = todas.filter((otra) => otra.nombre === nombre).length > 1;
      return repetido && edicion === 'nueva' ? `${nombre} (nueva)` : nombre;
    });
}

// Edición a la que obligan las expansiones marcadas, o null si valen para las dos.
export function edicionDeElegidas(expansiones, elegidas) {
  const conEdicion = expansiones.find(
    (expansion) => elegidas.includes(expansion.id) && expansion.edicion !== 'todas'
  );
  return conEdicion?.edicion ?? null;
}

// Categorías que ya tienen puntos y desaparecerían al dejar esas expansiones.
export function categoriasQueSePierden(juego, expansionIds, jugadas) {
  const quedan = new Set(categoriasDePartida(juego, expansionIds).map((c) => c.id));
  const todas = categoriasDePartida(juego, (juego?.expansiones ?? []).map((e) => e.id));
  const usadas = new Set(jugadas.map((jugada) => jugada.categoria));

  return todas.filter((c) => usadas.has(c.id) && !quedan.has(c.id)).map((c) => c.nombre);
}

// Filtra por nombre sin distinguir mayúsculas ni tildes.
export function buscarPorNombre(lista, texto) {
  const simple = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const buscado = simple(texto.trim());
  return lista.filter((elemento) => simple(elemento.nombre).includes(buscado));
}

// true si todas las categorías valen unos puntos fijos: no hace falta teclado.
export function tienenValorFijo(categorias) {
  return categorias.length > 0 && categorias.every((categoria) => categoria.valor !== undefined);
}

export function esCategoriaUnica(juego, expansionIds, categoriaId) {
  const categorias = categoriasDePartida(juego, expansionIds);
  return Boolean(categorias.find((categoria) => categoria.id === categoriaId)?.unico);
}

// Puntos con los que se gana, o null si el juego no va por objetivo. Una
// expansión puede subirlo (Navegantes).
export function objetivoDePartida(juego, expansionIds = []) {
  if (juego?.modo !== 'objetivo') return null;

  const deExpansiones = (juego.expansiones ?? [])
    .filter((expansion) => expansionIds.includes(expansion.id) && expansion.objetivo)
    .map((expansion) => expansion.objetivo);

  return Math.max(juego.objetivo, ...deExpansiones);
}

// Nombre de una categoría, o '' si la jugada no tiene.
export function nombreCategoria(categorias, id) {
  return categorias.find((categoria) => categoria.id === id)?.nombre ?? '';
}
