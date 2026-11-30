import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import BannerPartida from '../src/components/BannerPartida';
import TarjetaJuego from '../src/components/TarjetaJuego';
import { juegosPrueba } from '../src/data/juegosPrueba';
import { usePartidaEnCurso } from '../src/data/usePartidaEnCurso';
import { useRecuentoPartidas } from '../src/data/useRecuentoPartidas';
import { colors } from '../src/theme';

// Pantalla de inicio: Mis juegos.
export default function MisJuegos() {
  const { partida } = usePartidaEnCurso();
  const recuento = useRecuentoPartidas();
  const router = useRouter();

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      {partida && (
        <BannerPartida partida={partida} onPress={() => router.push('/partida/en-curso')} />
      )}
      <View style={styles.rejilla}>
        {juegosPrueba.map((juego) => (
          <TarjetaJuego key={juego.id} juego={juego} partidas={recuento[juego.id]} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 14, padding: 20 },
  rejilla: { flexDirection: 'row', gap: 10 },
});
