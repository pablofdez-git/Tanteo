import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import BotonPrincipal from '../src/components/BotonPrincipal';
import BotonTexto from '../src/components/BotonTexto';
import { guardarCopia, restaurarCopia } from '../src/data/archivoCopia';
import { colors } from '../src/theme';

// Ajustes. De momento solo la copia de seguridad.
export default function Ajustes() {
  const db = useSQLiteContext();
  const [ocupado, setOcupado] = useState(false);

  // Ejecuta guardar o restaurar y avisa del resultado.
  const ejecutar = async (accion, mensaje) => {
    if (ocupado) return;
    setOcupado(true);
    try {
      const resultado = await accion(db);
      if (resultado) Alert.alert('Hecho', mensaje(resultado));
    } catch (error) {
      Alert.alert('No se ha podido completar', error.message);
    } finally {
      setOcupado(false);
    }
  };

  const guardar = () =>
    ejecutar(
      guardarCopia,
      ({ nombre, fotos }) => `Copia guardada en la carpeta "${nombre}" (${fotos} fotos).`
    );

  const restaurar = () =>
    ejecutar(restaurarCopia, ({ partidas }) => `Copia restaurada (${partidas} partidas).`);

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Copia de seguridad</Text>
        <Text style={styles.texto}>
          Guarda tus jugadores, partidas y fotos en una carpeta del móvil. Para no perderla si
          cambias de móvil, súbela después a Drive o pásala al ordenador.
        </Text>
        <BotonPrincipal
          texto={ocupado ? 'Un momento…' : 'Guardar copia'}
          onPress={guardar}
          desactivado={ocupado}
        />
        <Text style={styles.texto}>
          Al restaurar, elige la carpeta "tanteo-copia-…". Se añade lo que falte, sin borrar nada.
        </Text>
        <BotonTexto texto="Restaurar una copia" onPress={restaurar} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { padding: 20 },
  tarjeta: {
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 18, fontWeight: '600' },
  texto: { color: colors.muted, fontSize: 14, lineHeight: 20 },
});
