import { ScrollView, StyleSheet, View } from 'react-native';

import BarrasVictorias from '../../src/components/BarrasVictorias';
import Placeholder from '../../src/components/Placeholder';
import TarjetaDato from '../../src/components/TarjetaDato';
import { useJuegoActual } from '../../src/data/juegoActual';
import { useHistorial } from '../../src/data/useHistorial';
import { formatearCorto, formatearMinutos } from '../../src/lib/cronometro';
import { calcularEstadisticas } from '../../src/lib/estadisticas';
import { formatearFecha } from '../../src/lib/fechas';
import { rapidoYLento } from '../../src/lib/turnos';
import { colors } from '../../src/theme';

// Estadísticas generales del juego elegido.
export default function Estadisticas() {
  const juego = useJuegoActual();
  const partidas = useHistorial(juego);

  if (!partidas) return null;

  if (partidas.length === 0) {
    return (
      <Placeholder
        icono="stats-chart-outline"
        titulo="Sin estadísticas aún"
        descripcion="Finaliza una partida para ver aquí los datos."
      />
    );
  }

  const datos = calcularEstadisticas(partidas);
  const ritmo = rapidoYLento(partidas); // null si no se han medido turnos

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      <View style={styles.rejilla}>
        <TarjetaDato
          etiqueta="Partidas"
          valor={datos.partidas}
          detalle={`desde el ${formatearFecha(datos.primeraFecha)}`}
        />
        <TarjetaDato
          etiqueta="Duración media"
          valor={formatearMinutos(datos.duracionMedia)}
          detalle={`la más larga: ${formatearMinutos(datos.duracionMaxima)}`}
        />
        <TarjetaDato
          etiqueta="Récord"
          valor={datos.record.puntos}
          detalle={`${datos.record.nombre} · ${formatearFecha(datos.record.fecha)}`}
        />
        <TarjetaDato
          etiqueta="Media ganadora"
          valor={datos.mediaGanadora}
          detalle="puntos por partida"
        />
        {ritmo && (
          <>
            <TarjetaDato
              etiqueta="Más rápido"
              valor={ritmo.rapido.nombre}
              detalle={`${formatearCorto(ritmo.rapido.media)} de media por turno`}
            />
            <TarjetaDato
              etiqueta="Más lento"
              valor={ritmo.lento.nombre}
              detalle={`${formatearCorto(ritmo.lento.media)} de media por turno`}
            />
          </>
        )}
      </View>
      <BarrasVictorias jugadores={datos.victorias} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { backgroundColor: colors.bg },
  contenido: { gap: 12, padding: 20 },
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
});
