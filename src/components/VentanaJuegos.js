import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme';
import BotonPrincipal from './BotonPrincipal';
import IconoJuego from './IconoJuego';

// Pantalla completa para marcar los juegos que tienes.
export default function VentanaJuegos({ juegos, elegidos, onAlternar, onCerrar }) {
  const margenes = useSafeAreaInsets();

  return (
    <Modal animationType="slide" onRequestClose={onCerrar}>
      <View
        style={[
          styles.pantalla,
          { paddingTop: margenes.top + 16, paddingBottom: margenes.bottom + 16 },
        ]}
      >
        <Text style={styles.titulo}>Añadir juegos</Text>
        <Text style={styles.ayuda}>
          Marca los que tengas. Si desmarcas uno, sus partidas no se borran.
        </Text>
        <ScrollView contentContainerStyle={styles.lista}>
          {juegos.map((juego) => {
            const marcado = elegidos.includes(juego.id);
            return (
              <Pressable
                key={juego.id}
                onPress={() => onAlternar(juego.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: marcado }}
                style={styles.fila}
              >
                <View style={[styles.icono, { backgroundColor: juego.color }]}>
                  <IconoJuego nombre={juego.icono} size={26} color={juego.colorIcono} />
                </View>
                <Text style={styles.nombre}>{juego.nombre}</Text>
                <Ionicons
                  name={marcado ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={marcado ? colors.accent : colors.muted}
                />
              </Pressable>
            );
          })}
        </ScrollView>
        <BotonPrincipal texto="Listo" onPress={onCerrar} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, gap: 12, paddingHorizontal: 20, backgroundColor: colors.bg },
  titulo: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
  ayuda: { color: colors.muted, fontSize: 14 },
  lista: { gap: 10 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  icono: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nombre: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '600' },
});
