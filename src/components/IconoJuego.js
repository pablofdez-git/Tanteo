import { MaterialCommunityIcons } from '@expo/vector-icons';

import Meeple from './Meeple';

// "meeple" es un dibujo propio; el resto son nombres de MaterialCommunityIcons.
export default function IconoJuego({ nombre, size, color }) {
  if (nombre === 'meeple') return <Meeple size={size} color={color} />;

  return <MaterialCommunityIcons name={nombre} size={size} color={color} />;
}
