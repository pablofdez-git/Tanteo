// Texto que describe cómo se puntúa un juego.
export function textoModo({ modo, objetivo }) {
  return modo === 'objetivo' ? `Objetivo ${objetivo} PV` : 'Acumulativo';
}

// Nombre de una categoría, o '' si la jugada no tiene.
export function nombreCategoria(categorias, id) {
  return categorias.find((categoria) => categoria.id === id)?.nombre ?? '';
}
