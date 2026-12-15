/*
 * Contenido · Chunks de inglés (actividad "chunks").
 * Formato campo por campo: ARQUITECTURA.md §5.2.
 * Para añadir: copia una entrada completa, cambia el id y los textos, guarda y recarga.
 * Marca la expresión dentro de los diálogos con [[ ]].
 */
App.contenido('chunks', [
  {
    id: 'here-s-the-thing',
    texto: "Here's the thing",
    significado: 'Lo que pasa es que / El punto es este',
    tipo: 'apertura',
    funcion: 'presentar el punto clave',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy común al hablar; en un correo entre colegas suena directo, pero aceptable.',
      situacion: 'Justo antes de decir lo que de verdad importa, casi siempre algo que complica lo anterior o que el otro no quiere oír.',
      conQuienSi: 'Amigos, compañeros de equipo, un profesor con el que ya tienes confianza.',
      conQuienNo: "En un ensayo o una carta formal. Ahí usa «The key point is» o «The problem is»."
    },
    porQue: "«The thing» es el asunto central. Al anunciarlo con «here's» («aquí está»), el hablante pide atención antes de soltarlo, como un redoble. Por eso casi siempre va seguido de una pausa o de dos puntos y de una idea que matiza lo dicho. Traducirlo como «aquí está la cosa» engaña: en español diríamos «lo que pasa es que» o «el tema es que».",
    contexto: [
      {
        titulo: 'Con un compañero de equipo',
        lineas: [
          { quien: 'A', texto: "So you'll have the report ready by Friday?" },
          { quien: 'B', texto: "I'd love to. [[Here's the thing]], though: I still don't have the data from the lab." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo te invita a un concierto el jueves. Quieres ir, pero tienes examen el viernes temprano. Respóndele.',
        estructura: "I'd love to. Here's the thing: + el problema concreto.",
        modelo: "I'd love to go. Here's the thing: I have a thermodynamics exam on Friday morning, and I haven't started studying."
      }
    ],
    relacionados: ['that-said']
  },
  {
    id: 'i-was-wondering-if',
    texto: 'I was wondering if',
    significado: 'Quería saber si / Me preguntaba si',
    tipo: 'apertura',
    funcion: 'pedir con cortesía',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Sirve igual en un correo que en persona.',
      situacion: 'Para pedir un favor, un permiso o información a alguien que no está obligado a dártelo.',
      conQuienSi: 'Profesores, jefes, personal administrativo, desconocidos, compañeros.',
      conQuienNo: 'Amigos cercanos y para algo trivial: «I was wondering if you could pass the salt» suena exageradamente ceremonioso.'
    },
    porQue: 'El pasado progresivo aquí no habla del pasado: aleja la petición del presente y la vuelve tentativa, así el otro puede decir que no sin incomodarse. Es la misma lógica del «quería pedirte» en español, que tampoco es pasado real. Por eso «I wonder if» suena más directo y «I was wondering if», más suave.',
    contexto: [
      {
        titulo: 'Correo a un profesor',
        lineas: [
          { texto: 'Dear Dr. Lee, [[I was wondering if]] you could extend the deadline for the lab report by two days. I was sick on Monday and missed the session.' }
        ]
      },
      {
        titulo: 'En la biblioteca',
        lineas: [
          { quien: 'A', texto: "Hi, [[I was wondering if]] this room is free after six." },
          { quien: 'B', texto: "It is. You just need to sign in at the front desk." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Escríbele a tu profesor para pedirle una asesoría esta semana sobre un tema que no entendiste.',
        estructura: 'I was wondering if + I could / you could + verbo en forma base + detalle.',
        modelo: 'I was wondering if I could come to your office hours on Thursday to go over problem set 4.'
      },
      {
        consigna: 'Pídele a un compañero que te pase sus apuntes de la clase que te perdiste.',
        estructura: 'I was wondering if + you could + verbo en forma base + detalle.',
        modelo: "I was wondering if you could send me your notes from Tuesday's lecture. I missed it because of a doctor's appointment."
      }
    ]
  },
  {
    id: 'that-said',
    texto: 'That said',
    significado: 'Dicho esto / Aun así',
    tipo: 'conector',
    funcion: 'matizar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Funciona hablado y escrito, incluso en textos semiformales.',
      situacion: 'Después de conceder un punto, para introducir una reserva o el otro lado del asunto.',
      conQuienSi: 'Casi con cualquiera: es seguro en clase, en el trabajo y en conversación.',
      conQuienNo: 'Cuando no hay contraste real. Si lo que sigue va en la misma dirección, usa «On top of that».'
    },
    porQue: "Es una forma recortada de «That (having been) said»: «una vez dicho eso». Reconoce lo anterior y anuncia un giro. No significa «eso dijo»: no hay nadie hablando, «that» es lo que acabas de decir tú.",
    contexto: [
      {
        titulo: 'Opinión sobre un lugar',
        lineas: [
          { texto: 'The new library is beautiful and really quiet. [[That said]], the wifi drops every twenty minutes, so I still study at home.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Da tu opinión sobre estudiar de noche: concede algo positivo y luego matízalo.',
        estructura: 'Afirmación positiva. That said, + la reserva.',
        modelo: "Studying at night works for me because the house is finally quiet. That said, I pay for it the next morning in my eight o'clock class."
      }
    ],
    relacionados: ['here-s-the-thing', 'on-top-of-that']
  },
  {
    id: 'on-top-of-that',
    texto: 'On top of that',
    significado: 'Además / Encima',
    tipo: 'conector',
    funcion: 'sumar un argumento',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. En escritura formal se prefiere «Moreover» o «In addition».',
      situacion: 'Cuando sumas un argumento, o una queja, a otro que ya dijiste.',
      conQuienSi: 'Amigos, compañeros, en una exposición oral.',
      conQuienNo: 'En un reporte técnico o un ensayo formal.'
    },
    porQue: 'Es una imagen física: pones una cosa encima de otra que ya estaba. Por eso suele acumular problemas y lleva un tono de «y por si fuera poco». Coincide bastante con el «encima» del español.',
    contexto: [
      {
        titulo: 'Contando un viaje',
        lineas: [
          { quien: 'A', texto: 'How was the trip?' },
          { quien: 'B', texto: 'Awful. The bus was two hours late. [[On top of that]], it started raining as soon as we got there.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta un día malo con al menos dos problemas.',
        estructura: 'Problema 1. On top of that, + problema 2.',
        modelo: 'My laptop died in the middle of my presentation. On top of that, I had left the charger at home.'
      }
    ],
    relacionados: ['that-said']
  },
  {
    id: 'kind-of',
    texto: 'kind of',
    significado: 'Medio / Algo / Más o menos',
    tipo: 'atenuador',
    funcion: 'suavizar',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Informal y muy frecuente al hablar; suele sonar «kinda». En escritura formal usa «somewhat» o «rather».',
      situacion: 'Para no sonar tajante: admitir algo, criticar con suavidad o expresar duda.',
      conQuienSi: 'Amigos, compañeros, conversación casual.',
      conQuienNo: 'En un ensayo o un correo formal. Y no lo pongas en cada frase: suena inseguro.'
    },
    porQue: "Literalmente es «un tipo de» («a kind of car»). Cuando se pone antes de un adjetivo o un verbo («kind of tired») deja de clasificar y pasa a rebajar: «medio cansado». Si lo traduces como «tipo de» en ese uso, la frase no tiene sentido.",
    contexto: [
      {
        titulo: 'Después del cine',
        lineas: [
          { quien: 'A', texto: 'Did you like the movie?' },
          { quien: 'B', texto: 'It was [[kind of]] slow at the beginning, but the ending was great.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero de equipo te pregunta qué opinas de su presentación. Tienes una crítica, pero quieres ser amable.',
        estructura: 'It was kind of + adjetivo, but + algo positivo.',
        modelo: 'It was kind of long, but the examples in the middle were really clear.'
      },
      {
        consigna: 'Un amigo te llama tarde. Dile que estás cansado sin sonar dramático y propone hablar mañana.',
        estructura: "I'm kind of + adjetivo + right now. + propuesta.",
        modelo: "I'm kind of tired right now. Can we talk tomorrow after class?"
      }
    ],
    relacionados: ['i-might-be-wrong-but']
  },
  {
    id: 'i-might-be-wrong-but',
    texto: 'I might be wrong, but',
    significado: 'Puede que me equivoque, pero',
    tipo: 'atenuador',
    funcion: 'suavizar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Útil en clase, en juntas y en discusiones.',
      situacion: 'Antes de corregir a alguien, dar una opinión contraria o señalar un error.',
      conQuienSi: 'Profesores, compañeros, gente con más experiencia que tú.',
      conQuienNo: "Cuando estás seguro y hay algo en juego (un dato crítico, una cuestión de seguridad). Ahí di «I'm pretty sure» para no restarle fuerza."
    },
    porQue: 'Es cortesía estratégica: te bajas de la certeza antes de contradecir, para que el otro no lo sienta como ataque. Casi nunca expresa duda real; lo que sigue suele ser una opinión firme. «Might» es más suave que «may».',
    contexto: [
      {
        titulo: 'Organizando una entrega',
        lineas: [
          { quien: 'A', texto: 'So the deadline is next Monday.' },
          { quien: 'B', texto: '[[I might be wrong, but]] I think the syllabus says this Friday.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En una reunión de equipo alguien propone un método que crees que no va a funcionar. Dilo sin sonar agresivo.',
        estructura: 'I might be wrong, but I think + opinión + because + razón.',
        modelo: "I might be wrong, but I think that method won't scale, because we'd have to recalculate everything by hand."
      }
    ],
    relacionados: ['kind-of']
  },
  {
    id: 'fair-enough',
    texto: 'Fair enough',
    significado: 'Está bien / Tiene sentido / Va',
    tipo: 'fórmula',
    funcion: 'aceptar un argumento',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal. Muy británico, pero se entiende en todas partes.',
      situacion: 'Cuando el otro da una razón y decides no discutirla.',
      conQuienSi: 'Amigos, compañeros.',
      conQuienNo: "Con un profesor o un jefe que te da una instrucción: puede sonar a que le das permiso. Ahí usa «That makes sense»."
    },
    porQue: "«Fair» es «justo, razonable» y «enough», «suficiente»: lo que dijiste es lo bastante razonable como para no discutirlo. Acepta, pero no siempre con entusiasmo; a veces suena a «ok, no insisto». No es un juicio moral sobre la justicia.",
    contexto: [
      {
        titulo: 'Plan cancelado',
        lineas: [
          { quien: 'A', texto: "I can't come tonight, I have to finish the lab report." },
          { quien: 'B', texto: '[[Fair enough]]. Next week, then?' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu amigo cancela el plan porque le tocó trabajar. Acepta su razón y propone otra fecha.',
        estructura: 'Fair enough. + propuesta alternativa.',
        modelo: 'Fair enough. How about Saturday afternoon instead?'
      }
    ],
    relacionados: ['no-worries']
  },
  {
    id: 'no-worries',
    texto: 'No worries',
    significado: 'No te preocupes / No pasa nada / De nada',
    tipo: 'fórmula',
    funcion: 'quitar importancia',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Informal. Normal en mensajes y en conversación.',
      situacion: 'Para responder a un «sorry» o a un «thanks» cuando el asunto es pequeño.',
      conQuienSi: 'Amigos, compañeros, desconocidos en situaciones casuales.',
      conQuienNo: "Si la disculpa es por algo serio: suena a que lo minimizas. Ahí di «I appreciate you saying that»."
    },
    porQue: "Es una elipsis de «There are no worries» («no hay de qué preocuparse»). Viene del inglés australiano y se extendió. Sirve para responder a una disculpa y también a un agradecimiento, algo que el «no te preocupes» del español no siempre cubre.",
    contexto: [
      {
        titulo: 'Llegando tarde',
        lineas: [
          { quien: 'A', texto: "Sorry I'm late, the metro was packed." },
          { quien: 'B', texto: '[[No worries]], we just started.' }
        ]
      },
      {
        titulo: 'Después de pasar apuntes',
        lineas: [
          { quien: 'A', texto: 'Thanks for sending me your notes.' },
          { quien: 'B', texto: '[[No worries]]. Good luck tomorrow!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero se disculpa por contestar tu mensaje dos días tarde. Respóndele con naturalidad y retoma el tema.',
        estructura: 'No worries. + retomar el asunto.',
        modelo: 'No worries! Did you get a chance to look at the circuit diagram?'
      }
    ],
    relacionados: ['fair-enough']
  }
]);
