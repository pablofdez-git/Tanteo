import { randomUUID } from 'expo-crypto';

import { clasificar } from '../lib/clasificacion';
import { tiempoJugado } from '../lib/cronometro';
import { cerrarTurno, listarTurnos } from './turnosPartida';

// Consultas de partidas. Solo puede haber una en curso a la vez.

export async function crearPartida(
  db,
  { juegoId, jugadorIds, expansiones = [], puntosIniciales = 0, medirTurnos = false }
) {
  const partidaId = randomUUID();
  const ahora = Date.now();

  // Transacción: o se guarda todo (partida y jugadores) o no se guarda nada.
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO partidas
         (id, juego_id, expansiones, medir_turnos, fecha_inicio, reanudada_en,
          creado_en, actualizado_en)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        partidaId,
        juegoId,
        JSON.stringify(expansiones),
        medirTurnos ? 1 : 0,
        ahora,
        ahora,
        ahora,
        ahora,
      ]
    );

    for (const [indice, jugadorId] of jugadorIds.entries()) {
      await db.runAsync(
        `INSERT INTO partida_jugadores
           (id, partida_id, jugador_id, orden, total, creado_en, actualizado_en)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [randomUUID(), partidaId, jugadorId, indice + 1, puntosIniciales, ahora, ahora]
      );
    }
  });

  return partidaId;
}

export function cambiarExpansiones(db, id, expansiones) {
  return db.runAsync('UPDATE partidas SET expansiones = ?, actualizado_en = ? WHERE id = ?', [
    JSON.stringify(expansiones),
    Date.now(),
    id,
  ]);
}

// Devuelve la partida sin terminar con sus participantes, o null si no hay.
export async function obtenerPartidaEnCurso(db) {
  const partida = await db.getFirstAsync(
    `SELECT id, juego_id, expansiones, medir_turnos, duracion, reanudada_en FROM partidas
     WHERE estado = 'en_curso' AND borrado_en IS NULL
     ORDER BY creado_en DESC`
  );
  if (!partida) return null;

  const participantes = await listarParticipantes(db, partida.id);
  const jugadas = await listarJugadas(db, partida.id);
  const turnos = await listarTurnos(db, partida.id);

  return {
    ...partida,
    expansiones: JSON.parse(partida.expansiones),
    participantes,
    jugadas,
    turnos,
  };
}

// Devuelve una partida concreta (también terminada), o null si no existe.
export async function obtenerPartida(db, id) {
  const partida = await db.getFirstAsync(
    `SELECT id, juego_id, expansiones, medir_turnos, fecha_inicio, duracion, foto_uri
     FROM partidas WHERE id = ? AND borrado_en IS NULL`,
    [id]
  );
  if (!partida) return null;

  const participantes = await listarParticipantes(db, id);
  const jugadas = await listarJugadas(db, id);
  const turnos = await listarTurnos(db, id);

  return {
    ...partida,
    expansiones: JSON.parse(partida.expansiones),
    participantes,
    jugadas,
    turnos,
  };
}

// Partidas terminadas de un juego, de la más reciente a la más antigua.
export async function listarPartidasTerminadas(db, juegoId) {
  const partidas = await db.getAllAsync(
    `SELECT id, juego_id, expansiones, fecha_inicio, duracion, foto_uri FROM partidas
     WHERE juego_id = ? AND estado = 'terminada' AND borrado_en IS NULL
     ORDER BY fecha_inicio DESC`,
    [juegoId]
  );

  return Promise.all(
    partidas.map(async (partida) => ({
      ...partida,
      expansiones: JSON.parse(partida.expansiones),
      participantes: await listarParticipantes(db, partida.id),
      turnos: await listarTurnos(db, partida.id),
    }))
  );
}

// Número de partidas terminadas de cada juego: { carcassonne: 3, catan: 1 }
export async function contarPartidas(db) {
  const filas = await db.getAllAsync(
    `SELECT juego_id, COUNT(*) AS total FROM partidas
     WHERE estado = 'terminada' AND borrado_en IS NULL
     GROUP BY juego_id`
  );
  return Object.fromEntries(filas.map((fila) => [fila.juego_id, fila.total]));
}

// No se filtran los jugadores borrados: siguen formando parte de la partida.
function listarParticipantes(db, partidaId) {
  return db.getAllAsync(
    `SELECT j.id, j.nombre, j.color, pj.orden, pj.total, pj.posicion, pj.ganador,
       (SELECT puntos FROM jugadas
        WHERE partida_id = pj.partida_id AND jugador_id = pj.jugador_id
          AND borrado_en IS NULL
        ORDER BY momento DESC, rowid DESC LIMIT 1) AS ultima,
       (SELECT categoria FROM jugadas
        WHERE partida_id = pj.partida_id AND jugador_id = pj.jugador_id
          AND borrado_en IS NULL
        ORDER BY momento DESC, rowid DESC LIMIT 1) AS ultima_categoria
     FROM partida_jugadores pj
     JOIN jugadores j ON j.id = pj.jugador_id
     WHERE pj.partida_id = ? AND pj.borrado_en IS NULL
     ORDER BY pj.orden`,
    [partidaId]
  );
}

// De la más reciente a la más antigua.
function listarJugadas(db, partidaId) {
  return db.getAllAsync(
    `SELECT jg.id, jg.jugador_id, jg.categoria, jg.puntos, jg.tiempo_juego, j.nombre, j.color
     FROM jugadas jg
     JOIN jugadores j ON j.id = jg.jugador_id
     WHERE jg.partida_id = ? AND jg.borrado_en IS NULL
     ORDER BY jg.momento DESC, jg.rowid DESC`,
    [partidaId]
  );
}

// Guarda la anotación y actualiza el total del jugador a la vez.
export function anotarJugada(db, jugada) {
  return db.withTransactionAsync(() => insertarJugada(db, jugada));
}

// Corrige los puntos de una partida terminada: es una anotación más, y después
// se recalculan las posiciones y quién ganó.
export function corregirPuntos(db, jugada) {
  return db.withTransactionAsync(async () => {
    await insertarJugada(db, jugada);
    await guardarClasificacion(db, jugada.partidaId);
  });
}

// Debe llamarse dentro de una transacción. Si la categoría es única, antes se le
// quita a quien la tuviera. Las dos jugadas llevan el mismo "momento".
async function insertarJugada(db, { unico = false, ...jugada }) {
  const ahora = Date.now();

  if (unico && jugada.puntos > 0) {
    const anteriores = await db.getAllAsync(
      `SELECT jugador_id, SUM(puntos) AS puntos FROM jugadas
       WHERE partida_id = ? AND categoria = ? AND jugador_id <> ? AND borrado_en IS NULL
       GROUP BY jugador_id HAVING SUM(puntos) > 0`,
      [jugada.partidaId, jugada.categoria, jugada.jugadorId]
    );
    for (const anterior of anteriores) {
      const quitar = { ...jugada, jugadorId: anterior.jugador_id, puntos: -anterior.puntos };
      await guardarJugada(db, quitar, ahora);
    }
  }
  await guardarJugada(db, jugada, ahora);
}

async function guardarJugada(db, { partidaId, jugadorId, puntos, categoria = null }, ahora) {
  const partida = await db.getFirstAsync(
    'SELECT duracion, reanudada_en FROM partidas WHERE id = ?',
    [partidaId]
  );
  await db.runAsync(
    `INSERT INTO jugadas
       (id, partida_id, jugador_id, categoria, puntos, momento, tiempo_juego,
        creado_en, actualizado_en)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      randomUUID(),
      partidaId,
      jugadorId,
      categoria,
      puntos,
      ahora,
      tiempoJugado(partida, ahora),
      ahora,
      ahora,
    ]
  );
  await db.runAsync(
    `UPDATE partida_jugadores SET total = total + ?, actualizado_en = ?
     WHERE partida_id = ? AND jugador_id = ?`,
    [puntos, ahora, partidaId, jugadorId]
  );
}

async function guardarClasificacion(db, partidaId) {
  const ahora = Date.now();
  const participantes = await listarParticipantes(db, partidaId);

  for (const { id, posicion, ganador } of clasificar(participantes)) {
    await db.runAsync(
      `UPDATE partida_jugadores SET posicion = ?, ganador = ?, actualizado_en = ?
       WHERE partida_id = ? AND jugador_id = ?`,
      [posicion, ganador ? 1 : 0, ahora, partidaId, id]
    );
  }
}

// Anula la última anotación (la marca como borrada) y corrige los totales. Si
// fue un traspaso de una categoría única, se anulan sus dos jugadas a la vez.
export function deshacerUltimaJugada(db, partidaId) {
  const ahora = Date.now();

  return db.withTransactionAsync(async () => {
    const jugadas = await db.getAllAsync(
      `SELECT id, jugador_id, puntos FROM jugadas
       WHERE partida_id = ? AND borrado_en IS NULL AND momento =
         (SELECT MAX(momento) FROM jugadas WHERE partida_id = ? AND borrado_en IS NULL)`,
      [partidaId, partidaId]
    );

    for (const jugada of jugadas) {
      await db.runAsync('UPDATE jugadas SET borrado_en = ?, actualizado_en = ? WHERE id = ?', [
        ahora,
        ahora,
        jugada.id,
      ]);
      await db.runAsync(
        `UPDATE partida_jugadores SET total = total - ?, actualizado_en = ?
         WHERE partida_id = ? AND jugador_id = ?`,
        [jugada.puntos, ahora, partidaId, jugada.jugador_id]
      );
    }
  });
}
// Para el cronómetro, marca la partida como terminada y guarda el resultado.
export function finalizarPartida(db, partidaId) {
  const ahora = Date.now();

  return db.withTransactionAsync(async () => {
    await pausarPartida(db, partidaId);
    await cerrarTurno(db, partidaId);
    await guardarClasificacion(db, partidaId);

    await db.runAsync(
      "UPDATE partidas SET estado = 'terminada', actualizado_en = ? WHERE id = ?",
      [ahora, partidaId]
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

// "foto" es el nombre del archivo, o null para quitarla.
export function cambiarFoto(db, id, foto) {
  return db.runAsync('UPDATE partidas SET foto_uri = ?, actualizado_en = ? WHERE id = ?', [
    foto,
    Date.now(),
    id,
  ]);
}

// Sirve para descartar la partida en curso y para borrar una del historial.
export function descartarPartida(db, id) {
  const ahora = Date.now();
  return db.runAsync(
    'UPDATE partidas SET borrado_en = ?, actualizado_en = ? WHERE id = ?',
    [ahora, ahora, id]
  );
}
