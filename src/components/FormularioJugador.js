import { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../theme';
import BotonPrincipal from './BotonPrincipal';
import BotonTexto from './BotonTexto';
import SelectorColor from './SelectorColor';

// Ventana para crear o editar un jugador. Va arriba para que el teclado no la tape.
// Si recibe "jugador" edita ese; si no, crea uno nuevo.
export default function FormularioJugador({
  jugador,
  colorInicial,
  onGuardar,
  onEliminar,
  onCancelar,
}) {
  const [nombre, setNombre] = useState(jugador?.nombre ?? '');
  const [color, setColor] = useState(jugador?.color ?? colorInicial);
  const [guardando, setGuardando] = useState(false);

  const nombreLimpio = nombre.trim();

  const guardar = async () => {
    // "guardando" evita guardar dos veces al pulsar dos veces seguidas.
    if (!nombreLimpio || guardando) return;
    setGuardando(true);
    await onGuardar({ nombre: nombreLimpio, color });
  };

  const confirmarEliminar = () => {
    Alert.alert('Eliminar jugador', `¿Seguro que quieres eliminar a ${jugador.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: onEliminar },
    ]);
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={onCancelar}>
      <View style={styles.velo}>
        <View style={styles.panel}>
          <Text style={styles.titulo}>{jugador ? 'Editar jugador' : 'Nuevo jugador'}</Text>
          <TextInput
            value={nombre}
            onChangeText={setNombre}
            onSubmitEditing={guardar}
            placeholder="Nombre"
            placeholderTextColor={colors.muted}
            maxLength={20}
            autoFocus={!jugador}
            style={styles.campo}
          />
          <SelectorColor elegido={color} onElegir={setColor} />
          <BotonPrincipal texto="Guardar" onPress={guardar} desactivado={!nombreLimpio} />
          {jugador && (
            <BotonTexto texto="Eliminar jugador" onPress={confirmarEliminar} peligro />
          )}
          <BotonTexto texto="Cancelar" onPress={onCancelar} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  velo: { flex: 1, paddingTop: 70, paddingHorizontal: 20, backgroundColor: colors.velo },
  panel: {
    gap: 16,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  campo: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    color: colors.text,
    fontSize: 16,
  },
});
