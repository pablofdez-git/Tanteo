# CLAUDE.md — Tanteo (app de juegos de mesa)

El nombre de la app es **Tanteo** (en `app.json`: `"name": "Tanteo"`, `"slug": "tanteo"`, `"scheme": "tanteo"`).

## Qué es este proyecto

App móvil para llevar las partidas de juegos de mesa: cronómetro, puntos durante la partida, historial de partidas con foto del tablero y estadísticas. Nace para sustituir a TileTracker (una app de Carcassonne muy básica), pero está pensada desde el principio para **varios juegos** (Carcassonne, Catan, Uno…), cada uno con su propia forma de puntuar, sus categorías de puntos y sus expansiones.

La usa Pablo con su familia y su grupo de amigos. No es un producto comercial.

## Cómo trabajar con Pablo

- Pablo está en 2º de DAM y está aprendiendo. **Explica brevemente qué vas a hacer y por qué antes de hacerlo**, y resume qué has cambiado al terminar.
- Ve **paso a paso**: una funcionalidad cada vez, que se pueda probar en el móvil antes de seguir.
- Si un error aparece, explícalo de forma clara y sin complicarlo.
- Pregunta antes de tomar decisiones grandes (librerías nuevas, cambiar la estructura, cambiar dónde se guardan los datos).
- Responde y comenta en **castellano**.
- No hagas commits ni push a menos que Pablo lo pida.

## Stack

- **React Native con Expo** (SDK actual), **JavaScript** (no TypeScript).
- **Expo Router** para la navegación (rutas por archivos en `app/`).
- Iconos: `@expo/vector-icons` (Ionicons).
- Pruebas en el móvil con **Expo Go** (`npx expo start`).
- Persistencia: local primero y sincronización con Supabase más adelante (ver "Decisiones tomadas").

## Convenciones de código

- Estructura **modular**: archivos pequeños, un componente por archivo, nada de pantallas gigantes.
- Nombres de pantallas, rutas, variables de dominio y textos de la interfaz en **castellano** (`partidas`, `jugadores`, `puntuacion`…).
- Estilos con `StyleSheet.create` al final de cada archivo, usando siempre los colores de `src/theme.js` (nunca colores sueltos en las pantallas, salvo los de jugador/categoría que vienen de los datos).
- Componentes reutilizables en `src/components/`.
- Lógica que no sea de interfaz (cálculos de puntos, estadísticas, acceso a datos) fuera de las pantallas, en `src/lib/` o `src/data/`.

## Estructura de carpetas (objetivo)

```
app/
  _layout.js            ← Stack principal
  index.js              ← Mis juegos (pantalla de inicio)
  jugadores.js          ← Jugadores (comunes a todos los juegos)
  ajustes.js
  [juego]/
    _layout.js          ← Pestañas del juego elegido
    index.js            ← Partidas (historial de ese juego)
    jugar.js            ← Nueva partida
    estadisticas.js
  partida/
    en-curso.js         ← Partida en curso
    resumen.js          ← Resumen final
    [id].js             ← Detalle de una partida guardada
src/
  theme.js
  components/
  lib/                  ← lógica: puntuación, estadísticas…
  data/                 ← acceso a datos (almacenamiento)
  games/                ← configuración de cada juego (fase 3)
    carcassonne.js
    catan.js
    index.js
```

`[juego]` es una ruta dinámica: la misma carpeta sirve para todos los juegos y recibe el id del juego con `useLocalSearchParams()`.

## Diseño

Hay mockups de todas las pantallas aquí: https://claude.ai/artifact/KJK1tFdG9MkBgmahwjik3i — úsalos como referencia visual.

Tema oscuro. Colores (`src/theme.js`):

```js
export const colors = {
  bg: '#121318',        // fondo
  surface: '#1C1E25',   // tarjetas
  surface2: '#262932',  // botones secundarios, chips
  border: '#2A2D36',
  text: '#F2F0EA',
  muted: '#A3A6B0',     // texto secundario
  accent: '#E8A33D',    // ámbar: botones principales, pestaña activa
  accentText: '#1A1206',// texto sobre ámbar
};
```

Colores de jugador (los de los meeples): rojo `#E5534B`, azul `#4C8DF6`, amarillo `#F2C94C`, verde `#3FB37F`, blanco `#F2F0EA`, naranja `#E8913D`, gris `#8E919B`.

Pautas: tarjetas con bordes redondeados (16–20 px), botones táctiles de al menos 44 px de alto, cada jugador siempre identificado por su color, sin emojis en la interfaz (iconos de Ionicons).

### Icono y logo

Icono elegido: **"Ficha T"** — una loseta ámbar (`#E8A33D`) ligeramente inclinada con una T oscura (`#121318`), sobre fondo `#121318`. Logotipo de texto: "tanteo" en minúsculas, Space Grotesk Bold, con la última "o" en ámbar.

Pablo copia estos PNG en `assets/` (sustituyen a los de la plantilla de Expo, mismos nombres):

| Archivo | Uso |
|---|---|
| `assets/icon.png` (1024×1024, fondo opaco) | Icono general / iOS |
| `assets/adaptive-icon.png` (1024×1024, transparente, dibujo dentro de la zona segura) | Icono adaptativo de Android |
| `assets/splash-icon.png` (1024×1024, transparente) | Pantalla de carga |
| `assets/favicon.png` (48×48) | Web |

En `app.json` (dentro de `"expo"`), los colores de fondo deben ser los del tema oscuro:

```json
"name": "Tanteo",
"slug": "tanteo",
"scheme": "tanteo",
"userInterfaceStyle": "dark",
"icon": "./assets/icon.png",
"android": {
  "adaptiveIcon": {
    "foregroundImage": "./assets/adaptive-icon.png",
    "backgroundColor": "#121318"
  }
},
"web": { "favicon": "./assets/favicon.png" },
"plugins": [
  ["expo-splash-screen", {
    "image": "./assets/splash-icon.png",
    "resizeMode": "contain",
    "backgroundColor": "#121318"
  }]
]
```

La pantalla de carga se configura con el plugin `expo-splash-screen` (la clave `splash` ya no es válida en SDK 58). `plugins` incluye además los otros plugins del proyecto, como `expo-router`.

No regeneres ni modifiques estos PNG. En Expo Go se sigue viendo el icono de Expo; el icono propio aparece al generar un build (APK) con EAS.

## Pantallas

1. **Mis juegos** (inicio): empieza vacío. El botón "Añadir juego" (bajo las tarjetas) y el "+" de la cabecera abren la lista de juegos disponibles (los de `src/games/`) y cada persona marca los que tiene; solo esos aparecen como tarjetas. Desmarcar un juego lo oculta sin borrar sus partidas. Además: banner de "partida en curso" si hay una sin terminar (aunque su juego se haya quitado) y acceso a Jugadores y Ajustes.
2. **Partidas** (por juego): lista de partidas con miniatura de la foto, fecha, duración, ganador con su color, puntos del resto y expansiones usadas. Filtro por jugador.
3. **Detalle de partida**: foto grande, ranking con los puntos desglosados por categoría, gráfica de cómo evolucionó la partida, editar y borrar.
4. **Nueva partida**: elegir jugadores guardados (chips con su color, en orden de turno), elegir expansiones del juego, botón "Repetir última partida", botón "Empezar".
5. **Partida en curso**: cronómetro con pausa, tarjeta por jugador (color, total, posición, última jugada), registro de jugadas con "Deshacer", botón "Finalizar". Al tocar un jugador se abre un panel inferior (bottom sheet) para puntuar.
6. **Panel de puntuar**: sumar/restar, categoría, botones rápidos (+1…+10) y teclado numérico. En juegos con valores fijos (Catan) son botones directos (+Poblado, +Ciudad…).
7. **Resumen final**: podio, puntos, foto del tablero (cámara), "Guardar partida" y "Revancha".
8. **Jugadores**: perfiles (nombre, color, avatar) con victorias, media y récord.
9. **Estadísticas** (por juego): partidas, duración media, récord, victorias por jugador, cara a cara entre dos jugadores, por expansión.
10. **Ajustes**: tema, pantalla siempre encendida durante la partida, exportar/importar copia de seguridad, cuenta.

## Arquitectura de juegos (fase 3, no antes)

Las pantallas **no deben tener nada específico de un juego**. Cada juego es un archivo de configuración en `src/games/` y las pantallas se pintan a partir de él. Añadir un juego nuevo = añadir un archivo, sin tocar pantallas.

Modos de puntuación (`modo`):

- `acumulativo` (Carcassonne): se suman puntos durante la partida; gana quien más tiene al final.
- `objetivo` (Catan): los puntos suben y bajan; al llegar al objetivo la app avisa y se confirma el final.
- `rondas` (Uno, Chinchón…): una fila por ronda; puede ganar quien menos tiene.
- `hoja` (7 Wonders…): no se apunta nada durante la partida; al final se rellena una hoja por categorías.

Ejemplo de configuración:

```js
// src/games/catan.js
export default {
  id: 'catan',
  nombre: 'Catan',
  modo: 'objetivo',
  objetivo: 10,
  gana: 'mas',            // 'mas' | 'menos'
  colores: ['#E5534B', '#4C8DF6', '#F2F0EA', '#E8913D'],
  categorias: [
    { id: 'poblado', nombre: 'Poblado', valor: 1 },
    { id: 'ciudad', nombre: 'Mejorar a ciudad', valor: 1 },
    { id: 'carretera', nombre: 'Carretera más larga', valor: 2, unico: true },
    { id: 'ejercito', nombre: 'Gran ejército', valor: 2, unico: true },
    { id: 'carta', nombre: 'Carta de PV', valor: 1 },
  ],
  expansiones: [
    { id: 'navegantes', nombre: 'Navegantes', objetivo: 12,
      categorias: [{ id: 'isla', nombre: 'Nueva isla', valor: 2 }] },
  ],
};
```

- `valor`: si la categoría tiene valor fijo, se suma con un toque; si no (Carcassonne), se abre el teclado.
- `unico`: solo lo puede tener un jugador; al dárselo a otro, se le quita al anterior.
- Las expansiones pueden añadir categorías y cambiar el objetivo.

Carcassonne: modo `acumulativo`, categorías Ciudad, Camino, Monasterio, Granja (+ las de cada expansión, p. ej. Mercancías con Constructores y Comerciantes). Expansiones principales: Posadas y Catedrales, Constructores y Comerciantes, La Princesa y el Dragón, La Torre, Abadía y Alcalde, Conde, Rey y Ladrón, Puentes, Castillos y Bazares, Colinas y Ovejas, más las mini expansiones.

## Modelo de datos (orientativo)

- `jugadores`: id, nombre, color, avatar.
- `mis_juegos`: id (el del juego). Los juegos añadidos al inicio. Los que ya tenían partidas al actualizar se añaden solos.
- `partidas`: id, juegoId, expansiones[], fechaInicio, duracion, fotoUri, estado (`en_curso` | `terminada`), notas.
- `partida_jugadores`: partidaId, jugadorId, orden, total, posicion, ganador.
- `turnos`: id, partidaId, jugadorId, inicio, fin (en tiempo de cronómetro, así las pausas no cuentan; fin vacío = turno en curso). `partidas` lleva además `medirTurnos`.
- `jugadas`: id, partidaId, jugadorId, categoria, puntos, momento (marca de tiempo). Cada anotación se guarda por separado: de aquí salen el registro, el deshacer, el desglose por categoría y la gráfica.

La partida en curso se guarda continuamente para no perderla si se cierra la app.

## Fases

**Fase 1 — Base de la app, sin juegos (TERMINADA)**
- Crear el proyecto Expo con plantilla en blanco (JS) e instalar Expo Router.
- `src/theme.js` y un componente `Placeholder`.
- Navegación completa con pantallas vacías: Mis juegos (con 2 juegos de prueba falsos), Jugadores, Ajustes y, dentro de `[juego]`, las pestañas Partidas / Jugar / Estadísticas con su icono.
- Criterio de terminado: se puede navegar por todas las pantallas en Expo Go.

**Fase 2 — Funcionalidad general (aún sin lógica de juegos concreta) (TERMINADA)**
- Jugadores: crear, editar, borrar, elegir color.
- Nueva partida → Partida en curso (cronómetro, sumar/restar puntos con teclado, registro, deshacer) → Resumen (foto con la cámara) → guardar.
- Historial de partidas y detalle.
- Estadísticas básicas.

**Fase 3 — Juegos**
- `src/games/` con la configuración de Carcassonne y después Catan. Carcassonne está TERMINADO (categorías, expansiones de las dos ediciones y mini expansiones); Catan está EN CURSO:
  1. Configuración de Catan base (sin expansiones) en `src/games/catan.js`: categorías Poblado, Mejorar a ciudad, Carretera más larga, Gran ejército y Carta de PV, con `valor` y `unico`. HECHO y revisado en el móvil.
  2. Botones directos en el panel de puntuar para categorías con `valor` (+Poblado, +Ciudad…), con opción de restar. HECHO y revisado en el móvil. Además, cada jugador empieza con 2 puntos (`puntosIniciales`).
  3. Categorías `unico`: al dárselas a otro jugador se le quitan al anterior (dos jugadas: −2 y +2). HECHO y revisado en el móvil. La tarjeta de quien las tiene muestra su icono.
  4. Final al llegar al objetivo (teniendo en cuenta el de la expansión). Decidido: no termina sola, muestra un aviso para finalizar o seguir. HECHO y revisado en el móvil.
  5. Expansión Navegantes (objetivo 12, categoría Nueva isla). Más adelante.
- Tiempo por turnos (para todos los juegos, opcional con el interruptor "Medir turnos" al crear la partida). Los turnos solo miden tiempo: se puede puntuar a cualquiera en cualquier momento.
  1. Contador por jugador en la partida en curso, con "Empezar turnos" (la colocación inicial no cuenta), "Siguiente turno" y "Turno anterior". HECHO y revisado en el móvil.
  2. Tiempo de cada jugador en el resumen y en el detalle (turnos, total y media). HECHO y revisado en el móvil.
  3. Estadísticas: jugador más rápido y más lento, comparando la **media por turno** (no el total). HECHO y revisado en el móvil.
- Elegir qué juegos aparecen en Mis juegos.
- Las pantallas leen la configuración: categorías, expansiones, modo de puntuación.
- Pantalla para añadir juegos propios desde la app.

## Decisiones pendientes

Ninguna por ahora.

## Decisiones tomadas

- **Dónde se guardan los datos**: primero en local (en el móvil, para que funcione sin internet) y más adelante sincronizar con Supabase. Preparar los datos para ello desde el principio: identificadores únicos y fecha de última modificación.
