import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { uriFoto } from '../data/fotos';
import { pedirFoto } from '../lib/pedirFoto';
import { colors } from '../theme';
import BotonTexto from './BotonTexto';
import VisorFoto from './VisorFoto';

// Foto del tablero: hacerla, elegirla, verla en grande o quitarla.
export default function FotoPartida({ foto, onCambiar }) {
  const [ampliada, setAmpliada] = useState(false);
  const ocupado = useRef(false);

  const elegir = async (origen) => {
    if (ocupado.current) return;
    ocupado.current = true;
    try {
      const uri = await pedirFoto(origen);
      if (uri) await onCambiar(uri);
    } catch (error) {
      Alert.alert('No se ha podido añadir la foto', error.message);
    } finally {
      ocupado.current = false;
    }
  };

  const confirmarQuitar = () => {
    Alert.alert('Quitar foto', '¿Seguro que quieres quitar la foto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: () => onCambiar(null) },
    ]);
  };

  return (
    <View style={styles.contenedor}>
      {foto ? (
        <Pressable onPress={() => setAmpliada(true)} accessibilityLabel="Ampliar foto">
          <Image source={{ uri: uriFoto(foto) }} style={styles.foto} />
        </Pressable>
      ) : (
        <Pressable
          onPress={() => elegir('camara')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.hueco, pressed && styles.pulsado]}
        >
          <Ionicons name="camera-outline" size={32} color={colors.accent} />
          <Text style={styles.texto}>Hacer foto del tablero</Text>
        </Pressable>
      )}
      <View style={styles.botones}>
        {foto && <BotonTexto texto="Hacer otra" onPress={() => elegir('camara')} />}
        <BotonTexto texto="Elegir de la galería" onPress={() => elegir('galeria')} />
        {foto && <BotonTexto texto="Quitar" onPress={confirmarQuitar} peligro />}
      </View>
      {ampliada && foto && <VisorFoto uri={uriFoto(foto)} onCerrar={() => setAmpliada(false)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 4 },
  foto: { width: '100%', height: 200, borderRadius: 16, backgroundColor: colors.surface },
  hueco: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pulsado: { opacity: 0.6 },
  texto: { color: colors.muted, fontSize: 14 },
  botones: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 20 },
});
