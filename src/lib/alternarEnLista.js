// Si el elemento está en la lista lo quita; si no, lo añade al final.
// Devuelve una lista nueva, sin modificar la original.
export function alternarEnLista(lista, elemento) {
  return lista.includes(elemento)
    ? lista.filter((otro) => otro !== elemento)
    : [...lista, elemento];
}
