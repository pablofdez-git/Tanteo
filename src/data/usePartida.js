import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';

import { obtenerPartida } from './partidas';

// Una partida guardada. undefined mientras carga y null si no existe.
export function usePartida(id) {
  const db = useSQLiteContext();
  const [partida, setPartida] = useState(undefined);

  useEffect(() => {
    obtenerPartida(db, id).then(setPartida);
  }, [db, id]);

  return partida;
}
