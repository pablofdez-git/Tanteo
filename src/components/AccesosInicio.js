import { StyleSheet, View } from 'react-native';

import BotonCabecera from './BotonCabecera';

// Botones de la cabecera del inicio: añadir juego, Jugadores y Ajustes.
export default function AccesosInicio({ onAnadir }) {
  return (
    <View style={styles.fila}>
      {onAnadir && <BotonCabecera icono="add" etiqueta="Añadir juego" onPress={onAnadir} />}
      <BotonCabecera icono="people-outline" etiqueta="Jugadores" ruta="/jugadores" />
      <BotonCabecera icono="settings-outline" etiqueta="Ajustes" ruta="/ajustes" />
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 8 },
});
