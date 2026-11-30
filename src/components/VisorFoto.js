import { Image, Modal, Pressable, StyleSheet } from 'react-native';

import { colors } from '../theme';

// La foto a pantalla completa. Se cierra tocando en cualquier sitio.
export default function VisorFoto({ uri, onCerrar }) {
  return (
    <Modal animationType="fade" onRequestClose={onCerrar}>
      <Pressable style={styles.fondo} onPress={onCerrar} accessibilityLabel="Cerrar foto">
        <Image source={{ uri }} style={styles.foto} resizeMode="contain" />
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colors.bg },
  foto: { flex: 1, width: '100%' },
});
