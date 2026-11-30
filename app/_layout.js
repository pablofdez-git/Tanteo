import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AccesosInicio from '../src/components/AccesosInicio';
import { colors } from '../src/theme';

// Layout principal: apila las pantallas una encima de otra.
export default function RootLayout() {
  return (
    <>
      {/* Iconos del móvil (hora, batería) en claro sobre fondo oscuro */}
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'Mis juegos', headerRight: () => <AccesosInicio /> }}
        />
        <Stack.Screen name="jugadores" options={{ title: 'Jugadores' }} />
        <Stack.Screen name="ajustes" options={{ title: 'Ajustes' }} />
      </Stack>
    </>
  );
}
