import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { buscarJuego } from '../games';
import { esCategoriaUnica } from '../lib/juegos';
import {
  anotarJugada,
  cambiarExpansiones,
  crearPartida,
  descartarPartida,
  deshacerUltimaJugada,
  finalizarPartida,
  obtenerPartidaEnCurso,
  pausarPartida,
  reanudarPartida,
} from './partidas';
import { pasarTurno, volverTurno } from './turnosPartida';

// "partida" es undefined mientras carga y null si no hay ninguna en curso.
export function usePartidaEnCurso() {
  const db = useSQLiteContext();
  const [partida, setPartida] = useState(undefined);

  const recargar = useCallback(async () => {
    setPartida(await obtenerPartidaEnCurso(db));
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      recargar();
    }, [recargar])
  );

  // Ejecuta una acción sobre la base de datos y vuelve a leer la partida.
  const ejecutar = async (accion, dato) => {
    await accion(db, dato);
    await recargar();
  };

  return {
    partida,
    crear: (datos) =>
      ejecutar(crearPartida, {
        ...datos,
        puntosIniciales: buscarJuego(datos.juegoId)?.puntosIniciales ?? 0,
      }),
    // Primero se pinta y luego se guarda, para no perder toques seguidos al marcar.
    ponerExpansiones: (expansiones) => {
      setPartida((actual) => ({ ...actual, expansiones }));
      return cambiarExpansiones(db, partida.id, expansiones);
    },
    anotar: (jugada) =>
      ejecutar(anotarJugada, {
        ...jugada,
        partidaId: partida.id,
        unico: esCategoriaUnica(
          buscarJuego(partida.juego_id),
          partida.expansiones,
          jugada.categoria
        ),
      }),
    pasarTurno: () => ejecutar(pasarTurno, partida.id),
    volverTurno: () => ejecutar(volverTurno, partida.id),
    pausar: () => ejecutar(pausarPartida, partida.id),
    reanudar: () => ejecutar(reanudarPartida, partida.id),
    descartar: () => ejecutar(descartarPartida, partida.id),
    deshacer: () => ejecutar(deshacerUltimaJugada, partida.id),
    finalizar: () => ejecutar(finalizarPartida, partida.id),
  };
}
