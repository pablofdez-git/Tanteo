import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { anadirMiJuego, listarMisJuegos, quitarMiJuego } from './misJuegos';

// "ids" es undefined mientras carga.
export function useMisJuegos() {
  const db = useSQLiteContext();
  const [ids, setIds] = useState(undefined);

  useFocusEffect(
    useCallback(() => {
      listarMisJuegos(db).then(setIds);
    }, [db])
  );

  const alternar = async (juegoId) => {
    const cambiar = ids.includes(juegoId) ? quitarMiJuego : anadirMiJuego;
    await cambiar(db, juegoId);
    setIds(await listarMisJuegos(db));
  };

  return { ids, alternar };
}
