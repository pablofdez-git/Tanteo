const MESES = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
];

const dosCifras = (numero) => String(numero).padStart(2, '0');

// -> "11 oct 2026"
export function formatearFecha(milisegundos) {
  const fecha = new Date(milisegundos);
  return `${fecha.getDate()} ${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`;
}

// -> "21:48"
export function formatearHora(milisegundos) {
  const fecha = new Date(milisegundos);
  return `${dosCifras(fecha.getHours())}:${dosCifras(fecha.getMinutes())}`;
}
