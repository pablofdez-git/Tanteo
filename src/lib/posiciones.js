// Texto de la posición según los puntos. Los empatados comparten puesto.
export function textoPosicion(participante, participantes) {
  const porDelante = participantes.filter((otro) => otro.total > participante.total).length;
  const empatados = participantes.filter((otro) => otro.total === participante.total).length;
  const puesto = `${porDelante + 1}º`;

  return porDelante === 0 && empatados === 1 ? `${puesto} · lidera` : puesto;
}

// 8 -> "+8", -3 -> "-3"
export function conSigno(puntos) {
  return puntos > 0 ? `+${puntos}` : String(puntos);
}
