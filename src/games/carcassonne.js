// Configuración de Carcassonne. "icono" es 'meeple' o un nombre de
// MaterialCommunityIcons. El id de cada categoría se guarda en las jugadas:
// no lo cambies una vez haya partidas.
import expansiones from './carcassonneExpansiones';

export default {
  id: 'carcassonne',
  expansiones,
  nombre: 'Carcassonne',
  modo: 'acumulativo',
  gana: 'mas',
  icono: 'meeple',
  color: '#E8A33D',
  colorIcono: '#1A1206',
  categorias: [
    { id: 'ciudad', nombre: 'Ciudad', color: '#D98E4A' },
    { id: 'camino', nombre: 'Camino', color: '#B8B2A6' },
    { id: 'monasterio', nombre: 'Monasterio', color: '#9B7BD4' },
    { id: 'granja', nombre: 'Granja', color: '#7FB26A' },
    { id: 'otro', nombre: 'Otro', color: '#8E919B' },
  ],
};
