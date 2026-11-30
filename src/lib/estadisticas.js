import { clasificar } from './clasificacion';

const media = (numeros) => numeros.reduce((suma, n) => suma + n, 0) / numeros.length;

// Calcula las estadísticas de una lista de partidas terminadas (al menos una).
export function calcularEstadisticas(partidas) {
  const duraciones = partidas.map((partida) => partida.duracion);
  const puntosGanadores = [];
  const jugadores = new Map(); // id -> { id, nombre, color, victorias }
  let record = null; // { puntos, nombre, fecha }

  for (const partida of partidas) {
    const clasificacion = clasificar(partida.participantes);
    puntosGanadores.push(clasificacion[0].total);

    for (const { id, nombre, color, total, ganador } of clasificacion) {
      const jugador = jugadores.get(id) ?? { id, nombre, color, victorias: 0 };
      // En un empate suman victoria todos los que quedan primeros.
      if (ganador) jugador.victorias += 1;
      jugadores.set(id, jugador);

      if (!record || total > record.puntos) {
        record = { puntos: total, nombre, fecha: partida.fecha_inicio };
      }
    }
  }

  return {
    partidas: partidas.length,
    primeraFecha: Math.min(...partidas.map((partida) => partida.fecha_inicio)),
    duracionMedia: media(duraciones),
    duracionMaxima: Math.max(...duraciones),
    record,
    mediaGanadora: Math.round(media(puntosGanadores)),
    victorias: [...jugadores.values()].sort(
      (a, b) => b.victorias - a.victorias || a.nombre.localeCompare(b.nombre)
    ),
  };
}
