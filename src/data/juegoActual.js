import { createContext, useContext } from 'react';

// El layout de [juego] lee el id de la ruta una sola vez y lo comparte con sus
// pestañas, que al cambiar entre ellas pueden no recibirlo.
export const JuegoActual = createContext(null);

export function useJuegoActual() {
  return useContext(JuegoActual);
}
