import { Pressable, StyleSheet, Text, View } from 'react-native';

import { nombreCategoria } from '../lib/juegos';
import { conSigno } from '../lib/posiciones';
import { puntosEn } from '../lib/unicos';
import { colors } from '../theme';
import InsigniasUnicas from './InsigniasUnicas';

// Un jugador dentro de la partida. Al tocarlo se abre el panel de puntuar.
export default function TarjetaParticipante({
  participante,
  categorias,
  jugadas,
  posicion,
  onPress,
  children, // contenido extra, como el tiempo de sus turnos
}) {
  const { id, nombre, color, total, ultima, ultima_categoria } = participante;
  // Categorías únicas con icono que tiene ahora mismo.
  const insignias = categorias.filter(
    (categoria) => categoria.unico && categoria.icono && puntosEn(jugadas, id, categoria.id) > 0
  );

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[`Puntuar a ${nombre}, ${total} puntos`, ...insignias.map((c) => c.nombre)].join(', ')}
      style={({ pressed }) => [
        styles.tarjeta,
        { borderColor: color },
        pressed && styles.pulsada,
      ]}
    >
      <View style={styles.cabecera}>
        <View style={[styles.punto, { backgroundColor: color }]} />
        <Text style={styles.nombre} numberOfLines={1}>
          {nombre}
        </Text>
        <Text style={styles.detalle}>{posicion}</Text>
      </View>
      <View style={styles.marcador}>
        <Text style={styles.total}>{total}</Text>
        <InsigniasUnicas categorias={insignias} />
      </View>
      {children}
      <Text style={styles.detalle}>
        {ultima === null ? 'Sin jugadas' : `Última: ${conSigno(ultima)} ${nombreCategoria(categorias, ultima_categoria)}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    width: '48%',
    minHeight: 150,
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 18,
    borderWidth: 2,
    backgroundColor: colors.surface,
  },
  pulsada: { opacity: 0.6 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  punto: { width: 10, height: 10, borderRadius: 5 },
  nombre: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
  marcador: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  total: { color: colors.text, fontSize: 46, fontWeight: 'bold' },
  detalle: { color: colors.muted, fontSize: 12 },
});
