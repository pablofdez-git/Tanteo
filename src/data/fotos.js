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

export function borrarFoto(nombre) {
  const archivo = new File(carpeta(), nombre);
  if (archivo.exists) archivo.delete();
}
