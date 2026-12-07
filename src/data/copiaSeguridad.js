import { SQL_JUEGOS_CON_PARTIDAS } from './misJuegos';

// Convierte la base de datos en un objeto para la copia, y al revés.

const VERSION_COPIA = 1;
// El orden importa: primero lo que otras tablas referencian.
const TABLAS = ['jugadores', 'partidas', 'partida_jugadores', 'jugadas', 'turnos', 'mis_juegos'];
// Tablas que no existen en las copias antiguas.
const OPCIONALES = ['turnos', 'mis_juegos'];

export async function exportarDatos(db) {
  const tablas = {};
  for (const tabla of TABLAS) {
    // Se incluyen las filas borradas: sus marcas también forman parte de los datos.
    tablas[tabla] = await db.getAllAsync(`SELECT * FROM ${tabla}`);
  }
  return { app: 'tanteo', version: VERSION_COPIA, fecha: Date.now(), tablas };
}

// Combina la copia con lo que haya: añade lo que falta y, si una fila existe en
// los dos sitios, se queda con la modificada más recientemente. No borra nada.
export async function importarDatos(db, copia) {
  validarCopia(copia);

  await db.withTransactionAsync(async () => {
    for (const tabla of TABLAS) {
      // Solo se usan columnas que existen en la tabla, nunca texto libre del archivo.
      const info = await db.getAllAsync(`PRAGMA table_info(${tabla})`);
      const existentes = info.map((columna) => columna.name);

      for (const fila of copia.tablas[tabla] ?? []) {
        const columnas = existentes.filter((columna) => columna in fila);
        const cambios = columnas
          .filter((columna) => columna !== 'id')
          .map((columna) => `${columna} = excluded.${columna}`);

        await db.runAsync(
          `INSERT INTO ${tabla} (${columnas.join(', ')})
           VALUES (${columnas.map(() => '?').join(', ')})
           ON CONFLICT(id) DO UPDATE SET ${cambios.join(', ')}
           WHERE excluded.actualizado_en > ${tabla}.actualizado_en`,
          columnas.map((columna) => fila[columna])
        );
      }
    }
    // Copia antigua: los juegos del inicio se deducen de sus partidas.
    if (!copia.tablas.mis_juegos) await db.execAsync(SQL_JUEGOS_CON_PARTIDAS);
  });
}

export function validarCopia(copia) {
  const completa = TABLAS.every(
    (tabla) =>
      Array.isArray(copia?.tablas?.[tabla]) ||
      (OPCIONALES.includes(tabla) && copia?.tablas?.[tabla] === undefined)
  );
  if (copia?.app !== 'tanteo' || !completa) {
    throw new Error('Esa carpeta no contiene una copia de Tanteo.');
  }
  if (copia.version > VERSION_COPIA) {
    throw new Error('La copia es de una versión más nueva de la app. Actualiza Tanteo.');
  }
}
