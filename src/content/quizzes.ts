export type QuizItem = {
  question: string
  answer: string
}

export type QuizTopic = 'units' | 'cable' | 'clima' | 'cheats' | 'panel' | 'diagnostic' | 'arsenal'

export const QUIZZES: Record<QuizTopic, { title: string; items: QuizItem[] }> = {
  units: {
    title: 'Preguntas: voltios, amperios y vatios',
    items: [
      {
        question: '¿Qué es un voltio?',
        answer:
          'Es la presión con la que empuja la red. En un piso de España hay 230 V entre fase y neutro. No se usa 110 V.',
      },
      {
        question: '¿Qué es un amperio?',
        answer:
          'Es cuánta corriente pasa por el cable. El automático del cuadro tiene un número en amperios: si te pasas, corta.',
      },
      {
        question: '¿Qué es un vatio?',
        answer:
          'Es la potencia, el trabajo que hace el aparato. Sale en la pegatina: un horno puede poner 2000 W o 3500 W. Mil vatios son un kilovatio.',
      },
      {
        question: '¿Qué es un ohmio?',
        answer:
          'Es lo que frena el paso de la corriente. A la misma tensión, más ohmios significan menos amperios. Un cable largo y fino se comporta como más ohmios y por eso se pierde tensión.',
      },
      {
        question: 'Si tengo 230 V y 16 A, ¿cuánta potencia hay?',
        answer:
          '230 por 16 son 3680 W. Es la cuenta de la ley de Ohm cuando el factor de potencia es 1: la tensión por la corriente.',
      },
      {
        question: '¿Monofásica o trifásica en un piso?',
        answer:
          'Casi siempre monofásica: una fase y el neutro, 230 V. Trifásica son tres fases y 400 V entre ellas. Aparece en talleres, comunidades y en algunos coches o aerotermias grandes.',
      },
    ],
  },
  cable: {
    title: 'Preguntas: cable y automático',
    items: [
      {
        question: '¿Para qué sirve esta calculadora?',
        answer:
          'Para elegir el grosor del cable y el automático que lo protege. Un cable fino en una tirada larga se calienta y al final del recorrido llega menos tensión.',
      },
      {
        question: '¿Qué es el C1?',
        answer:
          'El circuito de las luces de una vivienda. La norma cuenta 200 W por punto, cable mínimo de 1,5 mm² y automático de 10 A, hasta 30 puntos.',
      },
      {
        question: '¿Qué es el C2?',
        answer:
          'Los enchufes de uso general. Cable mínimo de 2,5 mm², automático de 16 A y como mucho 20 tomas en ese circuito.',
      },
      {
        question: '¿Qué es el automático, el PIA?',
        answer:
          'El interruptor pequeño de un circuito. Corta si hay un cortocircuito o si enchufas más de lo que el cable aguanta. Su número en amperios no puede ser mayor que lo que el cable soporta.',
      },
      {
        question: '¿Qué es la caída de tensión?',
        answer:
          'La diferencia entre la tensión que sale del cuadro y la que llega al aparato. En los circuitos de una vivienda el máximo es el 3 %. En el cargador del coche, el 5 % desde el origen de ese circuito.',
      },
      {
        question: '¿Por qué a veces el cable de 2,5 mm² no basta en un enchufe?',
        answer:
          'Porque la distancia manda. A 16 A, una tirada corta cabe en 2,5 mm². Si el punto más lejos está a unos 30 m, la caída supera el 3 % y hay que subir a 4 mm².',
      },
    ],
  },
  clima: {
    title: 'Preguntas: aire y frío',
    items: [
      {
        question: '¿Qué es una frigoría?',
        answer:
          'Es otra forma de decir potencia de frío. Un kilovatio son 860 frigorías por hora. La calculadora enseña las dos.',
      },
      {
        question: '¿La potencia que sale de los metros cuadrados es definitiva?',
        answer:
          'No. Es una estimación para orientarte hacia un split de 2,5 o 3,5 kW. Un proyecto de verdad cuenta ventanas, muros y el reglamento térmico, no solo el volumen.',
      },
      {
        question: '¿Qué salto de temperatura es bueno en un split en frío?',
        answer:
          'Entre 8 y 14 grados, con el equipo ya estable unos 15 minutos y a plena carga. Menos de 6 suele ser poco gas, suciedad o el compresor modulando. Más de 18 apunta a poco caudal de aire.',
      },
      {
        question: '¿Y en una aerotermia?',
        answer:
          'El agua no salta 10 grados como el aire de un split. El diseño habitual ronda los 5 grados entre ida y retorno. Si se abre mucho más, suele faltar caudal.',
      },
      {
        question: '¿Puedo seguir instalando R410A en un split nuevo?',
        answer:
          'En un split simple nuevo de menos de 3 kg, no, desde el 1 de enero de 2025. El R410A se queda para mantener equipos que ya están puestos. El R32 sigue en splits aire-aire pequeños hasta finales de 2028.',
      },
      {
        question: '¿Qué miro si el aire arranca y no enfría?',
        answer:
          'Primero el filtro y las baterías. Luego el salto de aire. El gas y las tuercas abocardadas vienen después. Abrir el circuito del gas exige el certificado de gases fluorados.',
      },
    ],
  },
  cheats: {
    title: 'Preguntas: colores y cables',
    items: [
      {
        question: '¿De qué color es el neutro?',
        answer:
          'Azul claro. Si hay neutro, o si una fase puede pasar a neutro más adelante, ese conductor va en azul claro.',
      },
      {
        question: '¿De qué color es la tierra?',
        answer:
          'Verde y amarillo a rayas. No se usa para otra cosa. Es el camino seguro si un aparato tiene una derivación.',
      },
      {
        question: '¿Cuál es la fase 1, la 2 y la 3?',
        answer:
          'Por el convenio europeo: L1 marrón, L2 negro y L3 gris. El reglamento solo obliga a que las fases sean marrón o negro, y gris si hay que distinguir la tercera.',
      },
      {
        question: '¿Qué cable se pone dentro de casa, bajo tubo?',
        answer:
          'H07V-K o H07V-U, de cobre, aislado a 70 °C. En una derivación individual o en un local de pública concurrencia se pide libre de halógenos, tipo H07Z1-K o RZ1-K según el tramo.',
      },
      {
        question: '¿El par blanco y amarillo del cable KNX es otro bus?',
        answer:
          'No. El bus es el par rojo (positivo) y negro (negativo). Blanco y amarillo son reserva: se dejan sin conectar o se usan para otra tensión muy baja.',
      },
      {
        question: '¿Cuánto puede medir la tierra respecto a la fase?',
        answer:
          'Hasta 16 mm², la misma sección. Entre 16 y 35, la tierra es de 16 mm². Por encima, la mitad, subiendo a la sección comercial siguiente.',
      },
    ],
  },
  panel: {
    title: 'Preguntas: el cuadro',
    items: [
      {
        question: '¿Qué es el IGA?',
        answer:
          'El interruptor general. Corta toda la vivienda de una vez. En electrificación básica es de al menos 25 A; en elevada, 40 A.',
      },
      {
        question: '¿Qué es el diferencial?',
        answer:
          'Comprueba que la corriente que sale por la fase vuelve por el neutro. Si falta más de unos 30 mA, corta: esa corriente se está yendo a tierra, y puede estar pasando por una persona.',
      },
      {
        question: '¿Por qué no vale siempre el diferencial de toda la vida, el de clase AC?',
        answer:
          'El AC solo ve corriente alterna senoidal. Una aerotermia, un split inverter o un cargador de coche deforman esa corriente. Ahí hace falta clase A, F o B, según el aparato.',
      },
      {
        question: '¿En qué se diferencian las curvas B, C y D del automático?',
        answer:
          'En lo rápido que cortan un cortocircuito. La B es para resistencias y líneas largas. La C es la de uso general y la del coche. La D aguanta el pico de arranque de un motor.',
      },
      {
        question: '¿Por qué un Shelly no debe cortar la aerotermia directamente?',
        answer:
          'Porque el relé de la placa no está hecho para esos amperios. El Shelly manda la bobina de un contactor, y el contactor es el que corta la carga grande.',
      },
      {
        question: '¿Qué es un telerruptor?',
        answer:
          'Un interruptor con memoria: cada pulsación cambia de encendido a apagado. Varios pulsadores en paralelo encienden la misma luz desde sitios distintos. No se puede dejar el pulsador clavado: la bobina se quema.',
      },
    ],
  },
  diagnostic: {
    title: 'Preguntas: cuando algo salta',
    items: [
      {
        question: '¿Qué hago antes de medir un cable sin tensión?',
        answer:
          'Las cinco reglas: desconectar, impedir que alguien vuelva a dar tensión, comprobar que no hay tensión con un detector bipolar, poner a tierra y en cortocircuito si toca, y señalizar la zona.',
      },
      {
        question: '¿Qué significa que el diferencial salte al momento?',
        answer:
          'Suele haber una fuga franca. Se bajan los automáticos, se rearma el diferencial y se suben de uno en uno para ver qué circuito lo tira.',
      },
      {
        question: '¿Y si salta al rato, sin un aparato claro?',
        answer:
          'Puede ser humedad, o la suma de pequeñas fugas de muchos aparatos electrónicos. Una fuga permanente no debería pasar de unos 9 mA en un diferencial de 30 mA.',
      },
      {
        question:
          '¿Qué diferencia hay entre un automático que salta al instante y uno que salta a los minutos?',
        answer:
          'Al instante es el disparo magnético: cortocircuito. A los minutos es el térmico: demasiada carga, o una borna floja que se calienta.',
      },
      {
        question: '¿Con qué mido el aislamiento?',
        answer:
          'Sin tensión y sin aparatos enchufados, a 500 V en corriente continua, entre fase y tierra, neutro y tierra, y fase y neutro. En una instalación de hasta 500 V el mínimo es 0,5 megaohmios. Una instalación sana da mucho más.',
      },
      {
        question: '¿Puedo abrir el circuito de gas del aire para ver si falta refrigerante?',
        answer:
          'No, si no tienes el certificado de gases fluorados. Primero filtro, salto de aire y tensiones. El gas se recupera, no se tira.',
      },
    ],
  },
  arsenal: {
    title: 'Preguntas: qué comprar primero',
    items: [
      {
        question: '¿Por dónde empiezo a comprar?',
        answer:
          'Por el banco de casa: un cuadro de 24 módulos, un general, un diferencial de 30 mA tipo A, automáticos de 10, 16, 20 y 25 A, peine, un contactor y un telerruptor. Se alimenta desde un enchufe que ya tenga diferencial.',
      },
      {
        question: '¿Qué no puede faltar en el maletín para medir?',
        answer:
          'Un detector de tensión bipolar, un multímetro de verdadero valor eficaz y, para certificar, un comprobador de instalación. El buscapolos de neón no sirve para dar por muerta una línea.',
      },
      {
        question: '¿Por qué las punteras?',
        answer:
          'El cable flexible, sin una puntera bien prensada, se escapa del tornillo o hace mal contacto. Ese mal contacto es el que luego calienta el automático.',
      },
      {
        question: '¿Qué hace falta para el frío, antes de cargar gas?',
        answer:
          'Bomba de vacío de dos etapas, vacuómetro en micras, manómetros, abocardador con embrague, llaves dinamométricas y nitrógeno seco para la prueba de estanqueidad.',
      },
      {
        question: '¿Puedo practicar el cuadro con la luz de casa puesta en los cables?',
        answer:
          'No. El banco se cablea sin tensión. Cuando se prueba, sale de una toma protegida por un diferencial de 30 mA.',
      },
      {
        question: '¿El Shelly del banco va directo a una estufa?',
        answer:
          'No. Va a la bobina del contactor. El contactor es el que aguanta la corriente de la carga.',
      },
    ],
  },
}
