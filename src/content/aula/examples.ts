import type { WorkedExample } from '../model.ts'

const drop = (2 * 20 * 16) / (48 * 6.9)

const EXAMPLES: Record<string, WorkedExample> = {
  '0519-1': {
    prompt: 'Te llega un proyecto de una vivienda y tienes que saber por dónde empezar a leer.',
    steps: [
      'La memoria dice qué se va a hacer',
      'El plano sitúa los circuitos y el certificado cierra la conformidad',
    ],
    result: 'No se monta con un solo papel: cada documento tiene un oficio distinto.',
  },
  '0519-2': {
    prompt: 'Hay que explicar el cuadro de un piso a quien va a cablearlo.',
    steps: [
      'Dibujas la planta con los puntos de luz y las tomas',
      'El unifilar nombra cada circuito, su sección y su automático',
    ],
    result: 'Quien lo lea distingue C1 de C2 sin preguntar.',
  },
  '0519-3': {
    prompt: 'El croquis de la vivienda ya está decidido y toca pasarlo a CAD.',
    steps: [
      'Copias el trazado y los nombres del croquis, sin inventar circuitos',
      'La leyenda y las capas dejan el plano legible al imprimir',
    ],
    result: 'El CAD repite la decisión. No la sustituye.',
  },
  '0519-4': {
    prompt: 'En la obra hay dos planos del mismo cuadro, uno con fecha anterior.',
    steps: ['Marcas cuál es la revisión vigente', 'Retiras la copia vieja del tajo'],
    result: 'Se monta una sola versión. La anterior no puede seguir en la pared.',
  },
  '0519-5': {
    prompt: 'Faltan 40 m de tubo de 20 mm en el listado y la obra empieza el lunes.',
    steps: [
      'Mides el trazado del plano y añades la partida que falta',
      'Pones precio de material y de colocación por unidad',
    ],
    result:
      'El presupuesto ya no esconde ese tubo. Si falta una partida, alguien la paga por sorpresa.',
  },
  '0519-6': {
    prompt: 'Hay que dejar el proyecto de una reforma de cuadro listo para revisar.',
    steps: [
      'La memoria explica y el cálculo justifica sección y protecciones',
      'Planos, pliego y presupuesto cierran el resto de preguntas',
    ],
    result: 'Cada documento responde a una pregunta. Juntos forman el proyecto.',
  },
  '0519-7': {
    prompt: 'El cliente se queda con la vivienda y no sabe cuándo probar el diferencial.',
    steps: [
      'El manual dice el pulsador de prueba y cada cuánto usarlo',
      'Anotas qué no debe abrir y a quién llamar si salta',
    ],
    result: 'El anexo se entrega con la instalación, no se queda en la furgoneta.',
  },
  '0521-1': {
    prompt: 'Una cinta transportadora debe parar si se abre una puerta.',
    steps: [
      'El sensor de la puerta es la entrada',
      'El contactor del motor es el actuador que corta la potencia',
    ],
    result: 'La orden y la potencia no son el mismo cable. El sensor no alimenta el motor.',
  },
  '0521-2': {
    prompt: 'Hay que montar un cuadro de maniobra en un taller que aún está en obra.',
    steps: [
      'Primero bandeja y separación entre fuerza y señal',
      'El cuadro queda cableado antes de dar por cerrado el programa',
    ],
    result: 'El orden evita rehacer canalizaciones cuando el programa ya está probado.',
  },
  '0521-3': {
    prompt: 'Un motor debe seguir en marcha al soltar el pulsador de marcha.',
    steps: [
      'El pulsador de marcha da un impulso a la bobina del contactor',
      'Un contacto auxiliar del propio contactor se enclava en paralelo con marcha',
    ],
    result:
      'Paro abre el circuito de mando y el motor se queda quieto. Sin enclavamiento, solo dura el dedo.',
  },
  '0521-4': {
    prompt: 'El esquema dice que el pulsador de marcha entra en I0.0 del autómata.',
    steps: [
      'Cableas ese pulsador a I0.0 y lo rotulas',
      'El programa usa esa misma entrada, no otra libre',
    ],
    result:
      'Esquema y programa nombran lo mismo. Si no, la avería parece de software y es de borne.',
  },
  '0521-5': {
    prompt:
      'En un salón se quiere apagar todas las luces con un pulsador, sin tirar un cable de potencia hasta él.',
    steps: [
      'El pulsador va al bus o al mando',
      'La carga sigue saliendo de su automático y de su actuador',
    ],
    result: 'El mando es de señal. La potencia no cambia de sitio.',
  },
  '0521-6': {
    prompt: 'Una salida del autómata no mueve el contactor.',
    steps: [
      'Miras si el piloto de la entrada se enciende al pulsar',
      'Si la entrada entra y la salida no, el fallo está en el programa o en la bobina',
    ],
    result: 'Se separa “no llega la orden” de “la orden llega y el actuador no obedece”.',
  },
  '0521-7': {
    prompt:
      'Un contactor de un motor que arranca muchas veces al día lleva tres años sin revisión.',
    steps: [
      'Cuentas maniobras y miras contactos y bobina en la parada programada',
      'Guardas una copia del programa con fecha',
    ],
    result: 'El preventivo ocurre antes del fallo, con el cuadro sin tensión y anotado.',
  },
  '0602-1': {
    prompt: 'El lunes se empotran los tubos y el automático de 16 A no está en el almacén.',
    steps: [
      'El listado sale del proyecto, con pequeño material de más',
      'El pedido tiene que llegar antes de esa tarea, no el día de la puesta en marcha',
    ],
    result: 'Aprovisionar es que el material esté cuando el tajo lo necesita.',
  },
  '0602-2': {
    prompt: 'Llega una caja de automáticos y el albarán dice curva C de 16 A.',
    steps: [
      'Comparas marcado, curva, calibre y poder de corte con el pedido',
      'Si no coincide, no entra en la obra',
    ],
    result: 'Aceptar es comprobar. El albarán solo no basta.',
  },
  '0602-3': {
    prompt: 'El albañil cierra tabiques la semana que viene y aún no están las rozas.',
    steps: [
      'Las rozas y los tubos van antes del cierre',
      'Los mecanismos se dejan para cuando la pintura ya no los manche',
    ],
    result: 'El calendario del edificio manda el orden del montaje eléctrico.',
  },
  '0602-4': {
    prompt: 'Dos oficiales trabajan en la misma vivienda y no está claro quién hace el cuadro.',
    steps: [
      'Repartes tajos y el riesgo de cada uno',
      'Al final del día comparas lo hecho con lo previsto',
    ],
    result: 'Gestionar es repartir y comprobar, no solo estar presente.',
  },
  '0602-5': {
    prompt: 'La instalación de la vivienda está montada y el cliente quiere luz.',
    steps: [
      'Reúnes medidas, esquema final y manual',
      'El certificado y el trámite de Canarias que corresponda cierran la puesta en servicio',
    ],
    result: 'Sin esa documentación la instalación no se da por entregada.',
  },
  '0602-6': {
    prompt: 'Al desmontar un cuadro viejo sobran automáticos, cable y un equipo electrónico.',
    steps: [
      'Separas el residuo de aparato eléctrico del resto de la broza',
      'El plan de mantenimiento dice la próxima revisión del cuadro nuevo',
    ],
    result: 'El residuo sigue su circuito y el mantenimiento queda fechado.',
  },
  '0517-1': {
    prompt: 'En un edificio de viviendas hay que saber qué es la ICT antes de tocar una antena.',
    steps: [
      'Distingues recintos, registros y redes de radio, televisión y datos',
      'La red de telecomunicación no se trata como un circuito de enchufes',
    ],
    result: 'Cada elemento de la ICT tiene una función. No se mezclan con la fuerza.',
  },
  '0517-2': {
    prompt: 'Hay que dejar dibujada la ICT de un portal de ocho viviendas.',
    steps: [
      'Dimensionas captación, cabecera, distribución y tomas',
      'El plano usa la simbología de la norma y nombra los registros',
    ],
    result: 'La configuración se puede instalar sin adivinar el recorrido.',
  },
  '0517-3': {
    prompt: 'El mástil de antenas está anclado y falta la tierra.',
    steps: [
      'Anclas y pones a tierra el mástil antes de dar el montaje por bueno',
      'La fibra no se curva como un cable de fuerza, y no comparte tubo con la potencia',
    ],
    result: 'La captación queda mecánica y eléctricamente cerrada, separada de la red de 230 V.',
  },
  '0517-4': {
    prompt: 'En cabecera la potencia de una portadora es 10 veces la de referencia, 1 W.',
    steps: ['G = 10 · log10(P2 / P1)', 'G = 10 · log10(10 / 1)'],
    result: '10 dB. Ver la imagen en un televisor no sustituye la hoja de pruebas.',
    check: { formulaId: 'decibelios', known: { P2: 10, P1: 1 }, unknown: 'G', expected: 10 },
  },
  '0517-5': {
    prompt:
      'Todas las viviendas se quedan sin señal y una sola toma del primero también fallaba ayer.',
    steps: [
      'Si fallan todas, se mira la cabecera antes que cada derivación',
      'La toma suelta se anota en el historial con la medida',
    ],
    result: 'El fallo común está arriba. El fallo de una toma no justifica cambiar la cabecera.',
  },
  '0522-1': {
    prompt:
      'Desde el centro de transformación hasta el edificio hay una línea que no es la de la vivienda.',
    steps: [
      'Identificas apoyo o zanja, acometida y el cuadro de baja del centro',
      'Esa red alimenta acometidas. No es el C2 del piso',
    ],
    result: 'Se nombra cada tramo antes de calcular o de tocar.',
  },
  '0522-2': {
    prompt: 'Una red aérea de baja tensión alimenta varias acometidas en la misma calle.',
    steps: [
      'Anotas conductor, apoyos y cómo se protege respecto al centro',
      'La caída y la sección se miran en el tramo, no con la tabla de un enchufe',
    ],
    result: 'La red queda caracterizada: por dónde va, qué lleva y qué la protege.',
  },
  '0522-3': {
    prompt:
      'Un tramo monofásico de 20 m lleva 16 A, cos φ = 1, conductividad 48 y 6,9 V de caída admitida. Es la fórmula de enseñanza de la caída, no el límite de una red de distribución.',
    steps: ['S = 2 · L · I · cos φ / (γ · e)', 'S = 2 · 20 · 16 · 1 / (48 · 6,9)'],
    result:
      'Hacen falta unos 1,93 mm². La sección comercial será la que cubra ese número y el mínimo del reglamento de ese tramo.',
    check: {
      formulaId: 'seccion-caida',
      known: { L: 20, I: 16, cos: 1, gamma: 48, e: 6.9 },
      unknown: 'S',
      expected: drop,
    },
  },
  '0522-4': {
    prompt: 'Un transformador ideal de un centro pasa de 400 V a 230 V y en baja salen 20 A.',
    steps: ['V1 / V2 = I2 / I1', 'I1 = 230 · 20 / 400'],
    result:
      'En el primario circulan 11,5 A. Las celdas de media no se abren como un cuadro de vivienda.',
    check: {
      formulaId: 'transformador',
      known: { V1: 400, V2: 230, I2: 20 },
      unknown: 'I1',
      expected: 11.5,
    },
  },
  '0522-5': {
    prompt:
      'Hay que elegir un centro para una zona de viviendas: interior, en local, con varias salidas de baja.',
    steps: [
      'Fijas la potencia del transformador según la previsión',
      'Celdas, cuadro de baja y el esquema de interior quedan escritos',
    ],
    result:
      'La configuración dice potencia, envolvente y cuántas líneas salen. No es un croquis suelto.',
  },
  '0522-6': {
    prompt: 'El centro está montado y todavía no se puede conectar.',
    steps: [
      'Pruebas enclavamientos, tierra y las protecciones según el tipo de máquina',
      'El resultado se anota antes de la puesta en servicio',
    ],
    result: 'Sin el ensayo no hay puesta en marcha. El papel de la prueba forma parte del centro.',
  },
  '0523-1': {
    prompt: 'Te piden “domótica” para una nave con autómatas y para un piso con escenas de luz.',
    steps: [
      'El piso es domótica: sensores, escenas y un bus de vivienda',
      'La nave es automatización industrial, con otra escala y otro protocolo',
    ],
    result: 'No se usa el mismo esquema para las dos. Primero se nombra el sistema.',
  },
  '0523-2': {
    prompt: 'Un salón quiere una escena “cine”: bajan las persianas y se atenúan las luces.',
    steps: [
      'Cuentas sensores, actuadores de persiana y de luz, y la alimentación del bus',
      'La pasarela, si hace falta el móvil, se elige cuando los protocolos ya están claros',
    ],
    result: 'La escena es una orden conjunta. Cada actuador sigue siendo el de su carga.',
  },
  '0523-3': {
    prompt: 'Una máquina pequeña tiene 10 entradas digitales, 6 salidas y una sonda de 4-20 mA.',
    steps: [
      'Eliges un autómata con esas E/S y una entrada analógica, más reserva',
      'La alimentación del autómata y la de las salidas de potencia no se dan por la misma',
    ],
    result: 'El equipo cabe hoy y aguanta una ampliación pequeña sin cambiar de modelo.',
  },
  '0523-4': {
    prompt: 'Hay que configurar un piso: luces, persianas y un aviso al móvil.',
    steps: [
      'Asignas cada sensor y cada actuador a su dirección o canal',
      'Las escenas y la pasarela se prueban con el cliente delante',
    ],
    result: 'La configuración queda guardada y explicada. No vive solo en el mando del instalador.',
  },
  '0523-5': {
    prompt: 'Un edificio de oficinas quiere clima, luces y control de accesos en un solo puesto.',
    steps: [
      'Separas los sistemas y el protocolo de cada uno',
      'El puesto de control solo ve lo que las pasarelas le traducen',
    ],
    result: 'Inmótica es la escala del edificio. No es un pulsador de salón repetido cien veces.',
  },
  '0524-1': {
    prompt:
      'Te encargan “la instalación” de un local y todavía no sabes si es vivienda, local comercial o un enlace.',
    steps: [
      'Clasificas el tipo: enlace, interior de vivienda u otra instalación de baja tensión',
      'Cada tipo tiene su ITC y sus mínimos',
    ],
    result: 'Sin el tipo no se elige ni la previsión ni el esquema.',
  },
  '0524-2': {
    prompt: 'Un local húmedo y un garaje aparecen en el mismo proyecto.',
    steps: [
      'Miras la ITC del local especial antes de copiar un circuito de vivienda seca',
      'Grados de protección, volúmenes y el uso quedan escritos',
    ],
    result: 'El local manda el material. Un mecanismo de salón no vale por estar cerca.',
  },
  '0524-3': {
    prompt: 'Una línea trifásica de 400 V lleva 10 A con cos φ = 0,9. Quieres la potencia activa.',
    steps: ['P = √3 · VL · IL · cos φ', 'P = √3 · 400 · 10 · 0,9'],
    result: 'Unos 6235 W. La sección, además, tiene que cumplir el mínimo y la caída de su ITC.',
    check: {
      formulaId: 'potencia-trifasica',
      known: { V: 400, I: 10, cos: 0.9 },
      unknown: 'P',
      expected: Math.sqrt(3) * 400 * 10 * 0.9,
    },
  },
  '0524-4': {
    prompt: 'El cuadro de una vivienda tiene el general y los circuitos dibujados, sin calibres.',
    steps: [
      'Escribes IGA, diferenciales y el automático de cada circuito',
      'Compruebas que el de abajo corta antes cuando el defecto está abajo',
    ],
    result: 'Configurar es dibujo más números. Un unifilar sin calibres no se puede ejecutar.',
  },
  '0524-5': {
    prompt:
      'Una zona de 20 m² se proyecta a 300 lx. Cada luminaria da 2000 lm, con utilización 0,6 y mantenimiento 0,8. Esos factores son del proyecto, no un mínimo legal.',
    steps: ['N = E · S / (φ · Cu · fm)', 'N = 300 · 20 / (2000 · 0,6 · 0,8)'],
    result:
      'Hacen falta 6,25 luminarias: en la obra se redondea hacia arriba y se revisa el IP del exterior.',
    check: {
      formulaId: 'lumenes',
      known: { E: 300, S: 20, phi: 2000, cu: 0.6, fm: 0.8 },
      unknown: 'N',
      expected: 6.25,
    },
  },
  '0524-6': {
    prompt: 'Un tejado lleva 20 módulos de 400 W de pico.',
    steps: ['P = N · Pmod', 'P = 20 · 400'],
    result:
      '8000 W pico. El inversor y las protecciones de continua y de alterna se eligen aparte, y el autoconsumo sigue el RD 244/2019.',
    check: {
      formulaId: 'fotovoltaica',
      known: { N: 20, Pm: 400 },
      unknown: 'P',
      expected: 8000,
    },
  },
  '0524-7': {
    prompt:
      'Dos strings de 10 módulos de 400 W se quieren dejar configurados, en paralelo, hacia el mismo inversor.',
    steps: [
      'En serie se suman tensiones: compruebas el máximo del inversor en frío',
      'En paralelo se suman corrientes si las tensiones casan',
    ],
    result:
      'El campo sigue siendo 20 · 400 = 8000 W pico, con el punto de conexión y las protecciones de continua escritos.',
    check: {
      formulaId: 'fotovoltaica',
      known: { N: 20, Pm: 400 },
      unknown: 'P',
      expected: 8000,
    },
  },
}

export function exampleOf(id: string): WorkedExample {
  const found = EXAMPLES[id]
  if (!found) throw new Error(`Falta el ejemplo de ${id}`)
  return found
}
