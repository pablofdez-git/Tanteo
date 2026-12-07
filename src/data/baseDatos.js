import { SQL_JUEGOS_CON_PARTIDAS } from './misJuegos';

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

  if (version < 2) {
    // El cronómetro se guarda como tiempo acumulado (duracion) más el momento
    // desde el que está corriendo (reanudada_en, vacío si está en pausa).
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS partidas (
        id TEXT PRIMARY KEY NOT NULL,
        juego_id TEXT NOT NULL,
        expansiones TEXT NOT NULL DEFAULT '[]',
        fecha_inicio INTEGER NOT NULL,
        duracion INTEGER NOT NULL DEFAULT 0,
        reanudada_en INTEGER,
        foto_uri TEXT,
        estado TEXT NOT NULL DEFAULT 'en_curso',
        notas TEXT,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      CREATE TABLE IF NOT EXISTS partida_jugadores (
        id TEXT PRIMARY KEY NOT NULL,
        partida_id TEXT NOT NULL REFERENCES partidas(id),
        jugador_id TEXT NOT NULL REFERENCES jugadores(id),
        orden INTEGER NOT NULL,
        total INTEGER NOT NULL DEFAULT 0,
        posicion INTEGER,
        ganador INTEGER NOT NULL DEFAULT 0,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      PRAGMA user_version = 2;
    `);
  }

  if (version < 3) {
    // Cada anotación es una fila: de aquí salen la última jugada, el deshacer,
    // el desglose y la gráfica. "categoria" se usará con los juegos (fase 3).
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS jugadas (
        id TEXT PRIMARY KEY NOT NULL,
        partida_id TEXT NOT NULL REFERENCES partidas(id),
        jugador_id TEXT NOT NULL REFERENCES jugadores(id),
        categoria TEXT,
        puntos INTEGER NOT NULL,
        momento INTEGER NOT NULL,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      PRAGMA user_version = 3;
    `);
  }

  if (version < 4) {
    // Lo que marcaba el cronómetro al anotar (vacío en las jugadas antiguas).
    await db.execAsync(`
      ALTER TABLE jugadas ADD COLUMN tiempo_juego INTEGER;
      PRAGMA user_version = 4;
    `);
  }

  if (version < 5) {
    // Juegos del inicio. Quien ya tuviera partidas conserva esos juegos.
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS mis_juegos (
        id TEXT PRIMARY KEY NOT NULL,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      ${SQL_JUEGOS_CON_PARTIDAS}
      PRAGMA user_version = 5;
    `);
  }

  if (version < 6) {
    // Turnos: una fila por turno. "inicio" y "fin" son lo que marcaba el
    // cronómetro de la partida (así las pausas no cuentan). "fin" vacío = en curso.
    await db.execAsync(`
      ALTER TABLE partidas ADD COLUMN medir_turnos INTEGER NOT NULL DEFAULT 0;
      CREATE TABLE IF NOT EXISTS turnos (
        id TEXT PRIMARY KEY NOT NULL,
        partida_id TEXT NOT NULL REFERENCES partidas(id),
        jugador_id TEXT NOT NULL REFERENCES jugadores(id),
        inicio INTEGER NOT NULL,
        fin INTEGER,
        creado_en INTEGER NOT NULL,
        actualizado_en INTEGER NOT NULL,
        borrado_en INTEGER
      );
      PRAGMA user_version = 6;
    `);
  }
}
