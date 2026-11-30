import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { expansionesDeEdicion } from '../lib/juegos';
import { colors } from '../theme';
import BotonPrincipal from './BotonPrincipal';
import SelectorEdicion from './SelectorEdicion';

// Pantalla completa para marcar las expansiones de una partida.
export default function VentanaExpansiones({
  expansiones,
  edicion,
  elegidas,
  onCambiarEdicion,
  onAlternar,
  onCerrar,
}) {
  const margenes = useSafeAreaInsets();
  const { grandes, minis } = expansionesDeEdicion(expansiones, edicion);
  // Los juegos sin dos ediciones no muestran el selector.
  const hayEdiciones = expansiones.some((expansion) => expansion.edicion === 'nueva');

  return (
    <Modal animationType="slide" onRequestClose={onCerrar}>
      <View
        style={[
          styles.pantalla,
          { paddingTop: margenes.top + 16, paddingBottom: margenes.bottom + 16 },
        ]}
      >
        <Text style={styles.titulo}>Expansiones</Text>
        {hayEdiciones && <SelectorEdicion edicion={edicion} onCambiar={onCambiarEdicion} />}
        <SectionList
          sections={[
            { title: 'Grandes', data: grandes },
            { title: 'Mini expansiones y promos', data: minis },
          ]}
          keyExtractor={(expansion) => expansion.id}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <Text style={styles.seccion}>{section.title}</Text>
          )}
          renderItem={({ item }) => {
            const marcada = elegidas.includes(item.id);
            return (
              <Pressable
                onPress={() => onAlternar(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: marcada }}
                style={styles.fila}
              >
                <Ionicons
                  name={marcada ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={marcada ? colors.accent : colors.muted}
                />
                <Text style={styles.nombre}>{item.nombre}</Text>
              </Pressable>
            );
          }}
        />
        <BotonPrincipal texto={`Listo (${elegidas.length})`} onPress={onCerrar} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, gap: 12, paddingHorizontal: 20, backgroundColor: colors.bg },
  titulo: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
  seccion: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  nombre: { flex: 1, color: colors.text, fontSize: 15 },
});
