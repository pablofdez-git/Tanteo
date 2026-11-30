// Milisegundos jugados: lo acumulado más lo que lleva corriendo ahora.
export function tiempoJugado({ duracion, reanudada_en }, ahora) {
  if (reanudada_en === null) return duracion;
  return duracion + Math.max(0, ahora - reanudada_en);
}

// 3725000 -> "01:02:05"
export function formatearTiempo(milisegundos) {
  const segundos = Math.floor(milisegundos / 1000);
  return [Math.floor(segundos / 3600), Math.floor(segundos / 60) % 60, segundos % 60]
    .map((parte) => String(parte).padStart(2, '0'))
    .join(':');
}
