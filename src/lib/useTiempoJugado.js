import { useEffect, useState } from 'react';

import { formatearTiempo, tiempoJugado } from './cronometro';

// Milisegundos jugados, refrescados solos mientras la partida no esté en pausa.
export function useReloj(partida) {
  const [, setTic] = useState(0);
  const corriendo = Boolean(partida) && partida.reanudada_en !== null;

  useEffect(() => {
    if (!corriendo) return undefined;
    const intervalo = setInterval(() => setTic((tic) => tic + 1), 500);
    return () => clearInterval(intervalo);
  }, [corriendo]);

  return partida ? tiempoJugado(partida, Date.now()) : 0;
}

// Texto del cronómetro.
export function useTiempoJugado(partida) {
  const reloj = useReloj(partida);
  return partida ? formatearTiempo(reloj) : '';
}
