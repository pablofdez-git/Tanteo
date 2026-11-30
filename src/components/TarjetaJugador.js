import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

// Fila de un jugador, identificado por su color. Al tocarla se edita.
export default function TarjetaJugador({ jugador, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Editar a ${jugador.nombre}`}
      style={({ pressed }) => [styles.tarjeta, pressed && styles.pulsada]}
    >
      <View style={[styles.avatar, { backgroundColor: jugador.color }]}>
        <Text style={styles.inicial}>{jugador.nombre.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.nombre}>{jugador.nombre}</Text>
      <Ionicons name="create-outline" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pulsada: { opacity: 0.6 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // El fondo oscuro de la app se lee bien sobre todos los colores de jugador.
  inicial: { color: colors.bg, fontSize: 20, fontWeight: 'bold' },
  nombre: { flex: 1, color: colors.text, fontSize: 17, fontWeight: '600' },
});
