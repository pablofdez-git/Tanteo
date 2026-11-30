import { useEffect, useState } from 'react';

import { formatearTiempo, tiempoJugado } from './cronometro';

// Texto del cronómetro, que se refresca solo mientras la partida no esté en pausa.
export function useTiempoJugado(partida) {
  const [, setTic] = useState(0);
  const corriendo = Boolean(partida) && partida.reanudada_en !== null;

  useEffect(() => {
    if (!corriendo) return undefined;
    const intervalo = setInterval(() => setTic((tic) => tic + 1), 500);
    return () => clearInterval(intervalo);
  }, [corriendo]);

  return partida ? formatearTiempo(tiempoJugado(partida, Date.now())) : '';
}
