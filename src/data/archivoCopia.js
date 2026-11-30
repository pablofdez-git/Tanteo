import { Directory, File } from 'expo-file-system';

import { exportarDatos, importarDatos, validarCopia } from './copiaSeguridad';
import { escribirFoto, leerFoto } from './fotos';

const ARCHIVO_DATOS = 'datos.json';

// El usuario elige dónde; devuelve null si cancela el selector.
async function elegirCarpeta() {
  try {
    return await Directory.pickDirectoryAsync();
  } catch (error) {
    if (/cancel/i.test(error.message)) return null;
    throw error;
  }
}

const nombresDeFotos = (copia) =>
  copia.tablas.partidas.map((partida) => partida.foto_uri).filter(Boolean);

// Crea una carpeta nueva con los datos y las fotos. Devuelve su nombre y recuento.
export async function guardarCopia(db) {
  const destino = await elegirCarpeta();
  if (!destino) return null;

  const copia = await exportarDatos(db);
  const fecha = new Date(copia.fecha).toISOString().slice(0, 19).replace(/[T:]/g, '-');
  const carpeta = destino.createDirectory(`tanteo-copia-${fecha}`);

  let fotos = 0;
  for (const nombre of nombresDeFotos(copia)) {
    const contenido = await leerFoto(nombre);
    if (!contenido) continue;
    await carpeta.createFile(nombre, 'image/jpeg').write(contenido);
    fotos += 1;
  }

  // Los datos van al final: si existe datos.json, la copia está completa.
  await carpeta.createFile(ARCHIVO_DATOS, 'application/json').write(JSON.stringify(copia));

  return { nombre: `tanteo-copia-${fecha}`, fotos };
}

// El usuario elige la carpeta de una copia; devuelve null si cancela.
export async function restaurarCopia(db) {
  const carpeta = await elegirCarpeta();
  if (!carpeta) return null;

  const archivos = new Map(
    carpeta
      .list()
      .filter((elemento) => elemento instanceof File)
      .map((archivo) => [archivo.name, archivo])
  );
  const datos = archivos.get(ARCHIVO_DATOS);
  if (!datos) throw new Error('No hay datos.json. Elige la carpeta "tanteo-copia-…".');

  const copia = JSON.parse(await datos.text());
  validarCopia(copia);

  for (const nombre of nombresDeFotos(copia)) {
    const origen = archivos.get(nombre);
    if (origen) await escribirFoto(nombre, await origen.bytes());
  }
  await importarDatos(db, copia);

  return { partidas: copia.tablas.partidas.filter((partida) => !partida.borrado_en).length };
}
