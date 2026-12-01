import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import { buscarJuego } from '../games';
import { esCategoriaUnica } from '../lib/juegos';
import { borrarFoto, guardarFoto } from './fotos';
import { cambiarFoto, corregirPuntos, descartarPartida, obtenerPartida } from './partidas';

// Una partida guardada. "partida" es undefined mientras carga y null si no existe.
export function usePartida(id) {
  const db = useSQLiteContext();
  const [partida, setPartida] = useState(undefined);

  const recargar = useCallback(async () => {
    setPartida(await obtenerPartida(db, id));
  }, [db, id]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  // Pone una foto nueva (o ninguna, con null) y borra el archivo de la anterior.
  const ponerFoto = async (uriTemporal) => {
    const anterior = partida.foto_uri;
    const nueva = uriTemporal ? await guardarFoto(uriTemporal) : null;

    await cambiarFoto(db, id, nueva);
    if (anterior) borrarFoto(anterior);
    await recargar();
  };

  const corregir = async (jugadorId, puntos, categoria) => {
    const juego = buscarJuego(partida.juego_id);
    const unico = esCategoriaUnica(juego, partida.expansiones, categoria);
    await corregirPuntos(db, { partidaId: id, jugadorId, puntos, categoria, unico });
    await recargar();
  };

  return { partida, ponerFoto, corregir, borrar: () => descartarPartida(db, id) };
}
