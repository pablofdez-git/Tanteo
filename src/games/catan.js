// Configuración de Catan (juego base, sin expansiones). El id de cada categoría
// se guarda en las jugadas: no lo cambies una vez haya partidas.
// "valor": puntos fijos que da la categoría (se usarán para los botones directos).
// "unico": solo lo puede tener un jugador a la vez (Carretera más larga, Gran ejército).
// Los botones directos, "unico" y el final al llegar al objetivo todavía no están hechos.
export default {
  id: 'catan',
  nombre: 'Catan',
  modo: 'objetivo',
  objetivo: 10,
  gana: 'mas',
  icono: 'hexagon',
  color: '#C0502E',
  colorIcono: '#FFF4EE',
  categorias: [
    { id: 'poblado', nombre: 'Poblado', valor: 1, color: '#B5835A' },
    { id: 'ciudad', nombre: 'Mejorar a ciudad', valor: 1, color: '#9AA3B5' },
    { id: 'carretera', nombre: 'Carretera más larga', valor: 2, unico: true, color: '#D9743F' },
    { id: 'ejercito', nombre: 'Gran ejército', valor: 2, unico: true, color: '#9B7BD4' },
    { id: 'carta', nombre: 'Carta de PV', valor: 1, color: '#E0C25A' },
  ],
};
