// Ordena de más a menos puntos. Los empatados comparten posición y, si es la
// primera, todos ellos ganan. En la fase 3 habrá juegos donde gana quien menos.
export function clasificar(participantes) {
  return [...participantes]
    .sort((a, b) => b.total - a.total)
    .map((participante) => {
      const posicion =
        1 + participantes.filter((otro) => otro.total > participante.total).length;
      return { ...participante, posicion, ganador: posicion === 1 };
    });
}
