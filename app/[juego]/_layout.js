import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { buscarJuego } from '../../src/data/buscarJuego';
import { JuegoActual } from '../../src/data/juegoActual';
import { colors } from '../../src/theme';

// Pestañas del juego elegido. El id llega en la ruta: /carcassonne, /catan…
export default function JuegoLayout() {
  const { juego } = useLocalSearchParams();
  const datos = buscarJuego(juego);

  return (
    <JuegoActual.Provider value={juego}>
      {/* Pone el nombre del juego en la cabecera del Stack principal */}
      <Stack.Screen options={{ title: datos?.nombre ?? 'Juego' }} />
      <Tabs
        screenOptions={{
          // La cabecera ya la pone el Stack, con su flecha para volver.
          headerShown: false,
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
          sceneStyle: { backgroundColor: colors.bg },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Partidas',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="jugar"
          options={{
            title: 'Jugar',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="play-circle-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="estadisticas"
          options={{
            title: 'Estadísticas',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="stats-chart-outline" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </JuegoActual.Provider>
  );
}
