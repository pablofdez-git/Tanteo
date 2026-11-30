import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import AccesosInicio from '../src/components/AccesosInicio';
import BannerPartida from '../src/components/BannerPartida';
import BotonPrincipal from '../src/components/BotonPrincipal';
import TarjetaJuego from '../src/components/TarjetaJuego';
import VentanaJuegos from '../src/components/VentanaJuegos';
import { useMisJuegos } from '../src/data/useMisJuegos';
import { usePartidaEnCurso } from '../src/data/usePartidaEnCurso';
import { useRecuentoPartidas } from '../src/data/useRecuentoPartidas';
import { juegos } from '../src/games';
import { colors } from '../src/theme';

// Pantalla de inicio: Mis juegos.
export default function MisJuegos() {
  const { partida } = usePartidaEnCurso();
  const recuento = useRecuentoPartidas();
  const router = useRouter();
  const { ids, alternar } = useMisJuegos();
  const [eligiendo, setEligiendo] = useState(false);

  if (!ids) return null;

  const misJuegos = juegos.filter((juego) => ids.includes(juego.id));

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      {/* Además del botón de abajo, un "+" siempre a la vista en la cabecera. */}
      <Stack.Screen
        options={{ headerRight: () => <AccesosInicio onAnadir={() => setEligiendo(true)} /> }}
      />
      {partida && (
        <BannerPartida partida={partida} onPress={() => router.push('/partida/en-curso')} />
      )}
      {misJuegos.length === 0 && (
        <Text style={styles.vacio}>Aún no tienes juegos. Añade los que tengas en casa.</Text>
      )}
      <View style={styles.rejilla}>
        {misJuegos.map((juego) => (
          <TarjetaJuego key={juego.id} juego={juego} partidas={recuento[juego.id]} />
        ))}
      </View>
      <BotonPrincipal texto="Añadir juego" onPress={() => setEligiendo(true)} />
      {eligiendo && (
        <VentanaJuegos
          juegos={juegos}
          elegidos={ids}
          onAlternar={alternar}
          onCerrar={() => setEligiendo(false)}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 14, padding: 20 },
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  vacio: { color: colors.muted, fontSize: 15, textAlign: 'center', paddingVertical: 32 },
});
