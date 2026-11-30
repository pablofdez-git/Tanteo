import { randomUUID } from 'expo-crypto';

// Consultas de la tabla jugadores. Los "?" evitan inyección SQL.

export function listarJugadores(db) {
  return db.getAllAsync(
    'SELECT id, nombre, color, avatar FROM jugadores WHERE borrado_en IS NULL ORDER BY creado_en'
  );
}

export function crearJugador(db, { nombre, color }) {
  const ahora = Date.now();
  return db.runAsync(
    'INSERT INTO jugadores (id, nombre, color, creado_en, actualizado_en) VALUES (?, ?, ?, ?, ?)',
    [randomUUID(), nombre, color, ahora, ahora]
  );
}

export function actualizarJugador(db, id, { nombre, color }) {
  return db.runAsync(
    'UPDATE jugadores SET nombre = ?, color = ?, actualizado_en = ? WHERE id = ?',
    [nombre, color, Date.now(), id]
  );
}

// No borra la fila: la marca, para poder sincronizar el borrado más adelante
// y para que las partidas antiguas sigan sabiendo quién jugó.
export function borrarJugador(db, id) {
  const ahora = Date.now();
  return db.runAsync(
    'UPDATE jugadores SET borrado_en = ?, actualizado_en = ? WHERE id = ?',
    [ahora, ahora, id]
  );
}
