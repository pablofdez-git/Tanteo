import { ScrollView, StyleSheet } from 'react-native';

import TarjetaJuego from '../src/components/TarjetaJuego';
import { juegosPrueba } from '../src/data/juegosPrueba';
import { colors } from '../src/theme';

// Pantalla de inicio: Mis juegos.
export default function MisJuegos() {
  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.rejilla}>
      {juegosPrueba.map((juego) => (
        <TarjetaJuego key={juego.id} juego={juego} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  rejilla: { flexDirection: 'row', gap: 10, padding: 20 },
});
