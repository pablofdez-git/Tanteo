import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import BotonPrincipal from '../../src/components/BotonPrincipal';
import BotonTexto from '../../src/components/BotonTexto';
import ChipJugador from '../../src/components/ChipJugador';
import { useJugadores } from '../../src/data/useJugadores';
import { alternarEnLista } from '../../src/lib/alternarEnLista';
import { colors } from '../../src/theme';

// Nueva partida: se eligen los jugadores en orden de turno.
export default function Jugar() {
  const { juego } = useLocalSearchParams();
  const router = useRouter();
  const { jugadores } = useJugadores();
  const [elegidos, setElegidos] = useState([]); // ids, en orden de turno

  // Descarta los que se hayan eliminado después de elegirlos.
  const turnos = elegidos.filter((id) => jugadores.some((jugador) => jugador.id === id));

  const empezar = () => {
    router.push({
      pathname: '/partida/en-curso',
      params: { juego, jugadores: turnos.join(',') },
    });
  };

  return (
    <View style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>¿Quién juega?</Text>
        <Text style={styles.ayuda}>Tócalos en orden de turno.</Text>
        <View style={styles.chips}>
          {jugadores.map((jugador) => (
            <ChipJugador
              key={jugador.id}
              jugador={jugador}
              turno={turnos.indexOf(jugador.id) + 1}
              onPress={() => setElegidos(alternarEnLista(turnos, jugador.id))}
            />
          ))}
        </View>
        <BotonTexto texto="Gestionar jugadores" onPress={() => router.push('/jugadores')} />
      </ScrollView>
      <BotonPrincipal texto="Empezar" onPress={empezar} desactivado={turnos.length < 2} />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 20, gap: 12, backgroundColor: colors.bg },
  contenido: { gap: 12 },
  titulo: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  ayuda: { color: colors.muted, fontSize: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
