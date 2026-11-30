import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import { actualizarJugador, borrarJugador, crearJugador, listarJugadores } from './jugadores';

// Da a las pantallas la lista de jugadores y las acciones sobre ella.
export function useJugadores() {
  const db = useSQLiteContext();
  const [jugadores, setJugadores] = useState([]);

  const recargar = useCallback(async () => {
    setJugadores(await listarJugadores(db));
  }, [db]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  const anadir = async (datos) => {
    await crearJugador(db, datos);
    await recargar();
  };

  const editar = async (id, datos) => {
    await actualizarJugador(db, id, datos);
    await recargar();
  };

  const eliminar = async (id) => {
    await borrarJugador(db, id);
    await recargar();
  };

  return { jugadores, anadir, editar, eliminar };
}
