import { topic } from '../model.ts'

const ohmCheck = { formulaId: 'ohm', known: { I: 10, R: 23 }, unknown: 'V', expected: 230 }

export const topics0520 = [
  topic({
    id: '0520-1',
    title: 'Determina los parámetros de circuitos de corriente alterna',
    idea: 'En casa la tensión que usas es la eficaz, 230 V, a 50 Hz. La oposición total del circuito es la impedancia, no solo la resistencia.',
    definitions: [
      {
        term: 'Valor eficaz',
        text: 'El valor de continua que calienta igual que esa alterna. La red habla en eficaces.',
      },
      {
        term: 'Frecuencia',
        text: 'Cuántas veces por segundo se repite la onda. En España son 50 Hz.',
      },
      {
        term: 'Impedancia',
        text: 'La oposición total: resistencia y reactancia juntas, en ohmios.',
      },
    ],
    formulaIds: ['ohm', 'potencia-activa', 'impedancia'],
    example: {
      prompt: 'Una resistencia de 23 Ω lleva 10 A. ¿Qué tensión hay?',
      steps: ['V = I · R', 'V = 10 · 23'],
      result: '230 V.',
      check: ohmCheck,
    },
    mistakes: [
      'Usar el valor de pico (230 · √2) como si fuera la tensión de la red.',
      'Sumar reactancia y resistencia en línea recta, sin el triángulo.',
      'Olvidar el factor de potencia al pasar de voltios y amperios a vatios.',
    ],
    quiz: [
      {
        question: '¿Qué valor de tensión usa normalmente un cálculo de la red?',
        options: ['El de pico', 'El eficaz', 'El instantáneo máximo', 'El de pico a pico'],
        correct: 1,
        why: '230 V es un valor eficaz. El pico es más alto, unos 325 V.',
      },
      {
        question: '¿Cuánto es la frecuencia de la red en España?',
        options: ['60 Hz', '50 Hz', '100 Hz', '400 Hz'],
        correct: 1,
        why: 'La red europea trabaja a 50 Hz.',
      },
      {
        question: 'Si R = 23 Ω e I = 10 A, ¿cuánto es V?',
        options: ['2,3 V', '33 V', '230 V', '2300 V'],
        correct: 2,
        why: 'V = I · R = 10 · 23 = 230 V.',
      },
      {
        question: '¿Qué letra usa la impedancia?',
        options: ['P', 'Z', 'Q', 'S'],
        correct: 1,
        why: 'Z es la impedancia, en ohmios. S es la potencia aparente.',
      },
      {
        question: 'La potencia activa en monofásica es…',
        options: ['V · I', 'V · I · cos φ', 'V / I', 'I · R · f'],
        correct: 1,
        why: 'Sin el coseno estás contando también la potencia que vuelve a la red.',
      },
      {
        question: 'Un error típico con la reactancia es…',
        options: [
          'Medirla en ohmios',
          'Sumarla a la resistencia como si fueran dos tramos en serie rectos',
          'Depende de la frecuencia',
          'La bobina la sube al subir la frecuencia',
        ],
        correct: 1,
        why: 'Resistencia y reactancia forman un triángulo. No se suman en línea.',
      },
    ],
  }),
  topic({
    id: '0520-2',
    title: 'Determina las características de las máquinas rotativas de corriente alterna',
    idea: 'Un motor asíncrono gira un poco más despacio que el campo magnético. Esa diferencia es el deslizamiento.',
    definitions: [
      {
        term: 'Velocidad de sincronismo',
        text: 'La velocidad del campo giratorio. ns = 60 · f / p, con p pares de polos.',
      },
      {
        term: 'Deslizamiento',
        text: 'Lo que el rotor se retrasa respecto al campo, en tanto por uno.',
      },
      {
        term: 'Par de polos',
        text: 'Un norte y un sur. Con 50 Hz y un par, el sincronismo es 3000 rpm. Con dos pares, 1500 rpm.',
      },
    ],
    formulaIds: ['sincronismo', 'deslizamiento', 'corriente-motor'],
    example: {
      prompt: 'Motor de 50 Hz y 2 pares de polos, girando a 1450 rpm. ¿Cuál es el deslizamiento?',
      steps: ['ns = 60 · 50 / 2 = 1500 rpm', 's = (1500 − 1450) / 1500'],
      result: '0,033, un 3,3 %.',
      check: {
        formulaId: 'deslizamiento',
        known: { ns: 1500, n: 1450 },
        unknown: 's',
        expected: 50 / 1500,
      },
    },
    mistakes: [
      'Contar polos en vez de pares de polos en ns = 60 f / p.',
      'Creer que el rotor de un asíncrono gira a la velocidad de sincronismo.',
      'Olvidar el rendimiento al calcular la corriente desde la potencia de la placa.',
    ],
    quiz: [
      {
        question: 'A 50 Hz y 2 pares de polos, ¿cuál es ns?',
        options: ['3000 rpm', '1500 rpm', '1000 rpm', '750 rpm'],
        correct: 1,
        why: 'ns = 60 · 50 / 2 = 1500 rpm.',
      },
      {
        question: 'El deslizamiento de un asíncrono en marcha es…',
        options: ['Cero', 'Mayor que 1', 'Un poco mayor que cero', 'Negativo siempre'],
        correct: 2,
        why: 'El rotor va detrás del campo. Si s fuera 0, no habría par.',
      },
      {
        question: 'p en la fórmula de sincronismo son…',
        options: ['Polos sueltos', 'Pares de polos', 'Fases', 'Hercios'],
        correct: 1,
        why: 'Si cuentas polos y no pares, la velocidad te sale la mitad.',
      },
      {
        question: 'La corriente de un motor trifásico baja si…',
        options: [
          'Baja la tensión y se mantiene la potencia',
          'Sube el rendimiento',
          'Baja el factor de potencia',
          'Sube la potencia útil',
        ],
        correct: 1,
        why: 'I = P / (√3 · V · cos φ · η). Si η sube, I baja.',
      },
      {
        question: 'Un motor que gira a ns exactamente, con carga, en la práctica…',
        options: [
          'Es el caso normal',
          'No entrega par como asíncrono',
          'Está en cortocircuito',
          'Es un transformador',
        ],
        correct: 1,
        why: 'El asíncrono necesita deslizamiento para inducir corriente en el rotor.',
      },
      {
        question: '50 Hz y 1 par de polos dan…',
        options: ['1500 rpm', '3000 rpm', '1000 rpm', '6000 rpm'],
        correct: 1,
        why: 'ns = 60 · 50 / 1 = 3000 rpm.',
      },
    ],
  }),
  topic({
    id: '0520-3',
    title: 'Caracteriza transformadores trifásicos',
    idea: 'En un transformador ideal, la relación de tensiones es la de espiras. La corriente va al revés: el lado de menos tensión lleva más corriente.',
    definitions: [
      {
        term: 'Primario',
        text: 'El lado por donde entra la energía, normalmente el de más tensión.',
      },
      { term: 'Secundario', text: 'El lado por donde sale hacia la carga.' },
      {
        term: 'Relación de transformación',
        text: 'V1 / V2, igual a N1 / N2 en el transformador ideal.',
      },
    ],
    formulaIds: ['transformador'],
    example: {
      prompt:
        'Primario a 400 V con 11,5 A. El secundario da 20 A. ¿Qué tensión hay en el secundario si es ideal?',
      steps: ['V1 / V2 = I2 / I1', 'V2 = 400 · 11,5 / 20'],
      result: '230 V.',
      check: {
        formulaId: 'transformador',
        known: { V1: 400, I1: 11.5, I2: 20 },
        unknown: 'V2',
        expected: 230,
      },
    },
    mistakes: [
      'Creer que el lado de 230 V lleva menos corriente que el de 400 V.',
      'Usar la relación de un transformador real, con pérdidas, como si fuera exacta.',
      'Olvidar que la potencia aparente, descontando pérdidas, se conserva en orden de magnitud.',
    ],
    quiz: [
      {
        question: 'Si V1 / V2 = 2, la corriente del secundario respecto al primario es…',
        options: ['La mitad', 'El doble', 'Igual', 'Cuatro veces menor'],
        correct: 1,
        why: 'V1 / V2 = I2 / I1. Si la tensión baja a la mitad, la corriente sube al doble.',
      },
      {
        question: 'En el transformador ideal, N1 / N2 es igual a…',
        options: ['I1 / I2', 'V1 / V2', 'V1 · V2', 'R1 / R2 siempre'],
        correct: 1,
        why: 'La relación de espiras es la relación de tensiones.',
      },
      {
        question: '400 V, 11,5 A en primario y 20 A en secundario dan un secundario de…',
        options: ['115 V', '230 V', '400 V', '800 V'],
        correct: 1,
        why: 'V2 = 400 · 11,5 / 20 = 230 V.',
      },
      {
        question: 'El ensayo en vacío de un transformador sirve sobre todo para ver…',
        options: [
          'La corriente de cortocircuito de la red',
          'La relación y las pérdidas en el hierro',
          'El automático del cuadro',
          'El deslizamiento',
        ],
        correct: 1,
        why: 'En vacío casi no hay corriente de carga. Se ve la relación y la rama de vacío.',
      },
      {
        question: 'Un transformador no cambia…',
        options: [
          'La tensión',
          'La corriente',
          'La frecuencia',
          'La sección de los cables de salida',
        ],
        correct: 2,
        why: '50 Hz entran y 50 Hz salen. Lo que cambia es tensión y corriente.',
      },
      {
        question: 'Si el secundario está en cortocircuito franco, la corriente…',
        options: [
          'Es cero',
          'La limita la impedancia interna',
          'Es la de vacío',
          'No depende del primario',
        ],
        correct: 1,
        why: 'Por eso el ensayo de cortocircuito mide la impedancia de pérdidas.',
      },
    ],
  }),
  topic({
    id: '0520-4',
    title: 'Realiza medidas de instalaciones electrotécnicas',
    idea: 'Cada medida tiene su aparato y su momento. Sin tensión se mide aislamiento y continuidad. Con tensión, tensión e intensidad.',
    definitions: [
      {
        term: 'Polímetro',
        text: 'Mide tensión, corriente pequeña y resistencia. Se elige la magnitud antes de tocar.',
      },
      {
        term: 'Pinza amperimétrica',
        text: 'Abraza el cable y lee la corriente sin abrir el circuito.',
      },
      {
        term: 'Medidor de aislamiento',
        text: 'Aplica una tensión continua de prueba, a menudo 500 V, y lee megaohmios.',
      },
    ],
    formulaIds: ['ohm'],
    example: {
      prompt: 'Mides 230 V en una resistencia de 23 Ω. ¿Qué corriente esperas?',
      steps: ['I = V / R', 'I = 230 / 23'],
      result: '10 A.',
      check: { formulaId: 'ohm', known: { V: 230, R: 23 }, unknown: 'I', expected: 10 },
    },
    mistakes: [
      'Medir ohmios con el circuito en tensión.',
      'Poner el polímetro en corriente y ponerlo en paralelo como si fuera un voltímetro.',
      'Dar por buena una tierra sin medirla, solo por ver el cable verde y amarillo.',
    ],
    quiz: [
      {
        question: 'El aislamiento se mide…',
        options: [
          'Con la línea en servicio y cargas conectadas',
          'Sin tensión y sin receptores',
          'Con la pinza abrazando fase y neutro',
          'Con un buscapolos de neón',
        ],
        correct: 1,
        why: 'El medidor inyecta su propia tensión. La red tiene que estar muerta y los aparatos fuera.',
      },
      {
        question: 'Para leer la corriente de un cable sin soltarlo usas…',
        options: ['El óhmetro', 'La pinza', 'El telurómetro en paralelo', 'Un vatímetro de cuadro'],
        correct: 1,
        why: 'La pinza lee el campo alrededor del conductor.',
      },
      {
        question: '230 V y 23 Ω equivalen a…',
        options: ['0,1 A', '10 A', '23 A', '253 A'],
        correct: 1,
        why: 'I = 230 / 23 = 10 A.',
      },
      {
        question: 'Antes de medir continuidad de un conductor debes…',
        options: [
          'Dejar la tensión puesta para ver el circuito',
          'Asegurar que no hay tensión',
          'Medir primero el aislamiento a 1000 V en carga',
          'Puente la protección',
        ],
        correct: 1,
        why: 'El óhmetro se estropea, y tú también, si el circuito está vivo.',
      },
      {
        question: 'La pinza de fugas abraza…',
        options: [
          'Solo la fase',
          'Fase y neutro juntos',
          'Solo la tierra',
          'Los tres de fase por separado y se suman a mano',
        ],
        correct: 1,
        why: 'Si fase y neutro van juntos, lo que queda es la corriente que se escapa.',
      },
      {
        question: 'Un valor de aislamiento de 0 Ω indica…',
        options: [
          'Aislamiento excelente',
          'Un contacto franco o el medidor mal puesto',
          'Que la tierra es buena',
          'Que la frecuencia es 50 Hz',
        ],
        correct: 1,
        why: 'Cero ohmios es un camino metálico, no un aislante.',
      },
    ],
  }),
  topic({
    id: '0520-5',
    title: 'Caracteriza circuitos electrónicos analógicos',
    idea: 'Lo analógico varía de forma continua. Un divisor de tensión reparte los voltios en proporción a las resistencias, si no hay carga.',
    definitions: [
      {
        term: 'Señal analógica',
        text: 'Puede tomar cualquier valor dentro de un margen, no solo cero y uno.',
      },
      {
        term: 'Divisor de tensión',
        text: 'Dos resistencias en serie. La salida es la fracción que cae en la de abajo.',
      },
      { term: 'Diodo', text: 'Deja pasar la corriente en un sentido y la frena en el otro.' },
    ],
    formulaIds: ['divisor', 'tau'],
    example: {
      prompt: '12 V, R1 = 20 Ω arriba y R2 = 10 Ω abajo, sin carga. ¿Cuánto hay en R2?',
      steps: ['Vo = Vi · R2 / (R1 + R2)', 'Vo = 12 · 10 / 30'],
      result: '4 V.',
      check: {
        formulaId: 'divisor',
        known: { Vi: 12, R1: 20, R2: 10 },
        unknown: 'Vo',
        expected: 4,
      },
    },
    mistakes: [
      'Usar el divisor cuando la carga es pequeña y se lleva corriente.',
      'Invertir R1 y R2 en la fórmula.',
      'Medir una señal pequeña con la escala de 230 V y darla por cero.',
    ],
    quiz: [
      {
        question: 'En un divisor sin carga, si R2 es un tercio del total, Vo es…',
        options: ['Vi', 'Vi / 3', '3 · Vi', 'Cero'],
        correct: 1,
        why: 'La salida es la fracción de resistencia de abajo.',
      },
      {
        question: '12 V, R1 = 20 Ω y R2 = 10 Ω dan…',
        options: ['2 V', '4 V', '8 V', '12 V'],
        correct: 1,
        why: '12 · 10 / 30 = 4 V.',
      },
      {
        question: 'Una señal analógica…',
        options: [
          'Solo vale 0 o 1',
          'Puede variar de forma continua',
          'No se puede medir',
          'Siempre es 230 V',
        ],
        correct: 1,
        why: 'Esa es la diferencia con la señal digital.',
      },
      {
        question: 'El diodo conduce…',
        options: [
          'Igual en los dos sentidos',
          'Sobre todo en un sentido',
          'Solo en alterna de 50 Hz',
          'Solo si está en paralelo con la red',
        ],
        correct: 1,
        why: 'Por eso sirve para rectificar.',
      },
      {
        question: 'τ = R · C es…',
        options: [
          'La tensión de pico',
          'La constante de tiempo',
          'La frecuencia de red',
          'La potencia',
        ],
        correct: 1,
        why: 'En un RC, τ dice lo rápido que carga o descarga el condensador.',
      },
      {
        question: 'Si conectas una carga fuerte al divisor, la tensión de salida…',
        options: [
          'Sube siempre',
          'Baja respecto al cálculo sin carga',
          'No cambia nunca',
          'Se hace igual a Vi',
        ],
        correct: 1,
        why: 'La carga queda en paralelo con R2 y el reparto cambia.',
      },
    ],
  }),
  topic({
    id: '0520-6',
    title: 'Caracteriza circuitos electrónicos digitales',
    idea: 'Lo digital trabaja con niveles: un 0 y un 1. Una puerta lógica combina esos niveles. El autómata habla este idioma.',
    definitions: [
      { term: 'Bit', text: 'Un dígito que solo puede ser 0 o 1.' },
      { term: 'Puerta AND', text: 'La salida es 1 solo si todas las entradas son 1.' },
      { term: 'Puerta OR', text: 'La salida es 1 si alguna entrada es 1.' },
    ],
    formulaIds: [],
    example: {
      prompt: 'Una AND tiene entradas 1 y 0. ¿Qué sale?',
      steps: ['AND exige que todas valgan 1', 'Hay un 0'],
      result: 'La salida es 0.',
    },
    mistakes: [
      'Confundir AND con OR.',
      'Olvidar que el nivel eléctrico (0 V o 24 V) depende de la familia, no del nombre del bit.',
      'Cablear una entrada al aire y esperar un 0 estable.',
    ],
    quiz: [
      {
        question: 'AND con entradas 1 y 1 da…',
        options: ['0', '1', '2', 'Indefinido'],
        correct: 1,
        why: 'Las dos son 1, así que la salida es 1.',
      },
      {
        question: 'OR con entradas 0 y 1 da…',
        options: ['0', '1', 'La suma analógica', 'Alta impedancia siempre'],
        correct: 1,
        why: 'Basta una entrada a 1.',
      },
      {
        question: 'Un bit puede valer…',
        options: ['Cualquier tensión', 'Solo 0 o 1', 'De 0 a 230', 'Solo frecuencia'],
        correct: 1,
        why: 'Eso es lo digital frente a lo analógico.',
      },
      {
        question: 'Dejar una entrada digital al aire es…',
        options: [
          'La forma correcta de poner un 0',
          'Una fuente de estados aleatorios',
          'Igual que conectarla a tierra siempre',
          'Obligatorio en un PLC',
        ],
        correct: 1,
        why: 'Una entrada al aire capta ruido. Se ata al nivel que toque.',
      },
      {
        question: 'NOT de 1 es…',
        options: ['1', '0', '2', '24 V siempre'],
        correct: 1,
        why: 'El inversor cambia el bit.',
      },
      {
        question: 'El autómata y la electrónica digital se entienden con…',
        options: [
          'Valores continuos de 0 a 10 V solamente',
          'Niveles altos y bajos',
          'Solo corriente alterna de 50 Hz',
          'Potencia aparente',
        ],
        correct: 1,
        why: 'Aunque la entrada sea de 24 V, para el programa es un 0 o un 1.',
      },
    ],
  }),
]
