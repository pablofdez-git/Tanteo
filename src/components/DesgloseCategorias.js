import { StyleSheet, Text, View } from 'react-native';

import { clasificar } from '../lib/clasificacion';
import { calcularDesglose } from '../lib/desglose';
import { colors } from '../theme';

// De dónde salieron los puntos de cada jugador: barra por colores y cifras.
export default function DesgloseCategorias({ participantes, jugadas, categorias }) {
  const filas = calcularDesglose(clasificar(participantes), jugadas, categorias);
  const maximo = Math.max(1, ...filas.map((fila) => fila.total));

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Puntos por categoría</Text>
      {filas.map((fila) => (
        <View key={fila.id} style={styles.fila}>
          <View style={styles.cabecera}>
            <View style={[styles.punto, { backgroundColor: fila.color }]} />
            <Text style={styles.nombre}>{fila.nombre}</Text>
            <Text style={styles.total}>{fila.total}</Text>
          </View>
          {/* El largo de la barra compara a cada jugador con el que más tiene */}
          <View style={[styles.barra, { width: `${(Math.max(0, fila.total) / maximo) * 100}%` }]}>
            {fila.partes
              .filter((parte) => parte.puntos > 0)
              .map((parte) => (
                <View
                  key={parte.id ?? 'sin'}
                  style={{ flex: parte.puntos, backgroundColor: parte.color ?? colors.muted }}
                />
              ))}
          </View>
          <View style={styles.cifras}>
            {fila.partes.map((parte) => (
              <View key={parte.id ?? 'sin'} style={styles.cifra}>
                <View style={[styles.marca, { backgroundColor: parte.color ?? colors.muted }]} />
                <Text style={styles.texto}>
                  {parte.nombre} {parte.puntos}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    gap: 14,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titulo: { color: colors.text, fontSize: 15, fontWeight: '600' },
  fila: { gap: 6 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  punto: { width: 10, height: 10, borderRadius: 5 },
  nombre: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
  total: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  barra: { flexDirection: 'row', gap: 2, height: 8, borderRadius: 4, overflow: 'hidden' },
  cifras: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 4 },
  cifra: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  marca: { width: 8, height: 8, borderRadius: 2 },
  texto: { color: colors.muted, fontSize: 12 },
});
