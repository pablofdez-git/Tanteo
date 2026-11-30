import * as ImagePicker from 'expo-image-picker';

const OPCIONES = { mediaTypes: ['images'], quality: 0.7 };

// Abre la cámara o la galería. Devuelve la uri elegida, o null si se cancela.
// Lanza un error si no hay permiso para usar la cámara.
export async function pedirFoto(origen) {
  if (origen === 'camara') {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) throw new Error('Activa el permiso de cámara en los ajustes del móvil.');
  }

  const abrir =
    origen === 'camara' ? ImagePicker.launchCameraAsync : ImagePicker.launchImageLibraryAsync;
  const resultado = await abrir(OPCIONES);

  return resultado.canceled ? null : resultado.assets[0].uri;
}
