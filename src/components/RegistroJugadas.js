import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatearTiempo } from '../lib/cronometro';
import { nombreCategoria } from '../lib/juegos';
import { conSigno } from '../lib/posiciones';
import { colors } from '../theme';

// Lista de anotaciones (la más reciente arriba) con el botón de deshacer.
export default function RegistroJugadas({ jugadas, categorias, onDeshacer }) {
  const vacio = jugadas.length === 0;

  return (
    <View style={styles.registro}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>Registro</Text>
        <Pressable
          onPress={onDeshacer}
          disabled={vacio}
          accessibilityRole="button"
          style={({ pressed }) => [styles.deshacer, (pressed || vacio) && styles.apagado]}
        >
          <Ionicons name="arrow-undo-outline" size={16} color={colors.text} />
          <Text style={styles.textoDeshacer}>Deshacer</Text>
        </Pressable>
      </View>
      <View style={styles.tarjeta}>
        {vacio && <Text style={styles.sinJugadas}>Todavía no hay jugadas.</Text>}
        {jugadas.map((jugada) => (
          <View key={jugada.id} style={styles.fila}>
            <View style={[styles.punto, { backgroundColor: jugada.color }]} />
            <Text style={styles.nombre} numberOfLines={1}>
              {jugada.nombre}
            </Text>
            <Text style={styles.categoria}>
              {nombreCategoria(categorias, jugada.categoria)}
            </Text>
            <Text style={styles.puntos}>{conSigno(jugada.puntos)}</Text>
            <Text style={styles.tiempo}>
              {jugada.tiempo_juego === null ? '' : formatearTiempo(jugada.tiempo_juego)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  registro: { gap: 8 },
  cabecera: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titulo: { color: colors.text, fontSize: 16, fontWeight: '600' },
  deshacer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  apagado: { opacity: 0.4 },
  textoDeshacer: { color: colors.text, fontSize: 13, fontWeight: '600' },
  tarjeta: {
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  sinJugadas: { color: colors.muted, fontSize: 14, paddingVertical: 14 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 42 },
  punto: { width: 8, height: 8, borderRadius: 4 },
  nombre: { flex: 1, color: colors.text, fontSize: 14 },
  categoria: { color: colors.muted, fontSize: 13 },
  puntos: { color: colors.text, fontSize: 15, fontWeight: 'bold' },
  tiempo: {
    width: 62,
    textAlign: 'right',
    color: colors.muted,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
});
