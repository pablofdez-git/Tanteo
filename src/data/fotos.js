import { randomUUID } from 'expo-crypto';
import { Directory, File, Paths } from 'expo-file-system';

// Las fotos se guardan en la carpeta de documentos de la app. En la base de datos
// solo va el nombre del archivo, porque la ruta completa puede cambiar.
const carpeta = () => new Directory(Paths.document, 'fotos');

// Copia la foto temporal de la cámara y devuelve el nombre con el que queda.
export async function guardarFoto(uriTemporal) {
  carpeta().create({ idempotent: true, intermediates: true });

  const origen = new File(uriTemporal);
  const nombre = `${randomUUID()}${origen.extension || '.jpg'}`;
  await origen.copy(new File(carpeta(), nombre));

  return nombre;
}

export function uriFoto(nombre) {
  return new File(carpeta(), nombre).uri;
}

// Para la copia de seguridad: contenido de una foto, o null si no está.
export async function leerFoto(nombre) {
  const archivo = new File(carpeta(), nombre);
  return archivo.exists ? archivo.bytes() : null;
}

export async function escribirFoto(nombre, contenido) {
  // El nombre viene de un archivo externo: no puede apuntar a otra carpeta.
  if (!/^[\w-]+\.\w+$/.test(nombre)) return;
  carpeta().create({ idempotent: true, intermediates: true });

  const archivo = new File(carpeta(), nombre);
  if (archivo.exists) return;
  archivo.create();
  await archivo.write(contenido);
}

export function borrarFoto(nombre) {
  const archivo = new File(carpeta(), nombre);
  if (archivo.exists) archivo.delete();
}
