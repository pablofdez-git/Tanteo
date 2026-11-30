import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { listarPartidasTerminadas } from './partidas';

// Historial de un juego. undefined mientras carga.
export function useHistorial(juegoId) {
  const db = useSQLiteContext();
  const [partidas, setPartidas] = useState(undefined);

  useFocusEffect(
    useCallback(() => {
      listarPartidasTerminadas(db, juegoId).then(setPartidas);
    }, [db, juegoId])
  );

  return partidas;
}
