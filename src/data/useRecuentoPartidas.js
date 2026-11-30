import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { contarPartidas } from './partidas';

// Cuántas partidas hay guardadas de cada juego.
export function useRecuentoPartidas() {
  const db = useSQLiteContext();
  const [recuento, setRecuento] = useState({});

  useFocusEffect(
    useCallback(() => {
      contarPartidas(db).then(setRecuento);
    }, [db])
  );

  return recuento;
}
