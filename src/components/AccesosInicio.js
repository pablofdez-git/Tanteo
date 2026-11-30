import { StyleSheet, View } from 'react-native';

import BotonCabecera from './BotonCabecera';

// Accesos a Jugadores y Ajustes desde la cabecera del inicio.
export default function AccesosInicio() {
  return (
    <View style={styles.fila}>
      <BotonCabecera icono="people-outline" etiqueta="Jugadores" ruta="/jugadores" />
      <BotonCabecera icono="settings-outline" etiqueta="Ajustes" ruta="/ajustes" />
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 8 },
});
