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

// Nombre de una categoría, o '' si la jugada no tiene.
export function nombreCategoria(categorias, id) {
  return categorias.find((categoria) => categoria.id === id)?.nombre ?? '';
}
