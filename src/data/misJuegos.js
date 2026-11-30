// Juegos que el usuario ha añadido a su inicio. El id es el del juego.

// Añade los juegos que ya tengan partidas, sin recuperar los que se quitaron.
export const SQL_JUEGOS_CON_PARTIDAS = `
  INSERT OR IGNORE INTO mis_juegos (id, creado_en, actualizado_en)
  SELECT juego_id, MIN(creado_en), MIN(creado_en) FROM partidas
  WHERE borrado_en IS NULL
  GROUP BY juego_id;
`;

export async function listarMisJuegos(db) {
  const filas = await db.getAllAsync('SELECT id FROM mis_juegos WHERE borrado_en IS NULL');
  return filas.map((fila) => fila.id);
}

export function anadirMiJuego(db, juegoId) {
  const ahora = Date.now();
  // Si ya se había quitado, la fila existe: solo se recupera.
  return db.runAsync(
    `INSERT INTO mis_juegos (id, creado_en, actualizado_en) VALUES (?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET borrado_en = NULL, actualizado_en = excluded.actualizado_en`,
    [juegoId, ahora, ahora]
  );
}

// Solo lo oculta del inicio: sus partidas se conservan.
export function quitarMiJuego(db, juegoId) {
  const ahora = Date.now();
  return db.runAsync('UPDATE mis_juegos SET borrado_en = ?, actualizado_en = ? WHERE id = ?', [
    ahora,
    ahora,
    juegoId,
  ]);
}
