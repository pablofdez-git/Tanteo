import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { alternarEnLista } from '../lib/alternarEnLista';
import { edicionDeElegidas } from '../lib/juegos';
import { colors } from '../theme';
import VentanaExpansiones from './VentanaExpansiones';

// Resumen de las expansiones elegidas; al tocarlo se abre la lista completa.
export default function ElegirExpansiones({ expansiones, elegidas, onCambiar }) {
  const [abierta, setAbierta] = useState(false);
  const [preferida, setPreferida] = useState('antigua');
  // Si hay grandes marcadas (p. ej. al repetir partida), mandan ellas.
  const edicion = edicionDeElegidas(expansiones, elegidas) ?? preferida;

  // Al cambiar de edición se desmarcan las grandes de la otra.
  const cambiarEdicion = (nueva) => {
    setPreferida(nueva);
    onCambiar(
      elegidas.filter((id) => {
        const expansion = expansiones.find((otra) => otra.id === id);
        return expansion?.edicion === nueva || expansion?.edicion === 'todas';
      })
    );
  };

  const nombres = expansiones
    .filter((expansion) => elegidas.includes(expansion.id))
    .map((expansion) => expansion.nombre);

  return (
    <View>
      <Pressable
        onPress={() => setAbierta(true)}
        accessibilityRole="button"
        style={({ pressed }) => [styles.tarjeta, pressed && styles.pulsada]}
      >
        <View style={styles.textos}>
          <Text style={styles.titulo}>Expansiones</Text>
          <Text style={styles.detalle}>
            {nombres.length === 0 ? 'Solo el juego base' : nombres.join(', ')}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Pressable>
      {abierta && (
        <VentanaExpansiones
          expansiones={expansiones}
          edicion={edicion}
          elegidas={elegidas}
          onCambiarEdicion={cambiarEdicion}
          onAlternar={(id) => onCambiar(alternarEnLista(elegidas, id))}
          onCerrar={() => setAbierta(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pulsada: { opacity: 0.6 },
  textos: { flex: 1, gap: 2 },
  titulo: { color: colors.text, fontSize: 15, fontWeight: '600' },
  detalle: { color: colors.muted, fontSize: 13 },
});
