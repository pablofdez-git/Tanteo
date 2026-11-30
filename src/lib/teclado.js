const MAXIMO_CIFRAS = 4;

// Devuelve la cantidad (texto) que queda al pulsar una tecla.
export function pulsarTecla(cantidad, tecla) {
  if (tecla === 'borrar') return cantidad.slice(0, -1);
  if (tecla === 'limpiar') return '';
  if (cantidad.length >= MAXIMO_CIFRAS) return cantidad;
  // Sin ceros a la izquierda.
  return cantidad === '0' ? tecla : cantidad + tecla;
}
