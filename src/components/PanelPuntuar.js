import { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tienenValorFijo } from '../lib/juegos';
import { conSigno } from '../lib/posiciones';
import { pulsarTecla } from '../lib/teclado';
import { colors } from '../theme';
import BotonesDirectos from './BotonesDirectos';
import BotonesRapidos from './BotonesRapidos';
import BotonPrincipal from './BotonPrincipal';
import SelectorCategoria from './SelectorCategoria';
import SelectorSigno from './SelectorSigno';
import TecladoNumerico from './TecladoNumerico';

// Panel inferior para sumar o restar puntos a un jugador.
// Con categorías de valor fijo (Catan) basta un toque en una. Si no, se escribe
// la cantidad y, cuando hay categorías, se elige una antes de anotar.
export default function PanelPuntuar({
  participante,
  categorias = [],
  jugadas = [],
  onAnotar,
  onCerrar,
}) {
  const [signo, setSigno] = useState(1);
  const [cantidad, setCantidad] = useState('');
  const [categoria, setCategoria] = useState(null);
  const anotando = useRef(false);
  const margenes = useSafeAreaInsets();

  const puntos = signo * Number(cantidad);
  const texto = puntos === 0 ? '0' : conSigno(puntos);

  const faltaCategoria = categorias.length > 0 && !categoria;
  const directo = tienenValorFijo(categorias);

  const guardar = async (valor, categoriaId) => {
    // Evita anotar dos veces al pulsar dos veces seguidas.
    if (anotando.current) return;
    anotando.current = true;
    await onAnotar(valor, categoriaId);
  };

  const anotar = () => {
    if (puntos !== 0 && !faltaCategoria) guardar(puntos, categoria);
  };

  return (
    <Modal transparent animationType="slide" onRequestClose={onCerrar}>
      <View style={styles.velo}>
        {/* La zona oscura de arriba cierra el panel */}
        <Pressable style={styles.fuera} onPress={onCerrar} accessibilityLabel="Cerrar panel" />
        <View style={styles.panel}>
          <ScrollView
            contentContainerStyle={[styles.contenido, { paddingBottom: margenes.bottom + 20 }]}
          >
            <View style={styles.cabecera}>
              <View style={[styles.punto, { backgroundColor: participante.color }]} />
              <Text style={styles.nombre} numberOfLines={1}>
                {participante.nombre}
              </Text>
              <SelectorSigno signo={signo} onCambiar={setSigno} />
            </View>
            {directo ? (
              <>
                <Text style={styles.cambio}>Total: {participante.total}</Text>
                <BotonesDirectos
                  categorias={categorias}
                  signo={signo}
                  jugadorId={participante.id}
                  jugadas={jugadas}
                  onElegir={guardar}
                />
              </>
            ) : (
              <>
                {categorias.length > 0 && (
                  <SelectorCategoria
                    categorias={categorias}
                    elegida={categoria}
                    onElegir={setCategoria}
                  />
                )}
                <View style={styles.resultado}>
                  <Text style={styles.cantidad}>{texto}</Text>
                  <Text style={styles.cambio}>
                    {participante.total} → {participante.total + puntos}
                  </Text>
                </View>
                <BotonesRapidos onElegir={setCantidad} />
                <TecladoNumerico
                  onTecla={(tecla) => setCantidad((actual) => pulsarTecla(actual, tecla))}
                />
                <BotonPrincipal
                  texto={
                    faltaCategoria
                      ? 'Elige una categoría'
                      : `Anotar ${texto} a ${participante.nombre}`
                  }
                  onPress={anotar}
                  desactivado={puntos === 0 || faltaCategoria}
                />
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  velo: { flex: 1, backgroundColor: colors.velo },
  fuera: { flex: 1, minHeight: 60 },
  panel: {
    maxHeight: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surface,
  },
  contenido: { gap: 12, padding: 20 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  punto: { width: 12, height: 12, borderRadius: 6 },
  nombre: { flex: 1, color: colors.text, fontSize: 22, fontWeight: '600' },
  resultado: { alignItems: 'center' },
  cantidad: { color: colors.text, fontSize: 52, fontWeight: 'bold' },
  cambio: { color: colors.muted, fontSize: 14 },
});
