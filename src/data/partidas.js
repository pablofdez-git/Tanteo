import { randomUUID } from 'expo-crypto';

// Consultas de partidas. Solo puede haber una en curso a la vez.

export async function crearPartida(db, { juegoId, jugadorIds }) {
  const partidaId = randomUUID();
  const ahora = Date.now();

  // Transacción: o se guarda todo (partida y jugadores) o no se guarda nada.
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO partidas
         (id, juego_id, fecha_inicio, reanudada_en, creado_en, actualizado_en)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [partidaId, juegoId, ahora, ahora, ahora, ahora]
    );

    for (const [indice, jugadorId] of jugadorIds.entries()) {
      await db.runAsync(
        `INSERT INTO partida_jugadores
           (id, partida_id, jugador_id, orden, creado_en, actualizado_en)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [randomUUID(), partidaId, jugadorId, indice + 1, ahora, ahora]
      );
    }
  });

  return partidaId;
}

// Devuelve la partida sin terminar con sus participantes, o null si no hay.
export async function obtenerPartidaEnCurso(db) {
  const partida = await db.getFirstAsync(
    `SELECT id, juego_id, duracion, reanudada_en FROM partidas
     WHERE estado = 'en_curso' AND borrado_en IS NULL
     ORDER BY creado_en DESC`
  );
  if (!partida) return null;

  // No se filtran los jugadores borrados: siguen formando parte de la partida.
  const participantes = await db.getAllAsync(
    `SELECT j.id, j.nombre, j.color, pj.orden, pj.total,
       (SELECT puntos FROM jugadas
        WHERE partida_id = pj.partida_id AND jugador_id = pj.jugador_id
          AND borrado_en IS NULL
        ORDER BY momento DESC, rowid DESC LIMIT 1) AS ultima
     FROM partida_jugadores pj
     JOIN jugadores j ON j.id = pj.jugador_id
     WHERE pj.partida_id = ? AND pj.borrado_en IS NULL
     ORDER BY pj.orden`,
    [partida.id]
  );

  return { ...partida, participantes };
}

// Guarda la anotación y actualiza el total del jugador a la vez.
export function anotarJugada(db, { partidaId, jugadorId, puntos }) {
  const ahora = Date.now();

  return db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO jugadas
         (id, partida_id, jugador_id, puntos, momento, creado_en, actualizado_en)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [randomUUID(), partidaId, jugadorId, puntos, ahora, ahora, ahora]
    );
    await db.runAsync(
      `UPDATE partida_jugadores SET total = total + ?, actualizado_en = ?
       WHERE partida_id = ? AND jugador_id = ?`,
      [puntos, ahora, partidaId, jugadorId]
    );
  });
}

export function pausarPartida(db, id) {
  const ahora = Date.now();
  return db.runAsync(
    `UPDATE partidas
     SET duracion = duracion + (? - reanudada_en), reanudada_en = NULL, actualizado_en = ?
     WHERE id = ? AND reanudada_en IS NOT NULL`,
    [ahora, ahora, id]
  );
}

export function reanudarPartida(db, id) {
  const ahora = Date.now();
  return db.runAsync(
    `UPDATE partidas SET reanudada_en = ?, actualizado_en = ?
     WHERE id = ? AND reanudada_en IS NULL`,
    [ahora, ahora, id]
  );
}

export function descartarPartida(db, id) {
  const ahora = Date.now();
  return db.runAsync(
    'UPDATE partidas SET borrado_en = ?, actualizado_en = ? WHERE id = ?',
    [ahora, ahora, id]
  );
}
