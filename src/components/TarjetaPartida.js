import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { uriFoto } from '../data/fotos';
import { buscarJuego } from '../games';
import { clasificar } from '../lib/clasificacion';
import { formatearTiempo } from '../lib/cronometro';
import { formatearFecha, formatearHora } from '../lib/fechas';
import { nombresExpansiones } from '../lib/juegos';
import { colors } from '../theme';

// Resumen de una partida en el historial.
export default function TarjetaPartida({ partida, onPress }) {
  const clasificacion = clasificar(partida.participantes);
  const ganadores = clasificacion.filter((participante) => participante.ganador);
  const resto = clasificacion.filter((participante) => !participante.ganador);
  const expansiones = nombresExpansiones(buscarJuego(partida.juego_id), partida.expansiones);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.tarjeta, pressed && styles.pulsada]}
    >
      {partida.foto_uri ? (
        <Image source={{ uri: uriFoto(partida.foto_uri) }} style={styles.miniatura} />
      ) : (
        <View style={[styles.miniatura, styles.sinFoto]}>
          <Ionicons name="camera-outline" size={22} color={colors.muted} />
        </View>
      )}
      <View style={styles.datos}>
        <View style={styles.cabecera}>
          <Text style={styles.secundario}>
            {formatearFecha(partida.fecha_inicio)} · {formatearHora(partida.fecha_inicio)}
          </Text>
          <Text style={styles.secundario}>{formatearTiempo(partida.duracion)}</Text>
        </View>
        {ganadores.map((ganador) => (
          <View key={ganador.id} style={styles.ganador}>
            <Ionicons name="trophy" size={18} color={colors.accent} />
            <View style={[styles.punto, { backgroundColor: ganador.color }]} />
            <Text style={styles.nombre} numberOfLines={1}>
              {ganador.nombre}
            </Text>
            <Text style={styles.puntos}>{ganador.total}</Text>
          </View>
        ))}
        <View style={styles.resto}>
          {resto.map((participante) => (
            <View key={participante.id} style={styles.otro}>
              <View style={[styles.punto, { backgroundColor: participante.color }]} />
              <Text style={styles.secundario}>
                {participante.nombre} {participante.total}
              </Text>
            </View>
          ))}
        </View>
        {expansiones.length > 0 && (
          <Text style={styles.secundario} numberOfLines={2}>
            {expansiones.join(' · ')}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pulsada: { opacity: 0.6 },
  miniatura: { width: 80, height: 96, borderRadius: 12 },
  sinFoto: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface2 },
  datos: { flex: 1, gap: 8 },
  cabecera: { flexDirection: 'row', justifyContent: 'space-between' },
  secundario: { color: colors.muted, fontSize: 13 },
  ganador: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  punto: { width: 10, height: 10, borderRadius: 5 },
  nombre: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '600' },
  puntos: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
  resto: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  otro: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
