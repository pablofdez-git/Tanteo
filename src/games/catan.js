// Configuración de Catan (juego base, sin expansiones). El id de cada categoría
// se guarda en las jugadas: no lo cambies una vez haya partidas.
// "valor": puntos fijos que da la categoría; el panel los anota con un toque.
// "unico": solo lo puede tener un jugador a la vez (Carretera más larga, Gran ejército).
// "icono" (MaterialCommunityIcons): se ve en la tarjeta de quien la tiene.
// "objetivo": al llegar, la app avisa y ofrece finalizar la partida.
export default {
  id: 'catan',
  nombre: 'Catan',
  modo: 'objetivo',
  objetivo: 10,
  gana: 'mas',
  // Cada jugador empieza con sus dos poblados iniciales.
  puntosIniciales: 2,
  icono: 'hexagon',
  color: '#C0502E',
  colorIcono: '#FFF4EE',
  categorias: [
    { id: 'poblado', nombre: 'Poblado', valor: 1, color: '#B5835A' },
    { id: 'ciudad', nombre: 'Mejorar a ciudad', valor: 1, color: '#9AA3B5' },
    { id: 'carretera', nombre: 'Carretera más larga', valor: 2, unico: true, color: '#D9743F', icono: 'road-variant' },
    { id: 'ejercito', nombre: 'Gran ejército', valor: 2, unico: true, color: '#9B7BD4', icono: 'sword-cross' },
    { id: 'carta', nombre: 'Carta de PV', valor: 1, color: '#E0C25A' },
  ],
};
