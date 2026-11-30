// Prepara las tablas al abrir la app.
// user_version guarda en qué versión está la base de datos del móvil: así,
// al añadir tablas más adelante, no se pierden los datos que ya haya.
export async function iniciarBaseDatos(db) {
  const { user_version: version } = await db.getFirstAsync('PRAGMA user_version');

  if (version < 1) {
    // Fechas en milisegundos. borrado_en vacío significa "no borrado":
    // las filas se marcan en vez de eliminarse para poder sincronizarlas.
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS jugadores (
        id TEXT PRIMARY KEY NOT NULL,
        nombre TEXT NOT NULL,
        color TEXT NOT NULL,
        avatar TEXT,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      PRAGMA user_version = 1;
    `);
  }
}
