import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Polyline } from 'react-native-svg';

import { calcularEvolucion, trazarLinea } from '../lib/evolucion';
import { colors } from '../theme';

const ALTO = 150;
const MARGEN = 4; // para que las líneas no se corten en los bordes

// Evolución de los puntos durante la partida, una línea por jugador.
export default function GraficaPartida({ participantes, jugadas }) {
  const [ancho, setAncho] = useState(0);

  const series = calcularEvolucion(participantes, jugadas);
  const valores = series.flatMap((serie) => serie.puntos);
  const minimo = Math.min(0, ...valores);
  const maximo = Math.max(0, ...valores);
  const escala = { minimo, maximo, ancho, alto: ALTO, margen: MARGEN };

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Cómo fue la partida</Text>
      <Text style={styles.eje}>Máximo: {maximo}</Text>
      {/* onLayout mide el hueco disponible para dibujar a ese ancho */}
      <View onLayout={(evento) => setAncho(evento.nativeEvent.layout.width)}>
        <Svg width={ancho} height={ALTO}>
          {[MARGEN, ALTO / 2, ALTO - MARGEN].map((y) => (
            <Line key={y} x1={0} x2={ancho} y1={y} y2={y} stroke={colors.border} />
          ))}
          {ancho > 0 &&
            series.map((serie) => (
              <Polyline
                key={serie.id}
                points={trazarLinea(serie.puntos, escala)}
                fill="none"
                stroke={serie.color}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
            ))}
        </Svg>
      </View>
      <View style={styles.extremos}>
        <Text style={styles.eje}>Inicio</Text>
        <Text style={styles.eje}>Final</Text>
      </View>
      <View style={styles.leyenda}>
        {series.map((serie) => (
          <View key={serie.id} style={styles.entrada}>
            <View style={[styles.punto, { backgroundColor: serie.color }]} />
            <Text style={styles.eje}>{serie.nombre}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    gap: 8,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 15, fontWeight: '600' },
  eje: { color: colors.muted, fontSize: 12 },
  extremos: { flexDirection: 'row', justifyContent: 'space-between' },
  leyenda: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  entrada: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  punto: { width: 10, height: 10, borderRadius: 5 },
});
