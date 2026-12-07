import { randomUUID } from 'expo-crypto';

import { tiempoJugado } from '../lib/cronometro';
import { siguienteJugador, turnoActual } from '../lib/turnos';

// Consultas de turnos. Del más reciente al más antiguo.
export function listarTurnos(db, partidaId) {
  return db.getAllAsync(
    `SELECT id, jugador_id, inicio, fin FROM turnos
     WHERE partida_id = ? AND borrado_en IS NULL
     ORDER BY creado_en DESC, rowid DESC`,
    [partidaId]
  );
}

async function relojDePartida(db, partidaId, ahora) {
  const partida = await db.getFirstAsync(
    'SELECT duracion, reanudada_en FROM partidas WHERE id = ?',
    [partidaId]
  );
  return tiempoJugado(partida, ahora);
}

// Cierra el turno que esté corriendo, si lo hay.
export async function cerrarTurno(db, partidaId) {
  const ahora = Date.now();
  const reloj = await relojDePartida(db, partidaId, ahora);
  await db.runAsync(
    `UPDATE turnos SET fin = ?, actualizado_en = ?
     WHERE partida_id = ? AND fin IS NULL AND borrado_en IS NULL`,
    [reloj, ahora, partidaId]
  );
}

// Cierra el turno actual y empieza el del siguiente jugador. Si todavía no
// había ninguno, empieza el primero.
export function pasarTurno(db, partidaId) {
  return db.withTransactionAsync(async () => {
    const participantes = await db.getAllAsync(
      `SELECT jugador_id AS id FROM partida_jugadores
       WHERE partida_id = ? AND borrado_en IS NULL ORDER BY orden`,
      [partidaId]
    );
    const actual = turnoActual(await listarTurnos(db, partidaId));
    await cerrarTurno(db, partidaId);

    const ahora = Date.now();
    await db.runAsync(
      `INSERT INTO turnos (id, partida_id, jugador_id, inicio, creado_en, actualizado_en)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        randomUUID(),
        partidaId,
        siguienteJugador(participantes, actual?.jugador_id),
        await relojDePartida(db, partidaId, ahora),
        ahora,
        ahora,
      ]
    );
  });
}

// Para un "siguiente" pulsado sin querer: se anula el turno actual y el anterior
// continúa como si no se hubiera cortado.
export function volverTurno(db, partidaId) {
  return db.withTransactionAsync(async () => {
    const [actual, anterior] = await listarTurnos(db, partidaId);
    if (!anterior) return;

    const ahora = Date.now();
    await db.runAsync('UPDATE turnos SET borrado_en = ?, actualizado_en = ? WHERE id = ?', [
      ahora,
      ahora,
      actual.id,
    ]);
    await db.runAsync('UPDATE turnos SET fin = NULL, actualizado_en = ? WHERE id = ?', [
      ahora,
      anterior.id,
    ]);
  });
}
