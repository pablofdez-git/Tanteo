// Expansiones de Carcassonne, sacadas de docs/expansiones-carcassonne.md.
// Los ids (de expansiones y categorías) se guardan en las partidas: no los cambies.
// "edicion": 'antigua', 'nueva' o 'todas'. "categorias": solo lo que añade puntos
// (o los quita); si una expansión solo modifica la puntuación, va vacía.

const cat = (id, nombre, color) => ({ id, nombre, color });

// Categorías que comparten varias expansiones: mismo id para sumarlas juntas.
const MERCANCIAS = cat('mercancias', 'Mercancías', '#5FB7C9');
const HADA = cat('hada', 'Hada', '#E89AC7');
const REBANO = cat('rebano', 'Rebaño', '#D8D3C4');
const VINEDO = cat('vinedo', 'Viñedos', '#9C4F7A');
const GRANERO = cat('granero', 'Granero', '#C9A25C');
const CIRCO = cat('circo', 'Circo', '#E06B5E');
const ACROBATAS = cat('acrobatas', 'Acróbatas', '#F2A65A');
const PISTA = cat('pista', 'Pista', '#B86BD1');
const IGLESIA = cat('iglesia', 'Iglesia', '#7C8FD9');
const ALTERNATIVA = cat('abad-puntuacion', 'Abad/Prior', '#8C7AA8');

const exp = (id, nombre, tipo, edicion, categorias = []) => ({
  id,
  nombre,
  tipo,
  edicion,
  categorias,
});
const nueva = (id, nombre, categorias) => exp(id, nombre, 'grande', 'nueva', categorias);
const antigua = (id, nombre, categorias) => exp(id, nombre, 'grande', 'antigua', categorias);
const mini = (id, nombre, categorias) => exp(id, nombre, 'mini', 'todas', categorias);

export default [
  // Grandes, edición nueva (2025-2026)
  nueva('posadas-nueva', 'Posadas y Catedrales'),
  nueva('constructores-nueva', 'Constructores y Comerciantes', [
    MERCANCIAS,
    cat('cerdo', 'Cerdo', '#E8A0A0'),
  ]),
  nueva('dragones-hadas', 'Dragones y Hadas', [HADA]),
  nueva('torres-ladrones', 'Torres y Ladrones', [cat('vigia', 'Vigías', '#A68A64')]),
  nueva('emisarios-alcaldes', 'Emisarios y Alcaldes'),
  nueva('torneos-blasones', 'Torneos y Blasones', [cat('torneo', 'Torneo', '#5C7FD1')]),
  nueva('asedios-fortalezas', 'Asedios y Fortalezas', [cat('defensa', 'Defensa', '#B5654A')]),
  nueva('puentes-castillos', 'Puentes y Castillos', [
    cat('puente', 'Puente', '#8FA6B2'),
    cat('doncella', 'Doncellas', '#E58AA0'),
    GRANERO,
  ]),
  nueva('vinas-ovejas', 'Viñas y Ovejas', [REBANO, cat('ocas', 'Ocas', '#EDE6A8'), VINEDO]),
  nueva('circos-artistas', 'Circos y Artistas', [CIRCO, ACROBATAS, PISTA]),

  // Grandes, edición antigua
  antigua('posadas', 'Posadas y Catedrales'),
  antigua('constructores', 'Constructores y Comerciantes', [MERCANCIAS]),
  antigua('princesa-dragon', 'La Princesa y el Dragón', [HADA]),
  antigua('torre', 'La Torre', [cat('rescate', 'Rescate', '#A68A64')]),
  antigua('abadia-alcalde', 'La Abadía y el Alcalde', [GRANERO]),
  antigua('conde-rey', 'Conde, Rey y Ladrón', [
    cat('rey', 'Rey', '#E3C04F'),
    cat('baron', 'Barón', '#9A8F80'),
  ]),
  antigua('catapulta', 'La Catapulta', [cat('catapulta', 'Catapulta', '#B5654A')]),
  antigua('mercados-puentes', 'Mercados y Puentes', [
    cat('castillo', 'Castillo', '#B0B7C3'),
    cat('bazar', 'Bazar', '#C77D3E'),
  ]),
  antigua('colinas-ovejas', 'Colinas y Ovejas', [REBANO, VINEDO]),
  antigua('circo', 'El Circo', [CIRCO, ACROBATAS, PISTA]),

  // Mini expansiones numeradas
  mini('maquinas-voladoras', 'Máquinas Voladoras'),
  mini('mensajes', 'Los Mensajes', [cat('mensaje', 'Mensaje', '#D9C38C')]),
  mini('transbordadores', 'Transbordadores'),
  mini('minas-oro', 'Las Minas de Oro', [cat('oro', 'Oro', '#F0C23C')]),
  mini('magos', 'Los Magos'),
  mini('ladrones', 'Los Ladrones', [cat('robo', 'Robo', '#7F8C6B')]),
  mini('circulos-cultivos', 'Los Círculos en los Cultivos'),

  // Otras mini expansiones y promos
  mini('abad', 'El Abad y los jardines', [cat('jardin', 'Jardín', '#4FA37A')]),
  mini('aduaneros', 'Los Aduaneros', [cat('peaje', 'Peaje', '#B59A6A')]),
  mini('apuestas', 'Las Apuestas', [cat('apuesta', 'Apuesta', '#D1795C')]),
  mini('arboles-frutales', 'Los Árboles Frutales', [cat('fruta', 'Fruta', '#C4D35A')]),
  mini('atalayas', 'Las Atalayas', [cat('atalaya', 'Atalaya', '#9B8465')]),
  mini('barberos', 'Los Barberos-Cirujanos', [cat('banos', 'Baños', '#6FC3C0')]),
  mini('catedrales-alemania', 'Catedrales de Alemania', [
    cat('catedral-alemana', 'Catedral', '#C7B299'),
  ]),
  mini('castillos-alemania', 'Castillos de Alemania', [
    cat('castillo-aleman', 'Castillo alemán', '#9AA5B1'),
  ]),
  mini('edificios-japoneses', 'Edificios Japoneses', [ALTERNATIVA]),
  mini('escuela', 'La Escuela', [cat('maestro', 'Maestro', '#8AA9D6')]),
  mini('aniversario-20', 'Expansión del 20º Aniversario', [cat('flecha', 'Flecha', '#E8C170')]),
  mini('fantasma', 'El Fantasma'),
  mini('fiesta', 'La Fiesta'),
  mini('games-quarterly', 'Games Quarterly #11'),
  mini('hansa', 'La Hansa', [cat('barriles', 'Barriles', '#A9744F')]),
  mini('iglesias-holandesas', 'Iglesias Holandesas', [IGLESIA]),
  mini('iglesias-rumanas', 'Iglesias Fortificadas de Rumanía', [ALTERNATIVA]),
  mini('laberinto', 'El Laberinto', [cat('laberinto', 'Laberinto', '#8DAA6E')]),
  mini('laberinto-expansion', 'Expansión de El Laberinto', [
    cat('escudos-camino', 'Escudos', '#C9A0DC'),
    cat('tesoro', 'Tesoros', '#E5B83B'),
  ]),
  mini('leipzig', 'Los Mercados de Leipzig', [cat('leipzig', 'Leipzig', '#C28F6B')]),
  mini('monasterios-alemania', 'Monasterios de Alemania', [ALTERNATIVA]),
  mini('monasterios-benelux', 'Monasterios de Países Bajos y Bélgica', [ALTERNATIVA]),
  mini('mitad', 'Mitad y Mitad'),
  mini('pequenos-edificios', 'Pequeños Edificios', [cat('edificio', 'Edificios', '#BCA58A')]),
  mini('plaga', 'La Plaga'),
  mini('darmstadt', 'Promo Darmstadt', [cat('darmstadtio', 'Darmstadtio', '#8FB0A9'), IGLESIA]),
  mini('spiel-doch', 'Promo Spiel Doch! 2/2018', [cat('pareja', 'Pareja', '#D98FB0')]),
  mini('ucrania', 'Promo Ucrania'),
  mini('promos-rusas', 'Promos Rusas', [cat('baba-yaga', 'Baba Yaga', '#8E6FA8')]),
  mini('promos-spiel', 'Promos Spiel'),
  mini('puentes-levadizos', 'Los Puentes Levadizos', [
    cat('puente-levadizo', 'Puente levadizo', '#93A0AC'),
  ]),
  mini('regalos', 'Los Regalos', [cat('regalo', 'Regalo', '#E57F7F')]),
  mini('revueltas', 'Las Revueltas Campesinas', [cat('proteccion', 'Protección', '#C05A4D')]),
  mini('rio', 'Río'),
  mini('rio-20', 'Río del 20º Aniversario'),
  mini('rosas-vientos', 'Rosas de los Vientos', [cat('rosa', 'Rosa', '#7FC8E0')]),
  mini('serpientes', 'Serpientes y Escaleras', [cat('serpientes', 'Serpientes', '#7BBF5A')]),
  mini('senales', 'Las Señales', [cat('senal', 'Señales', '#D6B24C')]),
  mini('sitio', 'El Sitio / Los Cátaros', [cat('sitio', 'Sitio', '#A85751')]),
  mini('tunel', 'El Túnel'),
  mini('viaje', 'El Viaje a Carcassonne', [cat('viaje', 'Viaje', '#6E9BC5')]),
  mini('primavera', '4 Estaciones: Primavera', [cat('primavera', 'Primavera', '#A7D676')]),
  mini('verano', '4 Estaciones: Verano', [cat('verano', 'Verano', '#4FC3D9')]),
  mini('otono', '4 Estaciones: Otoño', [cat('otono', 'Otoño', '#D68A45')]),
  mini('invierno', '4 Estaciones: Invierno', [cat('invierno', 'Invierno', '#C3D9E8')]),
  mini('maravillas', 'Las Maravillas de la Humanidad', [
    cat('maravilla', 'Maravilla', '#E0A84F'),
  ]),
];
