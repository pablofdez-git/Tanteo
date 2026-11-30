import { Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BotonAnadir from '../src/components/BotonAnadir';
import FormularioJugador from '../src/components/FormularioJugador';
import TarjetaJugador from '../src/components/TarjetaJugador';
import { useJugadores } from '../src/data/useJugadores';
import { siguienteColor } from '../src/lib/siguienteColor';
import { colors } from '../src/theme';

export default function Jugadores() {
  const { jugadores, anadir, editar, eliminar } = useJugadores();
  // null = formulario cerrado; { jugador } = abierto (sin jugador, es uno nuevo).
  const [formulario, setFormulario] = useState(null);
  const margenes = useSafeAreaInsets();

  const cerrar = () => setFormulario(null);

  const guardar = async (datos) => {
    if (formulario.jugador) await editar(formulario.jugador.id, datos);
    else await anadir(datos);
    cerrar();
  };

  const borrar = async () => {
    await eliminar(formulario.jugador.id);
    cerrar();
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <BotonAnadir etiqueta="Añadir jugador" onPress={() => setFormulario({})} />
          ),
        }}
      />
      <FlatList
        data={jugadores}
        keyExtractor={(jugador) => jugador.id}
        renderItem={({ item }) => (
          <TarjetaJugador jugador={item} onPress={() => setFormulario({ jugador: item })} />
        )}
        style={styles.pantalla}
        contentContainerStyle={[styles.lista, { paddingBottom: margenes.bottom + 16 }]}
        ListEmptyComponent={
          <Text style={styles.vacio}>Todavía no hay jugadores. Pulsa + para crear uno.</Text>
        }
      />
      {formulario && (
        <FormularioJugador
          jugador={formulario.jugador}
          colorInicial={siguienteColor(jugadores)}
          onGuardar={guardar}
          onEliminar={borrar}
          onCancelar={cerrar}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  lista: { gap: 10, paddingHorizontal: 20, paddingTop: 12 },
  vacio: { color: colors.muted, fontSize: 15, textAlign: 'center', marginTop: 40 },
});
