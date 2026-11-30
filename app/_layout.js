import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';

import AccesosInicio from '../src/components/AccesosInicio';
import { iniciarBaseDatos } from '../src/data/baseDatos';
import { colors } from '../src/theme';

// Layout principal: apila las pantallas una encima de otra.
export default function RootLayout() {
  return (
    // Abre la base de datos y la comparte con todas las pantallas.
    <SQLiteProvider databaseName="tanteo.db" onInit={iniciarBaseDatos}>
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
        <Stack.Screen name="partida/en-curso" options={{ title: 'Partida en curso' }} />
        <Stack.Screen name="partida/resumen" options={{ title: 'Resumen' }} />
        <Stack.Screen name="partida/[id]" options={{ title: 'Partida' }} />
      </Stack>
    </SQLiteProvider>
  );
}
