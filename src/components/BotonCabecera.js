import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '../theme';

// Botón redondo de la cabecera que lleva a otra pantalla.
export default function BotonCabecera({ icono, etiqueta, ruta }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(ruta)}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
    >
      <Ionicons name={icono} size={22} color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  pulsado: { opacity: 0.6 },
});
