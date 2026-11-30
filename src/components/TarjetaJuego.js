import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { textoModo } from '../lib/juegos';
import { colors } from '../theme';
import IconoJuego from './IconoJuego';

// Tarjeta de un juego en la pantalla de inicio.
export default function TarjetaJuego({ juego, partidas = 0 }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/${juego.id}`)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.tarjeta, pressed && styles.pulsada]}
    >
      <View style={[styles.icono, { backgroundColor: juego.color }]}>
        <IconoJuego nombre={juego.icono} size={30} color={juego.colorIcono} />
      </View>
      <Text style={styles.nombre}>{juego.nombre}</Text>
      <Text style={styles.modo}>{textoModo(juego)}</Text>
      <Text style={styles.info}>
        {partidas === 0 ? 'Sin partidas aún' : `${partidas} ${partidas === 1 ? 'partida' : 'partidas'}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    width: '48.5%',
    minHeight: 196,
    gap: 8,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pulsada: { opacity: 0.6 },
  icono: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nombre: { color: colors.text, fontSize: 18, fontWeight: '600' },
  modo: {
    alignSelf: 'flex-start',
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.surface2,
    color: colors.muted,
    fontSize: 11,
  },
  info: { marginTop: 'auto', color: colors.muted, fontSize: 12 },
});
