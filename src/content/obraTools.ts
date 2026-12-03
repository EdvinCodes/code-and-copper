export type ObraTool = {
  id: string
  title: string
  text: string
  href: string
  group: 'calcular' | 'consultar' | 'campo'
}

export const OBRA_TOOLS: ObraTool[] = [
  {
    id: 'seccion',
    title: 'Sección y automático',
    text: 'Cable, caída y protección.',
    href: '/obra/seccion',
    group: 'calcular',
  },
  {
    id: 'ohm',
    title: 'Ley de Ohm',
    text: 'Voltio, amperio, ohmio y vatio.',
    href: '/obra/ohm',
    group: 'calcular',
  },
  {
    id: 'motor',
    title: 'Corriente de un motor',
    text: 'A partir de la placa.',
    href: '/obra/formula/corriente-motor',
    group: 'calcular',
  },
  {
    id: 'reactiva',
    title: 'Compensar reactiva',
    text: 'Potencia del condensador.',
    href: '/obra/formula/compensacion',
    group: 'calcular',
  },
  {
    id: 'lumenes',
    title: 'Lúmenes',
    text: 'Cuántas luminarias.',
    href: '/obra/formula/lumenes',
    group: 'calcular',
  },
  {
    id: 'prevision',
    title: 'Previsión de una vivienda',
    text: 'Básica o elevada.',
    href: '/obra/prevision',
    group: 'calcular',
  },
  {
    id: 'tierra',
    title: 'Tierra TT',
    text: 'Límite de la ITC-BT-24.',
    href: '/obra/formula/esquema-tt',
    group: 'calcular',
  },
  {
    id: 'pica',
    title: 'Pica aproximada',
    text: 'Orden de magnitud, no un mínimo legal.',
    href: '/obra/formula/pica',
    group: 'calcular',
  },
  {
    id: 'placa',
    title: 'Placa de tierra',
    text: 'Aproximación de una placa. La medida real manda.',
    href: '/obra/formula/placa',
    group: 'calcular',
  },
  {
    id: 'conductor-tierra',
    title: 'Conductor enterrado',
    text: 'Aproximación de un conductor horizontal.',
    href: '/obra/formula/conductor-tierra',
    group: 'calcular',
  },
  {
    id: 'icc',
    title: 'Cortocircuito mínimo',
    text: 'Método simplificado de la Guía-BT.',
    href: '/obra/formula/icc-min',
    group: 'calcular',
  },
  {
    id: 'tablas',
    title: 'Tablas',
    text: 'Colores, circuitos, IP e IK.',
    href: '/obra/consultar',
    group: 'consultar',
  },
  {
    id: 'cuadro',
    title: 'Cuadro',
    text: 'Qué hace cada aparato.',
    href: '/obra/cuadro',
    group: 'consultar',
  },
  {
    id: 'imprimir',
    title: 'Imprimir',
    text: 'Una hoja de colores, circuitos y reglas.',
    href: '/obra/imprimir',
    group: 'consultar',
  },
  {
    id: 'averias',
    title: 'Averías',
    text: 'Diferencial, automático o split.',
    href: '/obra/averias',
    group: 'campo',
  },
  {
    id: 'clima',
    title: 'Clima',
    text: 'Carga, salto y gases.',
    href: '/obra/clima',
    group: 'campo',
  },
  {
    id: 'normativa',
    title: 'Normativa',
    text: 'Qué está en vigor y los trámites de Canarias.',
    href: '/obra/normativa',
    group: 'campo',
  },
  {
    id: 'material',
    title: 'Material',
    text: 'Lista de banco, maletín y frío.',
    href: '/obra/material',
    group: 'campo',
  },
]
