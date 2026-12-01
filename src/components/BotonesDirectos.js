import { Pressable, StyleSheet, Text, View } from 'react-native';

import { conSigno } from '../lib/posiciones';
import { puntosEn, quienLaTiene } from '../lib/unicos';
import { colors } from '../theme';

// Un botón por categoría de valor fijo: un toque anota sus puntos.
// "signo" es 1 para sumar y -1 para restar. En las categorías únicas se avisa de
// quién la tiene y se desactiva lo que no tiene sentido.
export default function BotonesDirectos({ categorias, signo, jugadorId, jugadas, onElegir }) {
  return (
    <View style={styles.lista}>
      {categorias.map((categoria) => {
        const puntos = signo * categoria.valor;
        let aviso = null;
        let desactivado = false;
        if (categoria.unico) {
          const suya = puntosEn(jugadas, jugadorId, categoria.id) > 0;
          const dueno = quienLaTiene(jugadas, categoria.id);
          desactivado = signo > 0 ? suya : !suya;
          if (suya) aviso = 'La tiene ahora';
          else if (signo < 0) aviso = 'No la tiene';
          else if (dueno) aviso = `Se la quita a ${dueno.nombre}`;
        }
        return (
          <Pressable
            key={categoria.id}
            onPress={() => onElegir(puntos, categoria.id)}
            disabled={desactivado}
            accessibilityRole="button"
            style={({ pressed }) => [styles.boton, (pressed || desactivado) && styles.pulsado]}
          >
            <View style={[styles.marca, { backgroundColor: categoria.color }]} />
            <View style={styles.textos}>
              <Text style={styles.nombre}>{categoria.nombre}</Text>
              {aviso && <Text style={styles.aviso}>{aviso}</Text>}
            </View>
            <Text style={styles.puntos}>{conSigno(puntos)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  lista: { gap: 8 },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
  },
  pulsado: { opacity: 0.6 },
  marca: { width: 12, height: 12, borderRadius: 3 },
  textos: { flex: 1 },
  nombre: { color: colors.text, fontSize: 16, fontWeight: '600' },
  aviso: { color: colors.muted, fontSize: 12 },
  puntos: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
});
