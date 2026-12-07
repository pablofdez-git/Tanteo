import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonBorrar from '../../src/components/BotonBorrar';
import DesgloseCategorias from '../../src/components/DesgloseCategorias';
import FilaClasificacion from '../../src/components/FilaClasificacion';
import FotoPartida from '../../src/components/FotoPartida';
import GraficaPartida from '../../src/components/GraficaPartida';
import PanelPuntuar from '../../src/components/PanelPuntuar';
import TiemposTurnos from '../../src/components/TiemposTurnos';
import { buscarJuego } from '../../src/games';
import { usePartida } from '../../src/data/usePartida';
import { clasificar } from '../../src/lib/clasificacion';
import { formatearTiempo } from '../../src/lib/cronometro';
import { formatearFecha, formatearHora } from '../../src/lib/fechas';
import { categoriasDePartida, nombresExpansiones } from '../../src/lib/juegos';
import { colors } from '../../src/theme';

// Detalle de una partida guardada.
export default function DetallePartida() {
  const { id } = useLocalSearchParams();
  const { partida, borrar, ponerFoto, corregir } = usePartida(id);
  const [corrigiendo, setCorrigiendo] = useState(null); // id del jugador
  const router = useRouter();
  const margenes = useSafeAreaInsets();

  if (!partida) return null;

  const elegido = partida.participantes.find((participante) => participante.id === corrigiendo);
  const categorias = categoriasDePartida(buscarJuego(partida.juego_id), partida.expansiones);
  const expansiones = nombresExpansiones(buscarJuego(partida.juego_id), partida.expansiones);
  // Sin ninguna jugada categorizada (Catan, partidas antiguas) no hay desglose.
  const hayDesglose = categorias.length > 0 && partida.jugadas.some((jugada) => jugada.categoria);

  const guardarCorreccion = async (puntos, categoria) => {
    await corregir(corrigiendo, puntos, categoria);
    setCorrigiendo(null);
  };

  const confirmarBorrar = () => {
    Alert.alert('Borrar partida', 'Dejará de aparecer en el historial. ¿Seguro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          await borrar();
          router.back();
        },
      },
    ]);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: formatearFecha(partida.fecha_inicio),
          headerRight: () => (
            <BotonBorrar etiqueta="Borrar partida" onPress={confirmarBorrar} />
          ),
        }}
      />
      <ScrollView
        style={styles.pantalla}
        contentContainerStyle={[styles.contenido, { paddingBottom: margenes.bottom + 16 }]}
      >
        <Text style={styles.detalle}>
          {buscarJuego(partida.juego_id)?.nombre} · {formatearHora(partida.fecha_inicio)} ·
          Duración {formatearTiempo(partida.duracion)}
        </Text>
        {expansiones.length > 0 && (
          <Text style={styles.detalle}>Expansiones: {expansiones.join(' · ')}</Text>
        )}
        <FotoPartida foto={partida.foto_uri} onCambiar={ponerFoto} />
        {clasificar(partida.participantes).map((participante) => (
          <FilaClasificacion
            key={participante.id}
            participante={participante}
            onPress={() => setCorrigiendo(participante.id)}
          />
        ))}
        <Text style={styles.detalle}>Toca un jugador para corregir sus puntos.</Text>
        {hayDesglose && (
          <DesgloseCategorias
            participantes={partida.participantes}
            jugadas={partida.jugadas}
            categorias={categorias}
          />
        )}
        {partida.turnos.length > 0 && (
          <TiemposTurnos participantes={partida.participantes} turnos={partida.turnos} />
        )}
        {partida.jugadas.length > 0 && (
          <GraficaPartida participantes={partida.participantes} jugadas={partida.jugadas} />
        )}
      </ScrollView>
      {elegido && (
        <PanelPuntuar
          participante={elegido}
          categorias={categorias}
          jugadas={partida.jugadas}
          onAnotar={guardarCorreccion}
          onCerrar={() => setCorrigiendo(null)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
  detalle: { color: colors.muted, fontSize: 15, textAlign: 'center' },
});
