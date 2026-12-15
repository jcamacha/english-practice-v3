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
      registro: 'Informal a neutro. Común al hablar; en mensajes de trabajo con colegas funciona bien, sin sonar brusco.',
      situacion: 'Justo antes de soltar el dato que cambia la jugada, casi siempre un problema o una condición que el otro no esperaba.',
      conQuienSi: 'Amigos, compañeros de equipo, un jefe o profesor con el que ya hay confianza.',
      conQuienNo: "En un ensayo académico o una carta formal. Ahí usa «The key point is» o «The main issue is»."
    },
    porQue: "«The thing» es el asunto central. Al presentarlo con «here's» («aquí está»), pides atención antes de dar el golpe, como quien pone las cartas sobre la mesa. Traducirlo como «aquí está la cosa» suena raro en español: equivale a «lo que pasa es que» o «el detalle es que».",
    contexto: [
      {
        titulo: 'Entrega del reporte',
        lineas: [
          { quien: 'A', texto: "So you'll have the quarterly report ready by Friday?" },
          { quien: 'B', texto: "I'd love to. [[Here's the thing]], though: I still don't have the numbers from accounting." }
        ]
      },
      {
        titulo: 'Compartiendo departamento',
        lineas: [
          { quien: 'A', texto: 'That apartment near the park looks cheap.' },
          { quien: 'B', texto: 'Yeah, it looks great online.' },
          { quien: 'A', texto: "[[Here's the thing]]: there's no elevator and it's on the fifth floor." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo te invita a cenar el jueves, pero tienes una entrega el viernes temprano. Explícale el freno sin sonar seco.',
        estructura: "I'd love to, but here's the thing: + el problema concreto.",
        modelo: "I'd love to go, but here's the thing: I have a client demo at eight on Friday and my slides aren't ready."
      },
      {
        consigna: 'Tu compañero quiere usar una app gratis para el proyecto grupal, pero viste una limitación importante. Cuéntaselo.',
        estructura: "That tool looks good. Here's the thing, though: + la limitación.",
        modelo: "That tool looks good. Here's the thing, though: the free plan only lets two people edit at the same time."
      }
    ],
    relacionados: ['the-thing-is', 'that-said']
  },
  {
    id: 'i-was-wondering-if',
    texto: 'I was wondering if',
    significado: 'Quería saber si / Me preguntaba si',
    tipo: 'apertura',
    funcion: 'pedir con cortesía',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Funciona igual en persona, por teléfono o en correo profesional.',
      situacion: 'Cuando pides un favor, una prórroga o un dato a alguien que no tiene obligación de decir que sí.',
      conQuienSi: 'Profesores, jefes, personal de ventanilla, clientes, conocidos.',
      conQuienNo: 'Amigos cercanos en cosas mínimas: «I was wondering if you could pass the salsa» suena teatral.'
    },
    porQue: 'El pasado continuo aquí no habla de ayer: aleja la petición del momento actual y la vuelve tentativa para darle salida fácil al otro. Es la misma cortesía del «quería pedirte» en español, que tampoco es pasado real. «I wonder if» suena más directo; «I was wondering if», más suave.',
    contexto: [
      {
        titulo: 'Pidiendo asesoría',
        lineas: [
          { quien: 'A', texto: 'Hi, Dr. Morales. Do you have a minute?' },
          { quien: 'B', texto: 'Sure, come on in. What can I help you with?' },
          { quien: 'A', texto: '[[I was wondering if]] you could review my thesis outline before Friday.' }
        ]
      },
      {
        titulo: 'En recepción de hotel',
        lineas: [
          { quien: 'A', texto: 'Excuse me, [[I was wondering if]] late checkout is available tomorrow.' },
          { quien: 'B', texto: 'Let me check your room number. Until one is free of charge.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a tu jefe cambiar tu día libre del viernes al lunes por un trámite médico.',
        estructura: 'I was wondering if I could + verbo en forma base + detalle.',
        modelo: 'I was wondering if I could swap my day off from Friday to Monday because I have a dentist appointment.'
      },
      {
        consigna: 'Pregúntale a una vecina si puede recibir un paquete por ti mientras estás en el trabajo.',
        estructura: 'I was wondering if you could + verbo en forma base + detalle.',
        modelo: "I was wondering if you could hold a package for me this afternoon while I'm at the office."
      }
    ],
    relacionados: ['do-you-mind-if', 'would-you-happen-to-know', 'sorry-to-bother-you']
  },
  {
    id: 'by-the-way',
    texto: 'By the way',
    significado: 'Por cierto / A propósito',
    tipo: 'apertura',
    funcion: 'cambiar o enlazar tema',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Sirve en charla casual, mensajes de texto y correos cotidianos.',
      situacion: 'Para meter un tema distinto que acabas de recordar en medio de otra plática o al final de un mensaje.',
      conQuienSi: 'Amigos, colegas, familia, conocidos.',
      conQuienNo: 'En un informe técnico formal para introducir un tema central: «by the way» hace que parezca un dato secundario.'
    },
    porQue: 'Literalmente es «junto al camino» («by the way»): algo que recoges de paso mientras vas hacia otro lado. Por eso sirve tanto para avisar que te desvías un segundo del tema principal y luego puedes volver a él.',
    contexto: [
      {
        titulo: 'Saliendo de la oficina',
        lineas: [
          { quien: 'A', texto: 'See you tomorrow at nine, then.' },
          { quien: 'B', texto: 'Yep. Oh, [[by the way]], did you get the email about the parking change?' },
          { quien: 'A', texto: 'Good catch, I forgot to read it.' }
        ]
      },
      {
        titulo: 'Planeando la cena',
        lineas: [
          { quien: 'A', texto: 'I bought pasta and tomatoes for tonight.' },
          { quien: 'B', texto: "Awesome. [[By the way]], Marta's bringing dessert, so don't worry about that." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Estás terminando una llamada de trabajo y te acuerdas de preguntar si ya mandaron la factura. Agrégalo.',
        estructura: 'Despedida breve. Oh, by the way, + pregunta.',
        modelo: 'Talk to you on Monday. Oh, by the way, did finance already send the invoice for March?'
      },
      {
        consigna: 'Le confirmas a un amigo la hora del partido y aprovechas para avisarle que cambiaron la cancha.',
        estructura: 'Confirmación. By the way, + aviso nuevo.',
        modelo: "I'll be there at seven. By the way, they moved our game to the indoor court."
      }
    ],
    relacionados: ['before-i-forget', 'speaking-of-which']
  },
  {
    id: 'speaking-of-which',
    texto: 'Speaking of which',
    significado: 'Ahora que lo mencionas / Hablando de eso',
    tipo: 'apertura',
    funcion: 'cambiar o enlazar tema',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Suena natural y ágil al hablar; también funciona en chats o correos relajados.',
      situacion: 'Cuando la otra persona nombra algo (o alguien) y tú lo aprovechas para sacar un tema conectado con eso.',
      conQuienSi: 'Cualquiera en una conversación fluida: amigos, compañeros, clientes conocidos.',
      conQuienNo: 'Si nadie mencionó nada relacionado antes: sin antecedente, «which» queda colgado en el aire.'
    },
    porQue: 'Es un recorte de «Speaking of which thing you just mentioned»: «hablando de lo cual». El pronombre «which» apunta directo a lo último que sonó en la frase anterior, así que evita repetir la palabra completa.',
    contexto: [
      {
        titulo: 'Sobre el tráfico y el metro',
        lineas: [
          { quien: 'A', texto: 'I took the subway today because the avenue was completely blocked.' },
          { quien: 'B', texto: "[[Speaking of which]], did you renew your transit card? Mine expired yesterday." }
        ]
      },
      {
        titulo: 'Hablando de café',
        lineas: [
          { quien: 'A', texto: "I'm starving, I skipped breakfast and only had coffee." },
          { quien: 'B', texto: '[[Speaking of which]], there is a new bakery around the corner.' },
          { quien: 'A', texto: 'Really? Let us check it out at lunch.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero dice que su computadora está lentísima y tú quieres preguntarle si ya respaldó los archivos del proyecto.',
        estructura: 'Speaking of which, + pregunta conectada.',
        modelo: 'Speaking of which, did you back up the project folder before updating the system?'
      },
      {
        consigna: 'Alguien menciona que viene su primo de visita el fin de semana; enlázalo para preguntar si van a ir al museo.',
        estructura: 'Speaking of which, + pregunta sobre el plan.',
        modelo: 'Speaking of which, are you still taking him to the anthropology museum on Sunday?'
      }
    ],
    relacionados: ['now-that-you-mention-it', 'by-the-way', 'come-to-think-of-it']
  },
  {
    id: 'to-be-honest',
    texto: 'To be honest',
    significado: 'La verdad / Para serte honesto',
    tipo: 'apertura',
    funcion: 'presentar el punto clave',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'A2',
    uso: {
      registro: 'Neutro a informal. En mensajes escritos suele abreviarse como «tbh», aunque en correo formal es mejor evitar la sigla.',
      situacion: 'Antes de admitir algo que no te gusta, corregir una expectativa o dar tu opinión sin rodeos.',
      conQuienSi: 'Amigos, colegas, en entrevistas o juntas cuando quieres responder con franqueza.',
      conQuienNo: 'No lo repitas en cada respuesta: si todo va precedido de «para ser honesto», parece que antes mentías.'
    },
    porQue: 'No significa que antes estuvieras mintiendo; funciona como aviso de «voy a bajar la guardia y decir lo que pienso de verdad, aunque no sea lo más halagador». En español cumple el mismo papel que «la neta» o «la verdad».',
    contexto: [
      {
        titulo: 'Probando un restaurante nuevo',
        lineas: [
          { quien: 'A', texto: 'What do you think of the pasta?' },
          { quien: 'B', texto: "[[To be honest]], it's a bit salty for me, though the bread is amazing." }
        ]
      },
      {
        titulo: 'Evaluando una propuesta',
        lineas: [
          { quien: 'A', texto: 'Do you think we can launch next week?' },
          { quien: 'B', texto: "[[To be honest]], I don't think the payment page is ready yet." },
          { quien: 'A', texto: 'Okay, better to push it three days than break checkout.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un colega te pregunta si te gustó el nuevo diseño del sitio. No te convence el contraste; dilo con tacto.',
        estructura: 'To be honest, + crítica suave + detalle positivo.',
        modelo: 'To be honest, the gray text is hard to read on mobile, though I really like the layout.'
      },
      {
        consigna: 'Te preguntan si quieres ir a correr a las seis de la mañana el domingo. Di la verdad.',
        estructura: 'To be honest, + respuesta directa.',
        modelo: "To be honest, I'd rather sleep in on Sunday and go for a run around ten."
      }
    ],
    relacionados: ['truth-be-told', 'if-you-ask-me']
  },
  {
    id: 'the-thing-is',
    texto: 'The thing is',
    significado: 'El detalle es que / Lo que pasa es que',
    tipo: 'apertura',
    funcion: 'presentar el punto clave',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Ligeramente más contenido que «Here\'s the thing», útil tanto en charla como en juntas.',
      situacion: 'Para explicar la razón real detrás de una negativa, un retraso o un cambio de plan.',
      conQuienSi: 'Compañeros de trabajo, amigos, clientes, profesores.',
      conQuienNo: 'En redacción académica o contratos legales. Ahí usa «The issue is» o «However».'
    },
    porQue: '«Thing» no nombra un objeto físico, sino «el punto que traba el asunto». Igual que en español decimos «el tema es que» para introducir un pero sin usar la palabra «pero», el inglés usa «the thing is» para suavizar la objeción.',
    contexto: [
      {
        titulo: 'Cambiando de horario',
        lineas: [
          { quien: 'A', texto: 'Why do we need to move the workshop to Thursday?' },
          { quien: 'B', texto: '[[The thing is]], the main auditorium is booked for a conference on Wednesday.' }
        ]
      },
      {
        titulo: 'Comprando boletos',
        lineas: [
          { quien: 'A', texto: 'Should we take the early flight?' },
          { quien: 'B', texto: "[[The thing is]], it's almost twice as expensive as the noon one." },
          { quien: 'A', texto: 'Then noon works fine for me.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica por qué no puedes adoptar un perro ahorita aunque te encantan.',
        estructura: 'I love dogs, but the thing is + tu razón.',
        modelo: "I love dogs, but the thing is my building doesn't allow pets and I travel every month."
      },
      {
        consigna: 'Justifica por qué prefieres trabajar desde la oficina hoy en lugar de hacerlo desde casa.',
        estructura: 'The thing is, + motivo concreto.',
        modelo: 'The thing is, they are fixing the pipes in my street today and the noise is terrible.'
      }
    ],
    relacionados: ['here-s-the-thing', 'that-said']
  },
  {
    id: 'before-i-forget',
    texto: 'Before I forget',
    significado: 'Antes de que se me olvide',
    tipo: 'apertura',
    funcion: 'cambiar o enlazar tema',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Igual de útil en una llamada, en la puerta al despedirse o al inicio de un correo.',
      situacion: 'Cuando estás por cerrar una conversación y te acuerdas de un pendiente práctico que necesitas decir ya.',
      conQuienSi: 'Familia, amigos, colegas, proveedores, profesores.',
      conQuienNo: 'En medio de una discusión delicada donde interrumpir con un pendiente logístico parezca falta de atención.'
    },
    porQue: 'Suena literalmente igual al español, pero el inglés usa presente simple después de «before» («before I forget»), nunca subjuntivo ni futuro («before I will forget» es error clásico).',
    contexto: [
      {
        titulo: 'Al final de una junta',
        lineas: [
          { quien: 'A', texto: "Great, I think that covers everything for today's sprint." },
          { quien: 'B', texto: '[[Before I forget]], do we need to renew the test server certificate this week?' },
          { quien: 'A', texto: 'Yes! Thanks for bringing that up, it expires on Sunday.' }
        ]
      },
      {
        titulo: 'Saliendo de casa',
        lineas: [
          { quien: 'A', texto: '[[Before I forget]], I left the spare keys on the kitchen counter.' },
          { quien: 'B', texto: 'Got it, I will put them in my backpack right now.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Antes de colgar con tu hermano, recuérdale traer el cargador de la cámara para el viaje.',
        estructura: 'Before I forget, + recordatorio.',
        modelo: 'Before I forget, can you pack the camera charger for tomorrow morning?'
      },
      {
        consigna: 'Al terminar una plática con tu compañero de laboratorio, pregúntale si ya entregó el formato firmado.',
        estructura: 'Hey, before I forget, + pregunta.',
        modelo: 'Hey, before I forget, did you turn in the signed safety form to the coordinator?'
      }
    ],
    relacionados: ['by-the-way', 'just-so-you-know']
  },
  {
    id: 'as-a-matter-of-fact',
    texto: 'As a matter of fact',
    significado: 'De hecho / En realidad',
    tipo: 'apertura',
    funcion: 'aclarar o corregir',
    registro: 'formal',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro. Aporta firmeza en presentaciones, juntas o textos; en charla casual puede sonar enfático.',
      situacion: 'Para confirmar algo que el otro dudaba o para corregir una idea equivocada con un dato real.',
      conQuienSi: 'Jefes, clientes, profesores, público en una exposición, colegas.',
      conQuienNo: 'En plática muy relajada para dar un dato menor: ahí «Actually» suena más ligero.'
    },
    porQue: '«A matter of fact» es «un asunto de hecho», es decir, un dato comprobable frente a una suposición. Por eso no se traduce como «como una materia de hecho»: sirve para plantar un dato firme que refuerza o corrige lo anterior.',
    contexto: [
      {
        titulo: 'En una junta de ventas',
        lineas: [
          { quien: 'A', texto: 'I assume nobody has tested the new checkout flow with international cards yet.' },
          { quien: 'B', texto: '[[As a matter of fact]], QA ran twenty test transactions yesterday and they all passed.' }
        ]
      },
      {
        titulo: 'Hablando de un libro',
        lineas: [
          { quien: 'A', texto: 'Have you ever been to Oaxaca?' },
          { quien: 'B', texto: '[[As a matter of fact]], I lived there for two years right after college.' },
          { quien: 'A', texto: 'No way! You have to give me food recommendations.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Alguien supone que nunca has usado Linux. Aclara que lo usas todos los días en el trabajo.',
        estructura: 'As a matter of fact, + dato real.',
        modelo: 'As a matter of fact, I use Linux every day on my work laptop for backend development.'
      },
      {
        consigna: 'Un cliente pregunta si el manual existe en español. Confirma que justo lo publicaron la semana pasada.',
        estructura: 'As a matter of fact, + confirmación con detalle.',
        modelo: 'As a matter of fact, we published the Spanish edition of the manual last Tuesday.'
      }
    ],
    relacionados: ['in-other-words', 'as-it-turns-out']
  },
  {
    id: 'believe-it-or-not',
    texto: 'Believe it or not',
    significado: 'Aunque no lo creas / Créelo o no',
    tipo: 'apertura',
    funcion: 'aclarar o corregir',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Exclusivo de conversación viva, anécdotas o mensajes cercanos.',
      situacion: 'Justo antes de contar una coincidencia rara, un resultado inesperado o algo que contradice la lógica habitual.',
      conQuienSi: 'Amigos, familia, compañeros en la pausa del café.',
      conQuienNo: 'En correos formales, reportes financieros o al dar malas noticias serias.'
    },
    porQue: 'Es una orden recortada: «(Whether you) believe it or not» («lo creas o no»). No le estás pidiendo permiso al otro para que te crea; estás marcando que el dato que viene es sorprendente incluso para ti.',
    contexto: [
      {
        titulo: 'Encontrando algo perdido',
        lineas: [
          { quien: 'A', texto: 'Did you ever find your wallet?' },
          { quien: 'B', texto: '[[Believe it or not]], the bus driver turned it in with all the cash still inside.' },
          { quien: 'A', texto: 'That is incredible luck.' }
        ]
      },
      {
        titulo: 'Sobre el clima',
        lineas: [
          { quien: 'A', texto: 'How was the weather in London?' },
          { quien: 'B', texto: "[[Believe it or not]], it didn't rain once while we were there." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta que, contra todo pronóstico, el trámite en la oficina de gobierno tardó solo diez minutos.',
        estructura: 'Believe it or not, + hecho inesperado.',
        modelo: 'Believe it or not, I finished the passport renewal in ten minutes without waiting in line.'
      },
      {
        consigna: 'Cuéntale a un amigo que tu perro aprendió a abrir la puerta del patio solo.',
        estructura: 'Believe it or not, + anécdota corta.',
        modelo: 'Believe it or not, my dog figured out how to open the patio door with his nose.'
      }
    ],
    relacionados: ['as-it-turns-out', 'as-a-matter-of-fact']
  },
  {
    id: 'if-you-ask-me',
    texto: 'If you ask me',
    significado: 'Si me preguntas / Para mí que',
    tipo: 'apertura',
    funcion: 'presentar el punto clave',
    registro: 'informal',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy natural al opinar entre iguales.',
      situacion: 'Cuando das una opinión personal firme (a menudo crítica o escéptica) incluso si nadie te preguntó explícitamente.',
      conQuienSi: 'Amigos, compañeros de clase o trabajo, familia.',
      conQuienNo: 'Ante un superior al que no conviene retar o en un texto objetivo: ahí usa «In my view».'
    },
    porQue: 'Aunque dice «si me preguntas», casi nunca esperas que te pregunten: es una fórmula retórica para enmarcar lo que sigue como criterio propio y evitar presentarlo como verdad absoluta.',
    contexto: [
      {
        titulo: 'Eligiendo proveedor',
        lineas: [
          { quien: 'A', texto: 'Both agencies sent very similar budgets.' },
          { quien: 'B', texto: "[[If you ask me]], the smaller team will give us way better support." }
        ]
      },
      {
        titulo: 'Comentando una serie',
        lineas: [
          { quien: 'A', texto: 'Are you watching season three?' },
          { quien: 'B', texto: 'I stopped halfway. [[If you ask me]], they should have ended it after season one.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Da tu opinión sobre poner juntas obligatorias de una hora todos los lunes a primera hora.',
        estructura: 'If you ask me, + tu postura.',
        modelo: 'If you ask me, a short message on Monday morning saves everyone an hour of meeting time.'
      },
      {
        consigna: 'Opina sobre si conviene comprar un coche nuevo o uno seminuevo en la ciudad.',
        estructura: 'If you ask me, + recomendación + razón.',
        modelo: 'If you ask me, a reliable used car makes much more sense because insurance is way cheaper.'
      }
    ],
    relacionados: ['to-be-honest', 'i-might-be-wrong-but']
  },
  {
    id: 'do-you-mind-if',
    texto: 'Do you mind if',
    significado: 'Te molesta si / Puedo...',
    tipo: 'apertura',
    funcion: 'pedir con cortesía',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Cortés y cotidiano tanto con desconocidos como con conocidos.',
      situacion: 'Justo antes de hacer algo que afecta el espacio, tiempo o comodidad de otra persona (abrir una ventana, sentarte, grabar).',
      conQuienSi: 'Desconocidos en un café o transporte, compañeros, vecinos, profesores.',
      conQuienNo: 'Ojo al responder: decir «Yes» significa «sí me molesta». Para dar permiso se responde «Not at all» o «Go ahead».'
    },
    porQue: '«Mind» aquí es verbo y significa «importar / molestar», no «mente». Como preguntas si al otro le molesta, responder «no» es decir que sí puede hacerlo. Es la trampa clásica para hispanohablantes.',
    contexto: [
      {
        titulo: 'En la cafetería',
        lineas: [
          { quien: 'A', texto: 'Excuse me, [[do you mind if]] I take this extra chair?' },
          { quien: 'B', texto: 'Not at all, go right ahead.' }
        ]
      },
      {
        titulo: 'Durante una videollamada',
        lineas: [
          { quien: 'A', texto: '[[Do you mind if]] I record this walkthrough for the rest of the team?' },
          { quien: 'B', texto: 'No problem, just send me the link afterward.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Hace calor en la sala de juntas. Pregunta con cortesía si puedes abrir la ventana.',
        estructura: 'Do you mind if I + verbo en presente + complemento?',
        modelo: 'Do you mind if I open the window a bit? It feels pretty warm in here.'
      },
      {
        consigna: 'Necesitas hacer una llamada urgente durante una comida con un amigo. Pídele permiso antes de contestar.',
        estructura: 'Sorry, do you mind if I + acción?',
        modelo: 'Sorry, do you mind if I take this call for two minutes? I have been waiting for the technician.'
      }
    ],
    relacionados: ['i-was-wondering-if', 'sorry-to-bother-you']
  },
  {
    id: 'would-you-happen-to-know',
    texto: 'Would you happen to know',
    significado: 'De casualidad sabes',
    tipo: 'apertura',
    funcion: 'pedir con cortesía',
    registro: 'formal',
    tema: 'peticiones y favores',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro. Muy educado; quita presión cuando preguntas algo que el otro quizá no sabe.',
      situacion: 'Al preguntar un dato práctico (una dirección, un horario, el nombre de un contacto) a alguien que tal vez no tenga por qué saberlo.',
      conQuienSi: 'Desconocidos, personal de servicio, profesores, colegas de otra área.',
      conQuienNo: 'Con amigos cercanos para cosas obvias: «Would you happen to know what time the movie starts?» suena demasiado estirado.'
    },
    porQue: 'Combina «would» (distancia cortés) con «happen to» («darse la casualidad de»). Le das permiso explícito al otro de no saberlo, en lugar de ponerlo en aprietos con un «Do you know» seco.',
    contexto: [
      {
        titulo: 'Buscando una oficina',
        lineas: [
          { quien: 'A', texto: 'Excuse me, [[would you happen to know]] which floor the HR office is on?' },
          { quien: 'B', texto: "Third floor, right across from the elevators." },
          { quien: 'A', texto: 'Thank you so much.' }
        ]
      },
      {
        titulo: 'En un aeropuerto',
        lineas: [
          { quien: 'A', texto: '[[Would you happen to know]] if the shuttle runs after midnight?' },
          { quien: 'B', texto: 'I believe it runs every thirty minutes until one a.m.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregúntale a alguien en la recepción si de casualidad sabe a qué hora cierra la farmacia de la esquina.',
        estructura: 'Excuse me, would you happen to know + pregunta indirecta (sin inversión)?',
        modelo: 'Excuse me, would you happen to know what time the pharmacy on the corner closes?'
      },
      {
        consigna: 'Pregúntale a un colega de otro equipo quién está a cargo de aprobar los accesos a la base de datos.',
        estructura: 'Would you happen to know who + resto de la pregunta?',
        modelo: 'Would you happen to know who approves access to the analytics database?'
      }
    ],
    relacionados: ['i-was-wondering-if', 'sorry-to-bother-you']
  },
  {
    id: 'now-that-you-mention-it',
    texto: 'Now that you mention it',
    significado: 'Ahora que lo dices',
    tipo: 'apertura',
    funcion: 'cambiar o enlazar tema',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy natural en conversación cara a cara o por chat.',
      situacion: 'Cuando el comentario del otro te hace caer en cuenta de un detalle que habías pasado por alto o confirma una sospecha.',
      conQuienSi: 'Amigos, pareja, compañeros, médicos, clientes.',
      conQuienNo: 'Si tú estás sacando un tema nuevo de cero sin que nadie haya dicho nada que lo detone.'
    },
    porQue: 'Marca el instante exacto en que se te prende el foco gracias a lo que el otro acaba de nombrar («mention»). Funciona distinto a «Speaking of which»: aquí no cambias de tema, sino que notas algo que no habías visto.',
    contexto: [
      {
        titulo: 'Ruido en el coche',
        lineas: [
          { quien: 'A', texto: 'Did you notice a slight rattle when you brake?' },
          { quien: 'B', texto: '[[Now that you mention it]], yes, I heard it yesterday going downhill.' }
        ]
      },
      {
        titulo: 'Faltó un ingrediente',
        lineas: [
          { quien: 'A', texto: "Doesn't this soup taste a little different today?" },
          { quien: 'B', texto: '[[Now that you mention it]], I forgot to put cilantro in it!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero comenta que el aire acondicionado suena más fuerte hoy. Reconoce que ahora que lo dice tú también lo notaste.',
        estructura: 'Now that you mention it, + observación.',
        modelo: 'Now that you mention it, it has been humming louder since nine this morning.'
      },
      {
        consigna: 'Tu amiga nota que llevas días sin tomar café. Date cuenta de que es cierto y di cómo te sientes.',
        estructura: 'Now that you mention it, + descubrimiento.',
        modelo: 'Now that you mention it, I switched to green tea on Monday and I actually sleep better.'
      }
    ],
    relacionados: ['speaking-of-which', 'come-to-think-of-it']
  },
  {
    id: 'truth-be-told',
    texto: 'Truth be told',
    significado: 'A decir verdad',
    tipo: 'apertura',
    funcion: 'presentar el punto clave',
    registro: 'formal',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro cuidado. Suena más reflexivo y serio que «To be honest».',
      situacion: 'Cuando haces una confesión honesta sobre algo importante o admites una verdad incómoda con serenidad.',
      conQuienSi: 'En entrevistas, ensayos de opinión, charlas serias, con colegas o mentores.',
      conQuienNo: 'Para trivialidades de comida o clima: ahí «To be honest» queda mucho más ligero.'
    },
    porQue: 'Usa un subjuntivo antiguo sin «let» ni «to»: «(let the) truth be told» («que la verdad sea dicha»). Por esa construcción clásica conserva un aire más pausado y literario que «honestly».',
    contexto: [
      {
        titulo: 'Balance de un cambio de trabajo',
        lineas: [
          { quien: 'A', texto: 'Was it hard leaving your old company after five years?' },
          { quien: 'B', texto: '[[Truth be told]], I was terrified at first, but I needed a new challenge.' }
        ]
      },
      {
        titulo: 'Sobre un proyecto largo',
        lineas: [
          { quien: 'A', texto: 'You always looked so calm during the product launch.' },
          { quien: 'B', texto: "[[Truth be told]], I barely slept that entire week." },
          { quien: 'A', texto: 'Well, you hid it really well.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En una entrevista o charla con un mentor, admite qué parte de tu primer trabajo te costó más trabajo.',
        estructura: 'Truth be told, + confesión directa + aprendizaje.',
        modelo: 'Truth be told, giving negative feedback was the hardest part for me, until I learned to focus on facts.'
      },
      {
        consigna: 'Admite con seriedad que aceptaste un proyecto por dinero aunque sabías que iba a ser pesado.',
        estructura: 'Truth be told, + motivo real.',
        modelo: 'Truth be told, I took the freelance contract for the pay, even though I knew the timeline was tight.'
      }
    ],
    relacionados: ['to-be-honest', 'i-hate-to-say-it-but']
  },
  {
    id: 'just-so-you-know',
    texto: 'Just so you know',
    significado: 'Para que sepas / Por si acaso',
    tipo: 'apertura',
    funcion: 'avisar o rechazar con tacto',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy usado en chats de trabajo (Slack, Teams), correos breves y avisos en persona.',
      situacion: 'Para dar un dato útil o una advertencia suave sin reclamar ni exigir nada de golpe.',
      conQuienSi: 'Compañeros, jefes, amigos, clientes, vecinos.',
      conQuienNo: 'Si estás dando una orden directa o un regaño serio: sonar falso-amable («Just so you know, you failed») cae muy mal.'
    },
    porQue: 'Literalmente «solo para que sepas». El «just» baja la intensidad del aviso para que no suene a reclamo ni a regaño, sino a cortesía informativa.',
    contexto: [
      {
        titulo: 'Aviso de oficina',
        lineas: [
          { quien: 'A', texto: 'Are you heading to the third floor?' },
          { quien: 'B', texto: 'Yeah, why?' },
          { quien: 'A', texto: "[[Just so you know]], the printer up there is out of ink." }
        ]
      },
      {
        titulo: 'Coordinando una salida',
        lineas: [
          { quien: 'A', texto: "[[Just so you know]], I might be fifteen minutes late because of traffic." },
          { quien: 'B', texto: 'Thanks for the heads-up, I will order a coffee while I wait.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Avísale a tu equipo por chat que el viernes sales una hora antes por un vuelo.',
        estructura: 'Just so you know, + aviso concreto.',
        modelo: 'Just so you know, I am logging off at four on Friday to catch an evening flight.'
      },
      {
        consigna: 'Adviértele a un amigo que viene a tu casa que la calle está cerrada por obras y conviene rodear.',
        estructura: 'Just so you know, + advertencia + sugerencia.',
        modelo: 'Just so you know, Main Street is closed for repairs, so take the parallel avenue instead.'
      }
    ],
    relacionados: ['before-i-forget', 'i-hate-to-say-it-but']
  },
  {
    id: 'that-said',
    texto: 'That said',
    significado: 'Dicho esto / Aun así',
    tipo: 'conector',
    funcion: 'matizar y contrastar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Funciona igual de bien hablando que en artículos, correos o presentaciones.',
      situacion: 'Justo después de reconocer un punto a favor o un hecho, para meter una reserva importante sin borrar lo anterior.',
      conQuienSi: 'Colegas, profesores, clientes, amigos en discusiones serias.',
      conQuienNo: 'Cuando lo que sigue va en la misma dirección que lo anterior. Si sumas argumentos, usa «On top of that».'
    },
    porQue: 'Es una reducción de «That (having been) said» («una vez dicho eso»). No significa «eso dijo» porque nadie habló: «that» resume toda tu frase anterior antes de girar hacia el matiz.',
    contexto: [
      {
        titulo: 'Evaluando una ciudad',
        lineas: [
          { quien: 'A', texto: 'Did you enjoy working from Medellín?' },
          { quien: 'B', texto: 'The weather and people were great. [[That said]], the hills made walking everywhere exhausting.' }
        ]
      },
      {
        titulo: 'Decisión de compra',
        lineas: [
          { quien: 'A', texto: 'Is this laptop worth the price?' },
          { quien: 'B', texto: 'The battery lasts all day and the screen is sharp. [[That said]], you only get two USB ports.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Da tu opinión sobre trabajar desde casa: reconoce una ventaja clara y luego mete una desventaja real.',
        estructura: 'Ventaja clara. That said, + desventaja.',
        modelo: 'Working from home saves me two hours of commuting every day. That said, it is much harder to disconnect at night.'
      },
      {
        consigna: 'Comenta un curso en línea que tomaste: di qué estuvo bien y qué le faltó.',
        estructura: 'Lo bueno del curso. That said, + lo que faltó.',
        modelo: 'The video lessons were concise and easy to follow. That said, there were not enough real-world exercises.'
      }
    ],
    relacionados: ['having-said-that', 'even-so', 'on-the-other-hand']
  },
  {
    id: 'on-top-of-that',
    texto: 'On top of that',
    significado: 'Además / Encima',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. En textos académicos formales se sustituye por «Moreover» o «In addition».',
      situacion: 'Cuando apilas un segundo problema, gasto o ventaja encima de otro que ya mencionaste.',
      conQuienSi: 'Amigos, compañeros de trabajo, en charlas o exposiciones orales.',
      conQuienNo: 'En documentos legales o informes científicos formales.'
    },
    porQue: 'Dibuja una imagen física: colocas un bloque encima de otro que ya estaba pesado. Por eso suele acumular quejas o factores que desbordan el vaso, muy parecido al «encima» del español.',
    contexto: [
      {
        titulo: 'Un viaje accidentado',
        lineas: [
          { quien: 'A', texto: 'How was the flight back?' },
          { quien: 'B', texto: 'Rough. We waited three hours on the runway. [[On top of that]], they lost my suitcase.' }
        ]
      },
      {
        titulo: 'Presupuesto de renta',
        lineas: [
          { quien: 'A', texto: 'Why did you turn down that apartment?' },
          { quien: 'B', texto: 'The rent was already high. [[On top of that]], utilities and parking were billed separately.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta dos problemas seguidos que tuviste en una semana pesada de trabajo o escuela.',
        estructura: 'Problema 1. On top of that, + problema 2.',
        modelo: 'Our internet went down right before my presentation. On top of that, my backup hotspot ran out of data.'
      },
      {
        consigna: 'Ahora úsalo en positivo: di dos ventajas que tiene tu cafetería favorita.',
        estructura: 'Ventaja 1. On top of that, + ventaja 2.',
        modelo: 'The coffee there is roasted fresh every week. On top of that, they have fast wifi and plenty of outlets.'
      }
    ],
    relacionados: ['not-to-mention', 'that-said']
  },
  {
    id: 'at-the-end-of-the-day',
    texto: 'At the end of the day',
    significado: 'Al final del día / Al final de cuentas',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy presente en juntas de trabajo, debates y pláticas de consejo.',
      situacion: 'Para cortar los rodeos después de analizar varios detalles y decir qué es lo único que realmente importa.',
      conQuienSi: 'Colegas, jefes, clientes, amigos, familia.',
      conQuienNo: 'Cuando quieres hablar de la hora literal de la noche («cuando termina la jornada»): ahí di «by the end of the day» o «in the evening».'
    },
    porQue: 'Aunque hoy también se calca en español, es una metáfora contable: al cerrar la caja al final del día ya no importan los chismes ni los intentos, solo el saldo final. Ojo: «at the end of the day» es figurado («en resumidas cuentas»); para hora límite real usa «by the end of the day».',
    contexto: [
      {
        titulo: 'Eligiendo carrera o puesto',
        lineas: [
          { quien: 'A', texto: 'The perks at the big firm look amazing, though.' },
          { quien: 'B', texto: 'Sure, but [[at the end of the day]], you want a job where you actually learn.' }
        ]
      },
      {
        titulo: 'Cerrando una discusión de diseño',
        lineas: [
          { quien: 'A', texto: 'We can debate the button color all afternoon.' },
          { quien: 'B', texto: 'True. [[At the end of the day]], users just need to find checkout without thinking.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Resume qué es lo más importante al elegir un lugar donde vivir, después de mencionar que hay muchos factores.',
        estructura: 'Hay varios factores, pero at the end of the day, + lo esencial.',
        modelo: 'Price and space matter, of course, but at the end of the day, a short commute makes the biggest difference.'
      },
      {
        consigna: 'En una charla sobre herramientas de estudio, concluye que la constancia pesa más que el método perfecto.',
        estructura: 'At the end of the day, + conclusión práctica.',
        modelo: 'At the end of the day, twenty minutes of practice every day beats a fancy app you never open.'
      }
    ],
    relacionados: ['either-way', 'long-story-short']
  },
  {
    id: 'on-the-other-hand',
    texto: 'On the other hand',
    significado: 'Por otro lado / En cambio',
    tipo: 'conector',
    funcion: 'matizar y contrastar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Sirve en conversación, presentaciones y escritura.',
      situacion: 'Al comparar dos caras de una misma decisión o dos opciones distintas.',
      conQuienSi: 'Profesores, colegas, amigos, exámenes escritos.',
      conQuienNo: 'No lo uses para sumar una idea parecida («es barato y, on the other hand, es rápido» es error). Y nunca digas «in the other hand».'
    },
    porQue: 'Viene de imaginar una balanza con una opción en una mano («on one hand») y la contraria en la otra («on the other hand»). A diferencia del español «por otra parte», exige que haya contraste real entre las dos caras.',
    contexto: [
      {
        titulo: 'Comparando dos ciudades',
        lineas: [
          { quien: 'A', texto: 'Living downtown means walking to everything.' },
          { quien: 'B', texto: 'True. [[On the other hand]], the street noise never stops at night.' }
        ]
      },
      {
        titulo: 'Decidiendo sobre una maestría',
        lineas: [
          { quien: 'A', texto: 'Studying abroad would open a lot of doors.' },
          { quien: 'B', texto: '[[On the other hand]], staying here lets you keep your current salary.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Compara viajar en tren contra viajar en avión en un trayecto mediano.',
        estructura: 'Ventaja de una opción. On the other hand, + ventaja de la otra o desventaja.',
        modelo: 'Flying gets you there in an hour. On the other hand, the train drops you right in the city center without security lines.'
      },
      {
        consigna: 'Contrasta trabajar en una empresa grande con trabajar en un equipo chico.',
        estructura: 'Punto A. On the other hand, + punto B contrastante.',
        modelo: 'A large company offers clear career paths. On the other hand, a small team lets you touch every part of the product.'
      }
    ],
    relacionados: ['that-said', 'even-so', 'having-said-that']
  },
  {
    id: 'having-said-that',
    texto: 'Having said that',
    significado: 'Habiendo dicho eso / Con todo y eso',
    tipo: 'conector',
    funcion: 'matizar y contrastar',
    registro: 'formal',
    tema: 'escuela y trabajo',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro cuidado. Muy natural en presentaciones, correos ejecutivos y discusiones académicas.',
      situacion: 'Después de hacer una afirmación o elogio sólido, para introducir una excepción o advertencia importante.',
      conQuienSi: 'Directivos, clientes, profesores, audiencias, colegas.',
      conQuienNo: 'En mensajes de WhatsApp rápidos con amigos: suena demasiado solemne cuando «That said» o «Still» bastan.'
    },
    porQue: 'Es la versión completa de «That said». Aunque empieza con «having said» («habiendo dicho»), funciona como bloque fijo para referirse a lo que acaba de decir cualquiera en la conversación, sin preocuparse por quién es el sujeto gramatical.',
    contexto: [
      {
        titulo: 'Revisión de presupuesto',
        lineas: [
          { quien: 'A', texto: 'Sales grew eighteen percent this quarter.' },
          { quien: 'B', texto: 'That is encouraging. [[Having said that]], shipping costs also went up, so our margin is tight.' }
        ]
      },
      {
        titulo: 'Evaluación de un candidato',
        lineas: [
          { quien: 'A', texto: 'Her portfolio is clearly the strongest we have seen.' },
          { quien: 'B', texto: '[[Having said that]], she has never managed a team of six people before.' },
          { quien: 'A', texto: 'Good point. Let us ask about mentoring in the next interview.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En un correo de trabajo, reconoce que el nuevo software redujo errores, pero advierte que la curva de aprendizaje es lenta.',
        estructura: 'Logro claro. Having said that, + advertencia.',
        modelo: 'The new billing tool cut manual errors in half. Having said that, onboarding new staff takes almost two weeks.'
      },
      {
        consigna: 'En una exposición, concede que una política ayudó a corto plazo, pero señala su riesgo a largo plazo.',
        estructura: 'Concesión. Having said that, + riesgo.',
        modelo: 'The subsidy helped families cover energy bills this winter. Having said that, it does not solve grid capacity next year.'
      }
    ],
    relacionados: ['that-said', 'even-so', 'on-the-other-hand']
  },
  {
    id: 'either-way',
    texto: 'Either way',
    significado: 'De cualquier modo / Como sea',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Igual de común hablando que en chats o correos.',
      situacion: 'Cuando hay dos caminos posibles y el resultado práctico (o tu plan) no cambia pase lo que pase.',
      conQuienSi: 'Amigos, colegas, clientes, familia.',
      conQuienNo: 'Si no mencionaste dos opciones antes: para hablar de una sola cosa sin alternativa previa, usa «Anyway».'
    },
    porQue: '«Either» significa «cualquiera de los dos» (exactamente dos opciones). Al decir «either way» («por cualquiera de los dos caminos»), cierras la duda práctica sin importar cuál de las dos posibilidades ocurra.',
    contexto: [
      {
        titulo: 'Pronóstico de lluvia',
        lineas: [
          { quien: 'A', texto: 'Do you think they will cancel the outdoor market if it drizzles?' },
          { quien: 'B', texto: 'Maybe, or they might move it under the tent. [[Either way]], bring a jacket.' }
        ]
      },
      {
        titulo: 'Decisión de un cliente',
        lineas: [
          { quien: 'A', texto: 'They might pick the yearly plan or stay month to month.' },
          { quien: 'B', texto: '[[Either way]], we still need to set up their account today.' },
          { quien: 'A', texto: 'True, let me send them the onboarding form.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'No sabes si tu vuelo saldrá a tiempo o se retrasará una hora. Dile a quien te recoge que de todos modos le avisas al aterrizar.',
        estructura: 'Opciones A o B. Either way, + acción que harás seguro.',
        modelo: 'The flight might leave on time or an hour late. Either way, I will text you as soon as we land.'
      },
      {
        consigna: 'Un colega duda si la junta será por videollamada o presencial. Aclara que de cualquier forma necesitan llevar los números listos.',
        estructura: 'Either way, + lo que no cambia.',
        modelo: 'We might meet in room 4 or on Zoom. Either way, we need the updated sales numbers ready by two.'
      }
    ],
    relacionados: ['at-the-end-of-the-day', 'in-that-case']
  },
  {
    id: 'as-a-result',
    texto: 'As a result',
    significado: 'Como resultado / Por eso',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'formal',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Formal a neutro. Frecuente en reportes, correos de trabajo y explicaciones ordenadas en clase.',
      situacion: 'Para conectar una causa concreta con su efecto directo, sobre todo cuando explicas un cambio, una falla o un logro.',
      conQuienSi: 'Profesores, jefes, clientes, audiencias, ensayos.',
      conQuienNo: 'En chismes rápidos o charla muy casual: ahí «So» suena mucho más ágil.'
    },
    porQue: 'Va directo al efecto, como «como consecuencia». A diferencia de «So», suele ir al inicio de la segunda oración seguido de coma, lo que da pausa y peso de causa-efecto.',
    contexto: [
      {
        titulo: 'Cambio de proveedor',
        lineas: [
          { quien: 'A', texto: 'Why did shipping times improve so much this month?' },
          { quien: 'B', texto: 'We switched to a local warehouse. [[As a result]], most orders now arrive within two days.' }
        ]
      },
      {
        titulo: 'En la clínica dental',
        lineas: [
          { quien: 'A', texto: 'Two hygienists called in sick this morning.' },
          { quien: 'B', texto: 'Oh no. Did that slow everything down?' },
          { quien: 'A', texto: 'Yeah. [[As a result]], afternoon appointments are running thirty minutes behind.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica que recortaron el presupuesto de publicidad y, como resultado, bajaron las visitas al sitio.',
        estructura: 'Causa. As a result, + consecuencia.',
        modelo: 'We cut our ad budget in half last quarter. As a result, traffic to the landing page dropped by thirty percent.'
      },
      {
        consigna: 'Cuenta que empezaste a dormir ocho horas diarias y qué efecto tuvo en tu rendimiento.',
        estructura: 'Hábito nuevo. As a result, + efecto positivo.',
        modelo: 'I started going to bed before eleven every night. As a result, I can actually focus during morning classes.'
      }
    ],
    relacionados: ['in-that-case', 'on-top-of-that']
  },
  {
    id: 'in-other-words',
    texto: 'In other words',
    significado: 'En otras palabras / O sea',
    tipo: 'conector',
    funcion: 'aclarar o corregir',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy útil en explicaciones técnicas, juntas y clases.',
      situacion: 'Cuando acabas de decir algo complejo o diplomático y quieres traducirlo a lenguaje llano para asegurar que se entendió.',
      conQuienSi: 'Profesores, clientes no técnicos, compañeros, público en presentaciones.',
      conQuienNo: 'Si vas a repetir exactamente lo mismo con sinónimos aburridos o si suena condescendiente con alguien experto.'
    },
    porQue: 'Equivale al «o sea» explicativo del español mexicano. Su fuerza está en bajar una idea abstracta o rodeada de tecnicismos a una frase corta y práctica.',
    contexto: [
      {
        titulo: 'Explicando un contrato',
        lineas: [
          { quien: 'A', texto: 'The policy says cancellations within 24 hours incur a full administrative fee.' },
          { quien: 'B', texto: '[[In other words]], if we cancel tomorrow morning, we still pay for the whole room.' },
          { quien: 'A', texto: 'Exactly.' }
        ]
      },
      {
        titulo: 'Revisión de código',
        lineas: [
          { quien: 'A', texto: 'The server retries every failed request up to five times with exponential backoff.' },
          { quien: 'B', texto: '[[In other words]], it waits a bit longer between each retry instead of crashing?' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero da una explicación muy técnica sobre que el disco duro no tiene espacio para respaldos. Tradúcelo a algo directo.',
        estructura: 'In other words, + versión simple de la idea.',
        modelo: 'In other words, we need to delete old logs or buy more storage before tonight.'
      },
      {
        consigna: 'Explica en términos sencillos qué significa «no tener liquidez» para un negocio pequeño.',
        estructura: 'Frase técnica. In other words, + explicación cotidiana.',
        modelo: 'The shop has plenty of inventory but no liquidity. In other words, they have goods to sell, not cash to pay rent this week.'
      }
    ],
    relacionados: ['as-a-matter-of-fact', 'that-makes-sense']
  },
  {
    id: 'as-far-as-i-know',
    texto: 'As far as I know',
    significado: 'Que yo sepa / Hasta donde sé',
    tipo: 'conector',
    funcion: 'delimitar lo que sabes',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Funciona igual en persona, teléfono y correo profesional.',
      situacion: 'Cuando das un dato o confirmas una regla, pero aclaras que no tienes la última palabra por si algo cambió.',
      conQuienSi: 'Colegas, clientes, amigos, vecinos, estudiantes.',
      conQuienNo: 'Cuando eres tú el responsable oficial del dato y deberías verificarlo antes de responder.'
    },
    porQue: '«As far as» mide distancia («hasta donde alcanza...»). Aquí dibuja el borde de tu información: hasta donde llega lo que sabes, es así; más allá de esa frontera no metes las manos al fuego.',
    contexto: [
      {
        titulo: 'Horarios de museo',
        lineas: [
          { quien: 'A', texto: 'Is the history museum open on Tuesdays?' },
          { quien: 'B', texto: '[[As far as I know]], yes. They only close on Mondays.' }
        ]
      },
      {
        titulo: 'Sobre una vacante',
        lineas: [
          { quien: 'A', texto: 'Did they already hire someone for the design role?' },
          { quien: 'B', texto: '[[As far as I know]], interviews are still going on this week.' },
          { quien: 'A', texto: 'Great, then I still have time to send my portfolio.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero pregunta si todavía aceptan tarjetas en la cafetería del edificio. Responde con lo último que sabes.',
        estructura: 'As far as I know, + dato + detalle opcional.',
        modelo: 'As far as I know, they only take cash this week because the card terminal broke.'
      },
      {
        consigna: 'Alguien pregunta si el maestro ya subió las calificaciones finales. Responde sin asegurarlo al cien.',
        estructura: 'As far as I know, + estado actual.',
        modelo: 'As far as I know, he has only graded the written essays so far.'
      }
    ],
    relacionados: ['if-i-remember-correctly', 'off-the-top-of-my-head', 'for-the-most-part']
  },
  {
    id: 'meanwhile',
    texto: 'Meanwhile',
    significado: 'Mientras tanto',
    tipo: 'conector',
    funcion: 'cambiar o enlazar tema',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Muy usado al contar historias, coordinar tareas en paralelo o contrastar dos situaciones simultáneas.',
      situacion: 'Para mostrar lo que otra persona (o tú) estaba haciendo al mismo tiempo en otro lugar.',
      conQuienSi: 'Amigos, compañeros de equipo, familia, en narración oral o escrita.',
      conQuienNo: 'No lo confundas con «while»: «meanwhile» va solo como conector entre dos oraciones («Meanwhile, I waited»), no introduce una cláusula subordinada («meanwhile I was cooking» es error).'
    },
    porQue: 'Literalmente «en el tiempo intermedio» («mean» = intermedio, «while» = rato/tiempo). Sirve también para ironizar cuando alguien sufre o trabaja duro mientras otro está muy cómodo.',
    contexto: [
      {
        titulo: 'Preparando una fiesta',
        lineas: [
          { quien: 'A', texto: 'I will go pick up the ice and drinks.' },
          { quien: 'B', texto: 'Perfect. [[Meanwhile]], I will set up the chairs on the terrace.' }
        ]
      },
      {
        titulo: 'Anécdota de mudanza',
        lineas: [
          { quien: 'A', texto: 'So you were stuck in traffic with the moving truck?' },
          { quien: 'B', texto: 'For two hours! [[Meanwhile]], my roommates were already eating tacos at the new place.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Coordina dos tareas en paralelo con tu compañero antes de una presentación: tú revisas el proyector mientras él imprime las hojas.',
        estructura: 'Tarea 1. Meanwhile, + tarea 2.',
        modelo: 'I will test the projector in the conference room. Meanwhile, can you print ten copies of the handout?'
      },
      {
        consigna: 'Cuenta una anécdota donde tú estabas resolviendo un problema y alguien más estaba relajado al mismo tiempo.',
        estructura: 'Situación 1. Meanwhile, + situación 2 contrastante.',
        modelo: 'I spent all morning fixing the leaky sink. Meanwhile, my cat just sat on the counter watching me.'
      }
    ],
    relacionados: ['speaking-of-which', 'by-the-way']
  },
  {
    id: 'long-story-short',
    texto: 'Long story short',
    significado: 'Para no hacerte el cuento largo / En resumen',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Propio de anécdotas habladas o mensajes donde saltas directo al desenlace.',
      situacion: 'Cuando llevas rato explicando un enredo (o vas a resumir uno muy largo) y brincas directo a cómo terminó.',
      conQuienSi: 'Amigos, compañeros, familia, colegas en charla informal.',
      conQuienNo: 'En un informe escrito formal o un correo ejecutivo largo: ahí usa «In short» o «To summarize».'
    },
    porQue: 'Es el recorte de «To make a long story short» («para hacer corta una historia larga»). Al soltar solo las tres palabras, aceleras la historia sin pedir permiso.',
    contexto: [
      {
        titulo: 'Trámite bancario',
        lineas: [
          { quien: 'A', texto: 'Wait, did the bank finally unblock your card?' },
          { quien: 'B', texto: 'They sent me to three branches and asked for two forms of ID. [[Long story short]], I had to cancel it and get a new one.' }
        ]
      },
      {
        titulo: 'Caminata en la montaña',
        lineas: [
          { quien: 'A', texto: 'How did you end up taking a taxi back from the trail?' },
          { quien: 'B', texto: '[[Long story short]], we took a wrong turn at the fork and walked five extra miles.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Resume un enredo con una entrega de paquetería y ve directo a cómo lo resolviste.',
        estructura: 'Breve contexto. Long story short, + desenlace.',
        modelo: 'The courier marked my address as invalid twice. Long story short, I drove to their warehouse and picked it up myself.'
      },
      {
        consigna: 'Cuenta en corto cómo acabaste adoptando o cuidando una planta o mascota inesperada.',
        estructura: 'Long story short, + resultado.',
        modelo: 'My neighbor moved abroad for six months and could not take her ferns. Long story short, my living room is now a greenhouse.'
      }
    ],
    relacionados: ['at-the-end-of-the-day', 'either-way']
  },
  {
    id: 'even-so',
    texto: 'Even so',
    significado: 'Aun así / Con todo',
    tipo: 'conector',
    funcion: 'matizar y contrastar',
    registro: 'formal',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro. Más breve y contundente que «Having said that»; brilla tanto en charla seria como en escritura.',
      situacion: 'Cuando aceptas que un argumento o dato anterior es cierto, pero afirmas que la conclusión contraria sigue en pie.',
      conQuienSi: 'Colegas, profesores, clientes, lectores de ensayos o reportes.',
      conQuienNo: 'Si no hubo ninguna concesión antes, o si quieres sonar muy coloquial entre amigos («Still» es más ligero).'
    },
    porQue: '«Even» enfatiza («incluso») y «so» significa «siendo así». Literalmente dice «incluso siendo eso cierto»: le quita fuerza al obstáculo que acabas de admitir sin negarlo.',
    contexto: [
      {
        titulo: 'Decisión de inversión',
        lineas: [
          { quien: 'A', texto: 'The repairs on the building will be expensive.' },
          { quien: 'B', texto: '[[Even so]], buying now is still cheaper than renting for five more years.' }
        ]
      },
      {
        titulo: 'Entrenamiento para carrera',
        lineas: [
          { quien: 'A', texto: 'You only had four weeks to train for the half marathon, right?' },
          { quien: 'B', texto: 'Yes. [[Even so]], I managed to finish under two hours.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Reconoce que el examen de certificación es caro, pero defiende que aun así vale la pena presentarlo.',
        estructura: 'Concesión. Even so, + postura.',
        modelo: 'The certification exam is pricey. Even so, it opens doors to senior roles within a few months.'
      },
      {
        consigna: 'Admite que el nuevo horario de trenes tiene menos frecuencias, pero señala que sigue siendo mejor opción que manejar.',
        estructura: 'Dato negativo. Even so, + conclusión a favor.',
        modelo: 'The evening train only runs once an hour now. Even so, it beats sitting in highway traffic for ninety minutes.'
      }
    ],
    relacionados: ['that-said', 'having-said-that', 'on-the-other-hand']
  },
  {
    id: 'in-that-case',
    texto: 'In that case',
    significado: 'En ese caso / Siendo así',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Directo y claro en cualquier situación cotidiana o laboral.',
      situacion: 'Para reaccionar a un dato nuevo que el otro te acaba de dar y ajustar el plan en consecuencia.',
      conQuienSi: 'Cualquiera: vendedores, colegas, amigos, profesores, médicos.',
      conQuienNo: 'Si estás hablando de un caso médico o legal literal en tercera persona; aquí «that case» es «si esa es la situación».'
    },
    porQue: 'Retoma el escenario que la otra persona acaba de plantear («that case») para deducir de inmediato el siguiente paso lógico. No se usa para empezar una historia desde cero.',
    contexto: [
      {
        titulo: 'Comprando en una tienda',
        lineas: [
          { quien: 'A', texto: 'This jacket runs a little small around the shoulders.' },
          { quien: 'B', texto: '[[In that case]], let me try the large instead of the medium.' }
        ]
      },
      {
        titulo: 'Cambiando una junta',
        lineas: [
          { quien: 'A', texto: 'Diego is stuck at the airport and will not join until four.' },
          { quien: 'B', texto: '[[In that case]], let us push the budget review to tomorrow morning.' },
          { quien: 'A', texto: 'Sounds smart, I will send the invite.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te avisan que el restaurante no acepta reservaciones los viernes. Responde proponiendo llegar temprano.',
        estructura: 'In that case, + propuesta práctica.',
        modelo: 'In that case, let us get there around six-thirty before the line gets long.'
      },
      {
        consigna: 'Un cliente dice que prefiere pagar en dos partes en lugar de contado. Ajusta el acuerdo.',
        estructura: 'In that case, + siguiente paso.',
        modelo: 'In that case, I will split the invoice into two payments and send the first link today.'
      }
    ],
    relacionados: ['either-way', 'as-a-result']
  },
  {
    id: 'not-to-mention',
    texto: 'Not to mention',
    significado: 'Por no mencionar / Y eso sin contar',
    tipo: 'conector',
    funcion: 'sumar o concluir',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy natural al argumentar en voz alta y también en artículos o correos persuasivos.',
      situacion: 'Después de dar una razón fuerte, para añadir un remate todavía más obvio o pesado («y eso sin hablar de...»).',
      conQuienSi: 'Amigos, colegas, clientes, profesores en debate.',
      conQuienNo: 'Al inicio absoluto de una conversación sin nada previo que reforzar.'
    },
    porQue: 'Es una falsa preterición: dices «para no mencionar X» justo mientras mencionas X. El truco retórico hace que X suene tan evidente que casi sobraba decirlo, y por eso remata el argumento.',
    contexto: [
      {
        titulo: 'Elegir una casa en renta',
        lineas: [
          { quien: 'A', texto: 'Why do you like the neighborhood so much?' },
          { quien: 'B', texto: 'It is quiet and safe, [[not to mention]] it is ten minutes from the subway.' }
        ]
      },
      {
        titulo: 'Argumentando en el trabajo',
        lineas: [
          { quien: 'A', texto: 'Keeping that legacy system costs us hours of manual fixes every week.' },
          { quien: 'B', texto: 'Yes, [[not to mention]] the security risks of running unpatched software.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Defiende por qué aprender inglés te sirve en tu área, sumando un beneficio extra al final.',
        estructura: 'Beneficio principal, not to mention + beneficio adicional.',
        modelo: 'Learning English gives me access to better documentation, not to mention remote job opportunities.'
      },
      {
        consigna: 'Explica por qué no te conviene mudarte tan lejos del centro usando un remate de costo o tiempo.',
        estructura: 'Inconveniente 1, not to mention + inconveniente 2.',
        modelo: 'The commute would take over an hour each way, not to mention the cost of gas and tolls.'
      }
    ],
    relacionados: ['on-top-of-that', 'that-said']
  },
  {
    id: 'come-to-think-of-it',
    texto: 'Come to think of it',
    significado: 'Ahora que lo pienso',
    tipo: 'conector',
    funcion: 'cambiar o enlazar tema',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Exclusivo de conversación espontánea o mensajes cercanos.',
      situacion: 'Cuando estás hablando y de repente te cae el veinte de un dato que cambia lo que estabas diciendo.',
      conQuienSi: 'Amigos, familia, compañeros cercanos.',
      conQuienNo: 'En textos formales o presentaciones preparadas: fingir que se te acaba de ocurrir algo en un reporte escrito suena extraño.'
    },
    porQue: 'Es la forma corta de «When I come to think of it» («cuando llego a pensarlo»). Marca un giro mental en tiempo real: ibas por una línea, te detienes y recuerdas algo clave.',
    contexto: [
      {
        titulo: 'Buscando los lentes',
        lineas: [
          { quien: 'A', texto: 'Have you seen my sunglasses anywhere?' },
          { quien: 'B', texto: 'No, maybe in the car? Wait, [[come to think of it]], you left them on the table at the cafe.' }
        ]
      },
      {
        titulo: 'Sobre un compañero ausente',
        lineas: [
          { quien: 'A', texto: 'Is Marco joining the call today?' },
          { quien: 'B', texto: '[[Come to think of it]], he told me yesterday he had a dentist appointment at eleven.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Alguien pregunta por qué no ha llegado el correo de confirmación y de pronto recuerdas que revisaste otra cuenta.',
        estructura: 'Come to think of it, + lo que acabas de recordar.',
        modelo: 'Come to think of it, I signed up with my personal email instead of my work address.'
      },
      {
        consigna: 'Estás planeando una carne asada y de repente recuerdas que uno de tus invitados es vegetariano.',
        estructura: 'Come to think of it, + detalle importante.',
        modelo: 'Come to think of it, Lucia does not eat meat, so we should grill some veggies and portobello mushrooms too.'
      }
    ],
    relacionados: ['now-that-you-mention-it', 'speaking-of-which']
  },
  {
    id: 'kind-of',
    texto: 'kind of',
    significado: 'Medio / Algo / Más o menos',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Informal en habla espontánea; suele pronunciarse «kinda». En escritura formal usa «somewhat» o «rather».',
      situacion: 'Para no sonar tajante: rebajar una crítica, describir una sensación rara o suavizar una negativa.',
      conQuienSi: 'Amigos, compañeros, familia, conversación casual.',
      conQuienNo: 'En ensayos académicos, cartas formales o juntas ejecutivas exigentes. Y no lo metas en todas las frases porque proyecta inseguridad.'
    },
    porQue: "Literalmente es «un tipo de» («a kind of tree»). Delante de un adjetivo o verbo («kind of tired», «kind of liked it») deja de clasificar y funciona como adverbio atenuador: «medio cansado». Traducirlo como «tipo de» en ese contexto no tiene sentido.",
    contexto: [
      {
        titulo: 'Saliendo del cine',
        lineas: [
          { quien: 'A', texto: 'Did you like the documentary?' },
          { quien: 'B', texto: 'It was [[kind of]] slow in the first half, though the interviews at the end were great.' }
        ]
      },
      {
        titulo: 'En la cocina',
        lineas: [
          { quien: 'A', texto: 'Are you hungry? I can heat up some soup.' },
          { quien: 'B', texto: 'I am [[kind of]] full already, maybe just a cup of tea.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero pregunta qué te pareció su borrador de diseño. Tienes una observación, pero quieres decirla con suavidad.',
        estructura: 'It looks kind of + adjetivo, but + punto positivo.',
        modelo: 'The homepage looks kind of crowded on mobile, though the color palette works really well.'
      },
      {
        consigna: 'Un amigo te llama a las diez de la noche para platicar, pero tienes sueño. Díselo sin sonar dramático y propone hablar mañana.',
        estructura: "I'm kind of + adjetivo + right now. + propuesta.",
        modelo: "I'm kind of beat right now. Can I call you tomorrow morning on my walk?"
      }
    ],
    relacionados: ['sort-of', 'more-or-less', 'i-might-be-wrong-but']
  },
  {
    id: 'i-might-be-wrong-but',
    texto: 'I might be wrong, but',
    significado: 'Puede que me equivoque, pero',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy útil en clases, juntas y debates donde quieres cuidar el trato.',
      situacion: 'Justo antes de corregir a alguien, señalar un error de cálculo o dar una opinión contraria a la mayoría.',
      conQuienSi: 'Profesores, jefes, compañeros, clientes, gente con más experiencia.',
      conQuienNo: "Cuando estás cien por ciento seguro de un dato crítico (seguridad, dosis, contraseña). Ahí di «I'm pretty sure» para que te tomen en serio."
    },
    porQue: 'Es cortesía táctica: te bajas del pedestal de la certeza antes de contradecir, para que el otro no se ponga a la defensiva. Casi nunca expresa duda real; «might» suaviza más que «may».',
    contexto: [
      {
        titulo: 'Revisando una fecha límite',
        lineas: [
          { quien: 'A', texto: 'So the tax filing deadline is next Monday.' },
          { quien: 'B', texto: '[[I might be wrong, but]] I think the portal closes this Friday at five.' },
          { quien: 'A', texto: 'Whoa, let me check right now.' }
        ]
      },
      {
        titulo: 'Eligiendo ruta',
        lineas: [
          { quien: 'A', texto: 'Should we take the highway exit here?' },
          { quien: 'B', texto: '[[I might be wrong, but]] that exit only goes north toward the toll road.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En una junta alguien propone mandar una encuesta de treinta preguntas. Di con tacto que nadie la va a contestar.',
        estructura: 'I might be wrong, but I think + opinión + because + razón.',
        modelo: 'I might be wrong, but I think thirty questions is too long, because most customers quit after five.'
      },
      {
        consigna: 'Corrige suavemente a un amigo que cree que la tienda cierra a las nueve, cuando tú crees que cierra a las ocho.',
        estructura: 'I might be wrong, but + corrección suave.',
        modelo: 'I might be wrong, but I think they close at eight on Sundays.'
      }
    ],
    relacionados: ['i-could-be-wrong', 'kind-of', 'if-i-remember-correctly']
  },
  {
    id: 'sort-of',
    texto: 'sort of',
    significado: 'Como que / Más o menos / En cierto modo',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro al hablar; suena «sorta» en conversación rápida.',
      situacion: 'Cuando buscas describir algo aproximado, responder «pues más o menos» a una pregunta de sí/no, o matizar un verbo.',
      conQuienSi: 'Amigos, compañeros, familia, charlas relajadas.',
      conQuienNo: 'En reportes escritos, definiciones técnicas o respuestas legales donde hace falta precisión.'
    },
    porQue: 'Igual que «kind of», nació como «tipo/clase de» («a sort of bird»), pero frente a verbos o adjetivos («I sort of agree») perdió el sentido de categoría y pasó a indicar aproximación: «como que sí, pero no del todo».',
    contexto: [
      {
        titulo: 'Después de una entrevista',
        lineas: [
          { quien: 'A', texto: 'Did they give you an idea of the salary range?' },
          { quien: 'B', texto: '[[Sort of]]. They gave a wide range and said it depends on the final round.' }
        ]
      },
      {
        titulo: 'Explicando un puesto nuevo',
        lineas: [
          { quien: 'A', texto: 'So are you managing the engineering team now?' },
          { quien: 'B', texto: '[[Sort of]]—I coordinate the releases, though I do not handle hiring.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te preguntan si ya terminaste de empacar para el viaje. Responde que más o menos y explica qué falta.',
        estructura: 'Sort of— + lo que falta por hacer.',
        modelo: 'Sort of—my clothes are in the suitcase, but I still need to pack chargers and toiletries.'
      },
      {
        consigna: 'Di que como que entiendes la nueva regla de impuestos, aunque te gustaría ver un ejemplo numérico.',
        estructura: 'I sort of + verbo + , though + petición.',
        modelo: 'I sort of understand how the new deduction works, though seeing a real example would help.'
      }
    ],
    relacionados: ['kind-of', 'more-or-less', 'i-guess']
  },
  {
    id: 'i-guess',
    texto: 'I guess',
    significado: 'Supongo / Pues creo que sí',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Muy común al hablar y en mensajes cortos.',
      situacion: 'Para aceptar un plan sin entusiasmo desbordado, hacer una deducción rápida o responder con cautela.',
      conQuienSi: 'Amigos, pareja, compañeros cercanos.',
      conQuienNo: 'En entrevistas de trabajo o presentaciones si quieres proyectar convicción: «I guess I can lead the team» suena a que no quieres o no sabes si puedes.'
    },
    porQue: '«Guess» es «adivinar», pero en la frase hecha «I guess» no estás jugando a adivinar: marcas resignación amable, duda ligera o falta de certeza completa. «I guess so» equivale a «pues sí, supongo».',
    contexto: [
      {
        titulo: 'Decidiendo dónde cenar',
        lineas: [
          { quien: 'A', texto: 'The taco place is packed. Should we just grab pizza next door?' },
          { quien: 'B', texto: '[[I guess]] so, I do not feel like waiting forty minutes.' }
        ]
      },
      {
        titulo: 'Esperando un paquete',
        lineas: [
          { quien: 'A', texto: 'No delivery yet and it is already seven.' },
          { quien: 'B', texto: '[[I guess]] it will show up tomorrow morning instead.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu equipo se quedó sin café y te proponen ir por uno a la esquina antes de seguir. Acepta con naturalidad.',
        estructura: 'I guess + aceptación o razón breve.',
        modelo: 'I guess a quick coffee break would actually help us finish this faster.'
      },
      {
        consigna: 'Tu amigo no contesta las llamadas. Deduce sin asegurarlo que sigue en el gimnasio.',
        estructura: 'I guess + suposición.',
        modelo: 'I guess he is still at the gym and left his phone in the locker.'
      }
    ],
    relacionados: ['sort-of', 'it-depends-on']
  },
  {
    id: 'not-necessarily',
    texto: 'Not necessarily',
    significado: 'No necesariamente',
    tipo: 'atenuador',
    funcion: 'matizar y contrastar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Igual de efectivo en debates laborales, clases y pláticas cotidianas.',
      situacion: 'Para frenar una generalización («si es más caro, es mejor») sin decirle al otro que está totalmente equivocado.',
      conQuienSi: 'Colegas, jefes, profesores, amigos, clientes.',
      conQuienNo: 'Cuando la respuesta real es un «no» rotundo y categórico: usar «not necessarily» deja puerta abierta donde no la hay.'
    },
    porQue: 'Niega la conexión automática («necesariamente»), no el hecho completo. Es elegante porque concede que el otro puede tener razón a veces, pero demuestra que hay excepciones importantes.',
    contexto: [
      {
        titulo: 'Hablando de precios',
        lineas: [
          { quien: 'A', texto: 'If we buy the most expensive headphones, they will last longer, right?' },
          { quien: 'B', texto: '[[Not necessarily]]. Sometimes you just pay for the brand name and fancy packaging.' }
        ]
      },
      {
        titulo: 'Sobre horas de estudio',
        lineas: [
          { quien: 'A', texto: 'Studying four hours straight is the best way to pass.' },
          { quien: 'B', texto: '[[Not necessarily]]. Short, focused sessions usually stick better.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Alguien dice que trabajar más horas siempre produce mejores resultados. Matiza esa idea con un ejemplo.',
        estructura: 'Not necessarily. + contraejemplo.',
        modelo: 'Not necessarily. After eight hours, people usually make more mistakes that take time to fix later.'
      },
      {
        consigna: 'Un amigo asume que vivir en un departamento más chico siempre sale más barato. Corrige la generalización.',
        estructura: 'Not necessarily. + factor que cambia el caso.',
        modelo: 'Not necessarily. A tiny studio in the center can cost more than a two-bedroom farther out.'
      }
    ],
    relacionados: ['to-some-extent', 'to-be-fair', 'that-said']
  },
  {
    id: 'to-be-fair',
    texto: 'To be fair',
    significado: 'Siendo justos / La verdad sea dicha',
    tipo: 'atenuador',
    funcion: 'matizar y contrastar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado en conversación y análisis equilibrados.',
      situacion: 'Para defender o dar contexto a alguien (o algo) que está recibiendo críticas, o antes de admitir el mérito del lado contrario.',
      conQuienSi: 'Amigos, colegas, jefes, en mesas de debate o evaluaciones.',
      conQuienNo: 'En reportes técnicos objetivos donde no estás evaluando culpas o méritos personales.'
    },
    porQue: 'Significa «para hacer justicia con los hechos». Le quita filo a una crítica reconociendo las circunstancias atenuantes («hay que reconocer que...»). En inglés británico aparece también al final de la frase.',
    contexto: [
      {
        titulo: 'Sobre un retraso',
        lineas: [
          { quien: 'A', texto: 'The contractor still has not finished painting the kitchen.' },
          { quien: 'B', texto: '[[To be fair]], it rained all week and the walls would not dry.' }
        ]
      },
      {
        titulo: 'Criticando una aplicación',
        lineas: [
          { quien: 'A', texto: 'The old app was clunky.' },
          { quien: 'B', texto: '[[To be fair]], they built it ten years ago with a tiny team, and it never crashed.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero se queja de que el nuevo integrante pregunta mucho. Defiéndelo recordando que apenas lleva una semana.',
        estructura: 'To be fair, + circunstancia que explica la situación.',
        modelo: 'To be fair, it is only his first week and our internal docs are pretty outdated.'
      },
      {
        consigna: 'Admite algo bueno de una película o restaurante que todo mundo critica.',
        estructura: 'To be fair, + punto rescatable.',
        modelo: 'To be fair, the soundtrack and cinematography were great, even if the plot dragged.'
      }
    ],
    relacionados: ['that-said', 'not-necessarily', 'fair-enough']
  },
  {
    id: 'if-i-remember-correctly',
    texto: 'If I remember correctly',
    significado: 'Si no recuerdo mal',
    tipo: 'atenuador',
    funcion: 'delimitar lo que sabes',
    registro: 'formal',
    tema: 'escuela y trabajo',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro. Muy natural en juntas, correos y clases; su versión más relajada es «If I recall» o «If I remember right».',
      situacion: 'Cuando citas una cifra, una fecha o un acuerdo pasado de memoria y quieres protegerte por si baila un detalle.',
      conQuienSi: 'Jefes, clientes, profesores, colegas en reuniones.',
      conQuienNo: 'Si tienes el documento abierto enfrente: en vez de citar de memoria, míralo y da el dato exacto.'
    },
    porQue: 'Nota la diferencia clave con el español: nosotros decimos «si no recuerdo mal» (en negativo), mientras el inglés lo dice en positivo: «si recuerdo correctamente». Traducirlo palabra por palabra como «if I don\'t remember badly» suena falso.',
    contexto: [
      {
        titulo: 'Recordando un acuerdo previo',
        lineas: [
          { quien: 'A', texto: 'Did we promise the client custom reports in phase one?' },
          { quien: 'B', texto: '[[If I remember correctly]], custom reports were left for phase two in the signed scope.' }
        ]
      },
      {
        titulo: 'Sobre una lectura de clase',
        lineas: [
          { quien: 'A', texto: 'Who wrote the article on urban transit we read last month?' },
          { quien: 'B', texto: '[[If I remember correctly]], it was a professor from Toronto.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En una junta, menciona de memoria qué porcentaje de descuento acordaron el año pasado con un proveedor.',
        estructura: 'If I remember correctly, + dato del pasado.',
        modelo: 'If I remember correctly, they gave us a fifteen percent discount on annual renewals.'
      },
      {
        consigna: 'Recuérdale a un amigo en qué calle estaba aquella librería a la que fueron hace meses.',
        estructura: 'If I remember correctly, + ubicación.',
        modelo: 'If I remember correctly, the bookstore was two blocks north of the main plaza.'
      }
    ],
    relacionados: ['as-far-as-i-know', 'off-the-top-of-my-head', 'i-might-be-wrong-but']
  },
  {
    id: 'it-depends-on',
    texto: 'It depends on',
    significado: 'Depende de',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Indispensable en pláticas, presupuestos, diagnósticos y planes.',
      situacion: 'Cuando te piden una respuesta cerrada («¿cuánto cuesta?», «¿a qué hora llegas?»), pero la respuesta cambia según una condición.',
      conQuienSi: 'Cualquiera: clientes, amigos, médicos, profesores.',
      conQuienNo: 'No lo digas sin «on» antes de un sustantivo («It depends the weather» es error muy común; lleva siempre «on», o va solo como «It depends»).'
    },
    porQue: 'La preposición fija en inglés es «on» («colgar de / apoyarse en»), nunca «of» ni nada sin preposición. Si va solo sin complemento, se dice «It depends»; en cuanto nombras el factor, aparece «on».',
    contexto: [
      {
        titulo: 'Cotizando un diseño',
        lineas: [
          { quien: 'A', texto: 'How long does it take to build a landing page?' },
          { quien: 'B', texto: '[[It depends on]] whether the copy and photos are ready when we start.' }
        ]
      },
      {
        titulo: 'Planeando el fin de semana',
        lineas: [
          { quien: 'A', texto: 'Are we hiking on Saturday morning?' },
          { quien: 'B', texto: '[[It depends on]] the weather. If it storms Friday night, the trail gets super muddy.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te preguntan cuánto tiempo tardas en llegar al trabajo o escuela. Explica de qué factor depende.',
        estructura: 'It depends on + factor (sustantivo o how/when...).',
        modelo: 'It depends on the time I leave: at seven it takes twenty minutes, at eight almost an hour.'
      },
      {
        consigna: 'Un amigo pregunta cuánto cuesta comer bien en tu zona. Responde según el tipo de lugar.',
        estructura: 'It depends on + condición.',
        modelo: 'It depends on where you go—street tacos are super cheap, while sit-down spots cost a bit more.'
      }
    ],
    relacionados: ['i-guess', 'either-way']
  },
  {
    id: 'more-or-less',
    texto: 'more or less',
    significado: 'Más o menos / Aproximadamente',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Sirve para cantidades, estados de avance y acuerdos aproximados.',
      situacion: 'Cuando algo está casi terminado o un número es aproximado, y no vale la pena ser exacto al milímetro.',
      conQuienSi: 'Compañeros, amigos, clientes en estimaciones informales.',
      conQuienNo: 'Ojo: en inglés no se usa para responder «¿Cómo estás?» («How are you?» -> «More or less» suena raro). Para eso di «So-so» o «Not bad».'
    },
    porQue: 'Aunque coincide palabra por palabra con «más o menos», su uso es más estrecho que en español: sirve para «aproximadamente» o «en esencia» («the report is more or less done»), no para tu estado de ánimo.',
    contexto: [
      {
        titulo: 'Avance de un proyecto',
        lineas: [
          { quien: 'A', texto: 'Is the slide deck ready for tomorrow?' },
          { quien: 'B', texto: '[[More or less]]. I just need to swap two charts on the last slide.' }
        ]
      },
      {
        titulo: 'Presupuesto aproximado',
        lineas: [
          { quien: 'A', texto: 'How much did the car service end up costing?' },
          { quien: 'B', texto: 'Two hundred dollars, [[more or less]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di que ya terminaste de limpiar o acomodar tu cuarto casi por completo.',
        estructura: 'Sujeto + verbo + more or less + participio o adjetivo.',
        modelo: 'The apartment is more or less packed; I only have the kitchen boxes left.'
      },
      {
        consigna: 'Estima cuántos minutos te falta para terminar una tarea sin comprometerte al segundo.',
        estructura: 'It will take + cantidad + more or less.',
        modelo: 'Finishing these slides will take about thirty minutes, more or less.'
      }
    ],
    relacionados: ['kind-of', 'sort-of', 'for-the-most-part']
  },
  {
    id: 'as-it-turns-out',
    texto: 'As it turns out',
    significado: 'Resulta que',
    tipo: 'atenuador',
    funcion: 'aclarar o corregir',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy natural al contar cómo se resolvió un misterio, una sospecha o una coincidencia.',
      situacion: 'Cuando descubres después de investigar o esperar que la realidad era distinta a lo que pensabas.',
      conQuienSi: 'Colegas, amigos, médicos, clientes, al narrar hechos.',
      conQuienNo: 'Si estás explicando una regla general que siempre ocurre; aquí siempre hay un descubrimiento concreto tras los hechos.'
    },
    porQue: '«Turn out» significa «desembocar / resultar al final» (como girar la esquina y ver qué había). El «as» inicial conecta ese desenlace con la historia que venías contando: «tal como vino a resultar».',
    contexto: [
      {
        titulo: 'Buscando un fallo técnico',
        lineas: [
          { quien: 'A', texto: 'Did you figure out why the login page kept timing out?' },
          { quien: 'B', texto: '[[As it turns out]], the password reset link was pointing to our old domain.' }
        ]
      },
      {
        titulo: 'Coincidencia de vecinos',
        lineas: [
          { quien: 'A', texto: 'Wait, you know Sofía from the design studio?' },
          { quien: 'B', texto: 'Yeah! [[As it turns out]], we went to the same high school years ago.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta que pensaste que habías perdido las llaves, pero resultó que estaban en la bolsa de tu chamarra.',
        estructura: 'Idea previa. As it turns out, + realidad.',
        modelo: 'I tore the living room apart looking for my keys. As it turns out, they were in my coat pocket the whole time.'
      },
      {
        consigna: 'Explica que pensaban contratar una herramienta de pago, pero resultó que la universidad ya tenía licencia.',
        estructura: 'As it turns out, + descubrimiento.',
        modelo: 'As it turns out, our university already pays for a campus license, so we get it for free.'
      }
    ],
    relacionados: ['believe-it-or-not', 'as-a-matter-of-fact']
  },
  {
    id: 'to-some-extent',
    texto: 'to some extent',
    significado: 'Hasta cierto punto / En cierta medida',
    tipo: 'atenuador',
    funcion: 'matizar y contrastar',
    registro: 'formal',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Formal a neutro. Muy útil en debates, ensayos, entrevistas y juntas de trabajo.',
      situacion: 'Cuando estás de acuerdo parcialmente con un diagnóstico o una opinión, pero no quieres validarla al cien por ciento.',
      conQuienSi: 'Profesores, directivos, clientes, en exposiciones o artículos.',
      conQuienNo: 'En plática muy casual entre amigos sobre algo simple («I like pizza to some extent» suena robótico).'
    },
    porQue: '«Extent» es «alcance / medida». Dices literalmente «hasta cierto alcance»: reconoces que la idea aplica dentro de una franja, pero trazas un límite invisible donde deja de aplicar.',
    contexto: [
      {
        titulo: 'Analizando una campaña',
        lineas: [
          { quien: 'A', texto: 'Do you think the price drop caused all the new sign-ups?' },
          { quien: 'B', texto: '[[To some extent]], yes, though the referral program helped too.' }
        ]
      },
      {
        titulo: 'Debate sobre trabajo remoto',
        lineas: [
          { quien: 'A', texto: 'Working fully remote hurts team bonding.' },
          { quien: 'B', texto: 'I agree [[to some extent]], which is why quarterly meetups help so much.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Alguien dice que memorizar vocabulario no sirve para hablar inglés. Responde que sirve hasta cierto punto, pero no basta solo con eso.',
        estructura: 'I agree to some extent, + matiz o condición.',
        modelo: 'I agree to some extent, since flashcards help at first, but you still need real conversations.'
      },
      {
        consigna: 'Admite en una junta que la automatización ahorra tiempo en cierta medida, pero sigue requiriendo revisión humana.',
        estructura: 'Afirmación + to some extent, + límite.',
        modelo: 'Automation speeds up reporting to some extent, yet someone still has to verify edge cases.'
      }
    ],
    relacionados: ['not-necessarily', 'for-the-most-part', 'that-said']
  },
  {
    id: 'i-hate-to-say-it-but',
    texto: 'I hate to say it, but',
    significado: 'Odio decirlo, pero / Qué pena decirlo, pero',
    tipo: 'atenuador',
    funcion: 'avisar o rechazar con tacto',
    registro: 'informal',
    tema: 'opinión',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muestra empatía antes de soltar una mala noticia o una verdad que nadie quiere oír.',
      situacion: 'Cuando tienes que admitir que algo falló, que alguien tenía razón en algo malo o que toca cancelar un plan.',
      conQuienSi: 'Amigos, compañeros de equipo, pareja, familia.',
      conQuienNo: 'Con un cliente molesto o en un correo corporativo serio: «hate» suena demasiado emocional; ahí usa «Unfortunately».'
    },
    porQue: 'Al decir «odio tener que decir esto», separas tus ganas de la realidad: dejas claro que no disfrutas dar la mala noticia ni hacer de aguafiestas, solo estás siendo realista.',
    contexto: [
      {
        titulo: 'Arreglando una fuga',
        lineas: [
          { quien: 'A', texto: 'Do you think tightening that valve stopped the drip?' },
          { quien: 'B', texto: '[[I hate to say it, but]] the pipe itself is cracked. We need to call a plumber.' }
        ]
      },
      {
        titulo: 'Sobre un viaje en carretera',
        lineas: [
          { quien: 'A', texto: 'Can we still make it to the lake before sunset?' },
          { quien: 'B', texto: '[[I hate to say it, but]] with this traffic, we will not get there until dark.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Dile con empatía a un compañero que su idea para el evento se sale por mucho del presupuesto disponible.',
        estructura: 'I hate to say it, but + realidad difícil.',
        modelo: 'I hate to say it, but renting that venue takes up almost our entire annual budget.'
      },
      {
        consigna: 'Admite que tu teléfono ya no tiene arreglo barato y toca cambiarlo.',
        estructura: 'I hate to say it, but + conclusión inevitable.',
        modelo: 'I hate to say it, but fixing the screen costs almost as much as a refurbished phone.'
      }
    ],
    relacionados: ['truth-be-told', 'just-so-you-know', 'here-s-the-thing']
  },
  {
    id: 'i-could-be-wrong',
    texto: 'I could be wrong',
    significado: 'Podría estar equivocado / Igual y me equivoco',
    tipo: 'atenuador',
    funcion: 'suavizar y dudar',
    registro: 'neutro',
    tema: 'opinión',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Puede ir al principio («I could be wrong, but...») o al final de la frase como cierre suavizador.',
      situacion: 'Cuando lanzas una hipótesis, una recomendación o un dato que no verificaste y quieres dejar espacio para que te corrijan.',
      conQuienSi: 'Colegas, profesores, amigos, en lluvias de ideas.',
      conQuienNo: 'Si estás presentando resultados auditados o dando instrucciones médicas/legales donde la duda resta confianza.'
    },
    porQue: 'A diferencia de «I might be wrong, but» (que siempre abre la frase), «I could be wrong» se suelta mucho al final después de tu idea: «The train leaves at four, though I could be wrong». Así entregas el dato y al final bajas la guardia.',
    contexto: [
      {
        titulo: 'Diagnosticando un error',
        lineas: [
          { quien: 'A', texto: 'Why is the dashboard showing zero orders for today?' },
          { quien: 'B', texto: 'The timezone filter might be set to UTC, though [[I could be wrong]].' }
        ]
      },
      {
        titulo: 'Adivinando un edificio',
        lineas: [
          { quien: 'A', texto: 'Is the dentist in the brick building next to the bank?' },
          { quien: 'B', texto: '[[I could be wrong]], yet I think they moved one block down last month.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Lanza una hipótesis de por qué la cafetera de la oficina no prende y cierra aclarando que podrías equivocarte.',
        estructura: 'Hipótesis, though I could be wrong.',
        modelo: 'Someone probably tripped the wall outlet switch, though I could be wrong.'
      },
      {
        consigna: 'Sugiere que un conocido quizá no fue a la reunión porque estaba enfermo, sin asegurarlo.',
        estructura: 'I could be wrong, but + suposición.',
        modelo: 'I could be wrong, but I think he stayed home with a cold today.'
      }
    ],
    relacionados: ['i-might-be-wrong-but', 'if-i-remember-correctly']
  },
  {
    id: 'for-the-most-part',
    texto: 'for the most part',
    significado: 'En su mayor parte / Casi siempre',
    tipo: 'atenuador',
    funcion: 'delimitar lo que sabes',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy natural en evaluaciones, resúmenes de proyectos y descripciones realistas.',
      situacion: 'Para resumir que algo funciona bien o se cumple en general, dejando margen para excepciones menores.',
      conQuienSi: 'Jefes, clientes, profesores, amigos, en reseñas.',
      conQuienNo: 'Si la excepción es enorme o grave: no digas «for the most part the car runs fine» si le fallan los frenos.'
    },
    porQue: 'Literalmente «por la parte más grande» (la mayoría de los casos o del tiempo). Evita caer en el todo o nada («always» / «never»), que casi siempre es fácil de rebatir.',
    contexto: [
      {
        titulo: 'Balance de un semestre',
        lineas: [
          { quien: 'A', texto: 'How did the new lab schedule work out?' },
          { quien: 'B', texto: '[[For the most part]], it ran smoothly. Only the Friday afternoon section felt rushed.' }
        ]
      },
      {
        titulo: 'Evaluando una mudanza',
        lineas: [
          { quien: 'A', texto: 'Do you like living in the new neighborhood?' },
          { quien: 'B', texto: 'Yes, [[for the most part]]. It is peaceful, except for garbage trucks at six a.m.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Resume cómo te fue aprendiendo una herramienta nueva en el trabajo, admitiendo una pequeña dificultad.',
        estructura: 'For the most part, + balance positivo + excepción menor.',
        modelo: 'For the most part, the new spreadsheet formulas are easy, except when importing dates from CSV files.'
      },
      {
        consigna: 'Responde si los clientes están contentos con la última actualización del servicio.',
        estructura: 'Sujeto + verbo + for the most part, + detalle.',
        modelo: 'Customers seem happy with the new search bar for the most part, though a few asked for price filters.'
      }
    ],
    relacionados: ['to-some-extent', 'more-or-less', 'as-far-as-i-know']
  },
  {
    id: 'off-the-top-of-my-head',
    texto: 'Off the top of my head',
    significado: 'Así de memoria / A bote pronto',
    tipo: 'atenuador',
    funcion: 'delimitar lo que sabes',
    registro: 'informal',
    tema: 'escuela y trabajo',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muy frecuente en juntas de trabajo y charlas técnicas cuando te preguntan un dato al vuelo.',
      situacion: 'Cuando das una cifra, una lista o una idea de memoria sin haberla revisado en tus notas.',
      conQuienSi: 'Colegas, jefes, compañeros de clase, amigos.',
      conQuienNo: 'En un contrato escrito o cuando ya buscaste el dato en tu pantalla.'
    },
    porQue: 'La metáfora pinta ideas flotando arriba en tu cabeza, listas para agarrarse sin escarbar en archivos ni consultar apuntes. Aclara al instante que es una respuesta rápida y aproximada.',
    contexto: [
      {
        titulo: 'Pregunta en una junta',
        lineas: [
          { quien: 'A', texto: 'Roughly how many active subscribers do we have in Mexico?' },
          { quien: 'B', texto: '[[Off the top of my head]], around twelve thousand, but let me pull the exact report after the call.' }
        ]
      },
      {
        titulo: 'Buscando recomendaciones',
        lineas: [
          { quien: 'A', texto: 'Can you name three good podcasts for practicing listening?' },
          { quien: 'B', texto: '[[Off the top of my head]], I would try BBC 6 Minute English, All Ears English, and The Daily.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te preguntan de improviso cuánto cuesta renovar el dominio web al año. Responde de memoria y ofrece confirmarlo.',
        estructura: 'Off the top of my head, + cifra aproximada + oferta de verificar.',
        modelo: 'Off the top of my head, it is around fifteen dollars a year, though I can check the invoice.'
      },
      {
        consigna: 'Un amigo te pide tres películas buenas para ver hoy en la noche. Da tres opciones al vuelo.',
        estructura: 'Off the top of my head, + lista breve.',
        modelo: 'Off the top of my head, Knives Out, Arrival, and Parasite are all great picks.'
      }
    ],
    relacionados: ['if-i-remember-correctly', 'as-far-as-i-know']
  },
  {
    id: 'fair-enough',
    texto: 'Fair enough',
    significado: 'Está bien / Tiene sentido / Va',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Propio del inglés británico, aunque también se oye a diario en Norteamérica.',
      situacion: 'Cuando el otro da una explicación razonable (para cancelar, cobrar algo o pensar distinto) y decides aceptarla sin discutir.',
      conQuienSi: 'Amigos, compañeros, conocidos, colegas de confianza.',
      conQuienNo: 'Cuando un jefe o profesor te da una orden directa: puede sonar a que evalúas si su instrucción te parece justa o no. Ahí usa «That makes sense».'
    },
    porQue: '«Fair» es «justo, razonable» y «enough», «suficiente»: lo que dijiste es lo bastante razonable como para dejar el tema ahí. Acepta el punto, aunque a veces con un dejo de «bueno, no insisto».',
    contexto: [
      {
        titulo: 'Cancelación de último minuto',
        lineas: [
          { quien: 'A', texto: 'I have to skip dinner tonight, my brother just landed early and needs a ride.' },
          { quien: 'B', texto: '[[Fair enough]]. Let us catch up next Thursday instead.' }
        ]
      },
      {
        titulo: 'Discutiendo una regla de casa',
        lineas: [
          { quien: 'A', texto: 'I prefer not to run the blender before eight because my room shares that wall.' },
          { quien: 'B', texto: '[[Fair enough]], I can make smoothies after nine.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo rechaza ir a un restaurante picante porque trae mal el estómago. Acepta su razón y sugiere otro lugar.',
        estructura: 'Fair enough. + alternativa.',
        modelo: 'Fair enough. How about the soup and sandwich spot down the street instead?'
      },
      {
        consigna: 'Tu compañero pide dividir las tareas por escrito antes de empezar para evitar malentendidos. Dale la razón.',
        estructura: 'Fair enough, + acuerdo.',
        modelo: 'Fair enough, let us write down who owns each section in a shared doc.'
      }
    ],
    relacionados: ['that-makes-sense', 'no-worries', 'to-be-fair']
  },
  {
    id: 'no-worries',
    texto: 'No worries',
    significado: 'No te preocupes / No pasa nada / De nada',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'informal',
    tema: 'conversación',
    nivel: 'A2',
    uso: {
      registro: 'Informal. De uso constante en mensajes y conversación cara a cara.',
      situacion: 'Para contestar a una disculpa pequeña o a un agradecimiento ligero y quitarle tensión al momento.',
      conQuienSi: 'Amigos, compañeros, meseros, repartidores, conocidos.',
      conQuienNo: 'Si alguien se disculpa por un daño serio o un error laboral grave: puede sonar a que minimizas el problema. Ahí di «I appreciate you telling me».'
    },
    porQue: 'Viene de recortar «There are no worries» («no hay preocupaciones»). Originaria de Australia, hoy cubre tanto «no pasa nada» tras un «sorry» como «de nada» tras un «thanks», un doble uso que en español necesita dos frases distintas.',
    contexto: [
      {
        titulo: 'Llegando tarde al café',
        lineas: [
          { quien: 'A', texto: 'Sorry I am ten minutes late, the bus took forever.' },
          { quien: 'B', texto: '[[No worries]], I just grabbed a table by the window.' }
        ]
      },
      {
        titulo: 'Compartiendo un enlace',
        lineas: [
          { quien: 'A', texto: 'Thanks for sending over the template so fast!' },
          { quien: 'B', texto: '[[No worries]], let me know if any link is broken.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un colega se disculpa por mandarte un archivo con retraso de un par de horas. Tranquilízalo y sigue adelante.',
        estructura: 'No worries! + confirmación de siguiente paso.',
        modelo: 'No worries! I will review it right after lunch and send you comments.'
      },
      {
        consigna: 'Un vecino te agradece por haberle guardado su correspondencia el fin de semana. Responde con calidez.',
        estructura: 'No worries, + frase cordial.',
        modelo: 'No worries at all, glad you had a good trip!'
      }
    ],
    relacionados: ['don-t-mention-it', 'take-your-time', 'fair-enough']
  },
  {
    id: 'that-makes-sense',
    texto: 'That makes sense',
    significado: 'Tiene sentido / Ya entiendo',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Segura y respetuosa tanto con amigos como con jefes, clientes o médicos.',
      situacion: 'Justo después de que alguien te explica por qué algo funciona así o por qué tomó cierta decisión, y por fin te cuadra.',
      conQuienSi: 'Profesores, jefes, clientes, médicos, colegas, amigos.',
      conQuienNo: 'Si la explicación sigue siendo confusa: no lo digas solo por quedar bien cuando necesitas pedir aclaración.'
    },
    porQue: 'En inglés el sentido no «se tiene», «se hace» («make sense», nunca «have sense»). Decir «That makes sense» confirma que el razonamiento cerró en tu cabeza, sin sonar tan coloquial como «Fair enough».',
    contexto: [
      {
        titulo: 'Consulta médica',
        lineas: [
          { quien: 'A', texto: 'Take the pills with food so they do not upset your stomach.' },
          { quien: 'B', texto: '[[That makes sense]]. Should I take them after breakfast and dinner?' },
          { quien: 'A', texto: 'Yes, twelve hours apart.' }
        ]
      },
      {
        titulo: 'En clase de programación',
        lineas: [
          { quien: 'A', texto: 'We store dates in UTC first and convert them only when displaying to the user.' },
          { quien: 'B', texto: 'Oh, [[that makes sense]]—otherwise daylight saving time would break everything.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu jefe explica que movieron la fecha de lanzamiento para evitar chocar con un feriado. Confirma que entiendes la lógica.',
        estructura: 'That makes sense. + comentario breve.',
        modelo: 'That makes sense. Launching right before a long weekend would cut support coverage in half.'
      },
      {
        consigna: 'Un mecánico te explica por qué conviene cambiar dos llantas juntas en el mismo eje. Responde mostrando que entendiste.',
        estructura: 'Okay, that makes sense. + pregunta o aceptación.',
        modelo: 'Okay, that makes sense. Go ahead and replace both front tires then.'
      }
    ],
    relacionados: ['fair-enough', 'i-ll-keep-that-in-mind', 'in-other-words']
  },
  {
    id: 'sounds-good',
    texto: 'Sounds good',
    significado: 'Suena bien / Va, perfecto',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'informal',
    tema: 'planes y acuerdos',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. De las respuestas más usadas para cerrar un horario, un plan o una propuesta.',
      situacion: 'Cuando alguien propone una hora, un lugar o una solución rápida y estás de acuerdo sin más vueltas.',
      conQuienSi: 'Amigos, colegas, clientes conocidos, proveedores en chats.',
      conQuienNo: 'En un contrato formal o correo solemne de cierre legal («Sounds good» para aceptar un convenio oficial suena demasiado ligero).'
    },
    porQue: 'Es el recorte de «That sounds good to me». En español no solemos decir «suena bien» para casi todo lo cotidiano, pero en inglés funciona como el equivalente universal de «va / perfecto / trato hecho».',
    contexto: [
      {
        titulo: 'Acordando una reunión',
        lineas: [
          { quien: 'A', texto: 'How about we meet at ten-thirty near the library?' },
          { quien: 'B', texto: '[[Sounds good]]. See you there.' }
        ]
      },
      {
        titulo: 'Dividiendo cuentas',
        lineas: [
          { quien: 'A', texto: 'I can pay the tip in cash if you cover the bill on your card.' },
          { quien: 'B', texto: '[[Sounds good]] to me!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero propone revisar las diapositivas mañana a las cuatro por videollamada. Acepta y confirma.',
        estructura: 'Sounds good! + confirmación.',
        modelo: 'Sounds good! Send me the meeting link whenever you have it.'
      },
      {
        consigna: 'Tu hermana sugiere pedir comida tailandesa para la noche. Acepta con gusto.',
        estructura: 'Sounds good, + detalle opcional.',
        modelo: 'Sounds good, just make sure one dish is mild for Mom.'
      }
    ],
    relacionados: ['count-me-in', 'it-s-up-to-you', 'let-me-know']
  },
  {
    id: 'i-appreciate-it',
    texto: 'I appreciate it',
    significado: 'Te lo agradezco mucho',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a semiformal. Suena más cálido y sincero que un «Thanks» automático, sin ponerse tieso.',
      situacion: 'Cuando alguien te hace un favor que le costó tiempo o esfuerzo (cubrirte un turno, darte retroalimentación, prestarte algo).',
      conQuienSi: 'Colegas, jefes, profesores, amigos, vecinos, clientes.',
      conQuienNo: 'Por un gesto automático mínimo como que alguien te sostenga el elevador dos segundos («Thanks» basta).'
    },
    porQue: '«Appreciate» no es «apreciar» en sentido artístico o distante; en inglés hablado significa valorar de verdad lo que el otro hizo por ti. «I really appreciate it» sube la calidez sin perder profesionalismo.',
    contexto: [
      {
        titulo: 'Cubriendo un turno',
        lineas: [
          { quien: 'A', texto: 'I switched shifts with you so you can go to your graduation.' },
          { quien: 'B', texto: 'Thank you so much, [[I appreciate it]]. I owe you one!' }
        ]
      },
      {
        titulo: 'Retroalimentación honesta',
        lineas: [
          { quien: 'A', texto: 'I left detailed notes on your resume—hope they are not too blunt.' },
          { quien: 'B', texto: 'Not at all, [[I appreciate it]]. Clear feedback helps a lot.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero se quedó veinte minutos extra para ayudarte a resolver un problema técnico. Agradéceselo sinceramente.',
        estructura: 'Thanks for + acción. I really appreciate it.',
        modelo: 'Thanks for staying late to help me debug that query. I really appreciate it.'
      },
      {
        consigna: 'Un profesor te escribe una carta de recomendación. Responde agradeciendo su tiempo.',
        estructura: 'Thank you for + sustantivo/gerundio; I truly appreciate it.',
        modelo: 'Thank you for writing the recommendation letter on short notice; I truly appreciate it.'
      }
    ],
    relacionados: ['thank-you-in-advance', 'don-t-mention-it', 'no-worries']
  },
  {
    id: 'let-me-know',
    texto: 'Let me know',
    significado: 'Avísame / Me cuentas',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Cierre habitual de mensajes, correos y llamadas.',
      situacion: 'Cuando dejas la pelota en la cancha del otro: que te confirme si puede ir, qué decidió o cuándo llegó bien.',
      conQuienSi: 'Amigos, familia, colegas, clientes, profesores.',
      conQuienNo: 'Si necesitas respuesta urgente con hora fija: «Let me know» suena abierto; ahí agrega fecha («Please let me know by Thursday»).'
    },
    porQue: 'Literalmente «déjame saber». En español casi nunca decimos «déjame saber» (suena a calco); decimos «avísame» o «me dices». Después de «know» van «if», «when», «what» o «whether», nunca «to».',
    contexto: [
      {
        titulo: 'Coordinando una visita',
        lineas: [
          { quien: 'A', texto: 'I might swing by the studio after four.' },
          { quien: 'B', texto: 'Great, [[let me know]] when you are on your way so I can buzz you in.' }
        ]
      },
      {
        titulo: 'Mandando una propuesta',
        lineas: [
          { quien: 'A', texto: 'I just emailed the updated quote with both options.' },
          { quien: 'B', texto: 'Got it, thanks.' },
          { quien: 'A', texto: '[[Let me know]] if you have any questions about the timeline.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Le mandaste un documento a tu compañera para revisión. Pídele que te avise si falta algo.',
        estructura: 'Let me know if + cláusula en presente.',
        modelo: 'Let me know if any section needs more examples before we submit it.'
      },
      {
        consigna: 'Despídete de un amigo que va de regreso a su casa de noche y pídele que te avise cuando llegue.',
        estructura: 'Let me know when + acción en presente.',
        modelo: 'Text me or let me know when you get home safely.'
      }
    ],
    relacionados: ['sounds-good', 'it-s-up-to-you']
  },
  {
    id: 'take-your-time',
    texto: 'Take your time',
    significado: 'Tómate tu tiempo / Sin prisa',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Amable y tranquilizador en situaciones cotidianas o de servicio.',
      situacion: 'Cuando alguien se apura o se disculpa por tardar al elegir, buscar la cartera, responder o terminar un encargo.',
      conQuienSi: 'Amigos, clientes, meseros, estudiantes, colegas.',
      conQuienNo: 'Ojo con el tono: si estás impaciente y lo dices con sarcasmo suena agresivo; con tono normal transmite calma.'
    },
    porQue: 'En español decimos «sin prisa» o «tómate tu tiempo», donde el sujeto recibe calma. En inglés es imperativo amable: «toma tu tiempo», es decir, no me debes rapidez, úsalo como necesites.',
    contexto: [
      {
        titulo: 'En un restaurante',
        lineas: [
          { quien: 'A', texto: 'Sorry, I still cannot decide between the curry and the noodles.' },
          { quien: 'B', texto: '[[Take your time]], there is no rush at all.' }
        ]
      },
      {
        titulo: 'Pidiendo un favor a un colega',
        lineas: [
          { quien: 'A', texto: 'I will look at your draft, though I might not finish until Thursday.' },
          { quien: 'B', texto: '[[Take your time]], the final deadline is not until next Tuesday.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero está buscando su credencial en la mochila mientras la fila avanza lento y se disculpa. Tranquilízalo.',
        estructura: 'Take your time, + frase tranquilizadora.',
        modelo: 'Take your time, the guard has not even opened the gate yet.'
      },
      {
        consigna: 'Un amigo está aprendiendo a manejar estándar y se le apagó el coche en el semáforo. Dales calma sin presionarlo.',
        estructura: 'No worries, take your time. + apoyo.',
        modelo: 'No worries, take your time. Just put it in neutral and start it again.'
      }
    ],
    relacionados: ['no-worries', 'better-late-than-never']
  },
  {
    id: 'it-s-up-to-you',
    texto: "It's up to you",
    significado: 'Como tú veas / Depende de ti',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Directo y amable cuando cedes la decisión a la otra persona.',
      situacion: 'Cuando te dan a elegir entre dos opciones (restaurante, horario, formato) y cualquiera te funciona bien.',
      conQuienSi: 'Amigos, pareja, compañeros, clientes cuando la decisión es suya.',
      conQuienNo: 'Si de verdad sí tienes preferencia pero te da pena decirla, o si el otro te está pidiendo una recomendación experta (con un cliente que te paga por decidir, «It\'s up to you» suena a lavarte las manos).'
    },
    porQue: '«Up to someone» significa «en manos de alguien / responsabilidad de alguien», no tiene nada que ver con «arriba». Si la decisión «está arriba hacia ti», significa que tú tienes la última palabra.',
    contexto: [
      {
        titulo: 'Eligiendo película',
        lineas: [
          { quien: 'A', texto: 'Should we watch the comedy or the thriller tonight?' },
          { quien: 'B', texto: '[[It\'s up to you]]—both have been on my list for months.' }
        ]
      },
      {
        titulo: 'Formato de entrega',
        lineas: [
          { quien: 'A', texto: 'Do you prefer the slides in PDF or PowerPoint?' },
          { quien: 'B', texto: '[[It\'s up to you]], whatever is easier to present on your laptop.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te preguntan si prefieres juntarte en la cafetería o hacer la reunión por videollamada. Cede la decisión con amabilidad.',
        estructura: "It's up to you— + aclaración de que ambas opciones te sirven.",
        modelo: "It's up to you—both options work for me since I live five minutes from the cafe."
      },
      {
        consigna: 'Un cliente pregunta si el botón del formulario debe decir «Enviar» o «Continuar». Dile que queda a su criterio.',
        estructura: "It's up to you, though + sugerencia breve.",
        modelo: "It's up to you, though «Continue» usually feels clearer when there is a second step."
      }
    ],
    relacionados: ['sounds-good', 'it-depends-on', 'let-me-know']
  },
  {
    id: 'better-late-than-never',
    texto: 'Better late than never',
    significado: 'Más vale tarde que nunca',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'neutro',
    tema: 'conversación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Amigable, a veces con un toque de humor ligero.',
      situacion: 'Cuando alguien llega tarde, contesta un mensaje días después o cumple algo que llevaba tiempo posponiendo.',
      conQuienSi: 'Amigos, familia, compañeros con los que hay buen trato.',
      conQuienNo: 'Si la tardanza causó un problema serio o quieres reprender en serio: suena burlón o pasivo-agresivo si estás molesto.'
    },
    porQue: 'Coincide casi palabra por palabra con el refrán en español («mejor tarde que nunca»). Se usa tanto para recibir con humor a quien llegó tarde como para reírte de ti mismo al hacer algo por fin.',
    contexto: [
      {
        titulo: 'Aprendiendo a nadar',
        lineas: [
          { quien: 'A', texto: 'I finally signed up for swimming lessons at thirty-two.' },
          { quien: 'B', texto: 'Good for you! [[Better late than never]].' }
        ]
      },
      {
        titulo: 'Entregando un libro prestado',
        lineas: [
          { quien: 'A', texto: 'Hey, I found the novel you lent me six months ago!' },
          { quien: 'B', texto: 'Ha! [[Better late than never]], thanks for bringing it back.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo por fin responde a una invitación que le mandaste hace cinco días. Recíbelo con humor ligero.',
        estructura: 'Better late than never! + confirmación.',
        modelo: 'Better late than never! Yes, there is still room at the table for Saturday.'
      },
      {
        consigna: 'Cuenta con humor que por fin arreglaste la bicicleta que llevaba meses ponchada en el pasillo.',
        estructura: 'Contexto + Better late than never.',
        modelo: 'I finally patched my bike tire after three months of walking past it. Better late than never.'
      }
    ],
    relacionados: ['no-worries', 'take-your-time']
  },
  {
    id: 'i-ll-keep-that-in-mind',
    texto: "I'll keep that in mind",
    significado: 'Lo tendré en cuenta',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'neutro',
    tema: 'escuela y trabajo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy útil para recibir consejos, advertencias o preferencias ajenas con respeto.',
      situacion: 'Cuando alguien te da un tip práctico, una corrección o una restricción que debes recordar para la próxima.',
      conQuienSi: 'Jefes, profesores, clientes, compañeros, amigos.',
      conQuienNo: 'Si te están dando una orden inmediata que debes hacer ahora mismo: «Lo tendré en cuenta» suena a que lo dejas para después.'
    },
    porQue: 'En español «tener algo en mente» suena más a plan o idea; en inglés «keep something in mind» es guardar un dato o consejo presente para no tropezar después.',
    contexto: [
      {
        titulo: 'Consejo sobre un cliente',
        lineas: [
          { quien: 'A', texto: 'Just a tip: Elena prefers bullet points over long paragraphs in status emails.' },
          { quien: 'B', texto: "Thanks, [[I'll keep that in mind]] for Friday's update." }
        ]
      },
      {
        titulo: 'Recomendación de ruta',
        lineas: [
          { quien: 'A', texto: 'Avoid the bridge after five, it gets completely jammed.' },
          { quien: 'B', texto: "Got it, [[I'll keep that in mind]] when we head back." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero te advierte que la impresora se atasca si pones más de veinte hojas juntas. Agradécelo y di que lo recordarás.',
        estructura: "Thanks, I'll keep that in mind + detalle.",
        modelo: "Thanks, I'll keep that in mind and load smaller stacks from now on."
      },
      {
        consigna: 'Tu profesora te sugiere empezar las presentaciones con un ejemplo real antes de la teoría. Responde con apertura.',
        estructura: "That's helpful—I'll keep that in mind for + ocasión.",
        modelo: "That's helpful—I'll keep that in mind for next week's final presentation."
      }
    ],
    relacionados: ['that-makes-sense', 'i-appreciate-it']
  },
  {
    id: 'count-me-in',
    texto: 'Count me in',
    significado: 'Cuenta conmigo / Yo le entro',
    tipo: 'fórmula',
    funcion: 'aceptar y acordar',
    registro: 'informal',
    tema: 'planes y acuerdos',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Transmite entusiasmo claro al sumarse a un plan grupal.',
      situacion: 'Cuando alguien organiza una salida, un torneo, una cooperación o un proyecto voluntario y quieres apuntarte de una vez.',
      conQuienSi: 'Amigos, compañeros de trabajo o estudio, vecinos.',
      conQuienNo: 'Al aceptar una oferta formal de empleo o un contrato: ahí usa «I accept» o «I would be glad to join».'
    },
    porQue: 'Viene de pasar lista o contar cabezas antes de reservar o comprar («count me in [the group]»). El opuesto exacto es «Count me out» («conmigo no cuenten / paso»).',
    contexto: [
      {
        titulo: 'Organizando un partido',
        lineas: [
          { quien: 'A', texto: 'We are booking a soccer pitch for Wednesday night. Anyone want to join?' },
          { quien: 'B', texto: '[[Count me in]]! What time does it start?' }
        ]
      },
      {
        titulo: 'Regalo grupal en la oficina',
        lineas: [
          { quien: 'A', texto: 'We are pitching in ten dollars each for Ana’s farewell cake.' },
          { quien: 'B', texto: '[[Count me in]], I can send you the transfer right now.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Unos compañeros están armando un grupo de conversación en inglés los sábados por la mañana. Apúntate con entusiasmo.',
        estructura: 'Count me in! + pregunta o comentario práctico.',
        modelo: 'Count me in! Where are we meeting this Saturday?'
      },
      {
        consigna: 'Te invitan a colaborar en una jornada de limpieza del parque del barrio. Di que le entras.',
        estructura: 'Count me in, + lo que puedes aportar.',
        modelo: 'Count me in, I can bring extra trash bags and work gloves.'
      }
    ],
    relacionados: ['sounds-good', 'i-d-rather-not']
  },
  {
    id: 'sorry-to-bother-you',
    texto: 'Sorry to bother you',
    significado: 'Disculpa la molestia',
    tipo: 'fórmula',
    funcion: 'pedir con cortesía',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Fórmula cortés para abrir una interrupción en persona, por teléfono o por chat.',
      situacion: 'Cuando vas a interrumpir a alguien ocupado (con audífonos, trabajando, en mostrador) para hacerle una pregunta o pedir un favor rápido.',
      conQuienSi: 'Desconocidos, colegas concentrados, profesores, personal de tienda.',
      conQuienNo: 'Si es una emergencia real (alarma, accidente): no pidas disculpas por interrumpir, ve directo al grano.'
    },
    porQue: 'En español mexicano «disculpa la molestia» suena muy natural; en inglés evita traducir «molestar» como «molest» (que en inglés tiene otro sentido grave). El verbo correcto y cotidiano para incomodar un poco es «bother».',
    contexto: [
      {
        titulo: 'En una librería',
        lineas: [
          { quien: 'A', texto: '[[Sorry to bother you]], could you check if you have this dictionary in stock?' },
          { quien: 'B', texto: 'No problem at all, let me look it up on the computer.' }
        ]
      },
      {
        titulo: 'Interrumpiendo a un compañero',
        lineas: [
          { quien: 'A', texto: '[[Sorry to bother you]] while you have your headphones on—do you have the Wi-Fi password?' },
          { quien: 'B', texto: 'Sure, it is written on the whiteboard behind you.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Necesitas pedirle a alguien en el tren que te deje pasar al asiento de la ventana. Abre con cortesía.',
        estructura: 'Sorry to bother you, + petición breve.',
        modelo: 'Sorry to bother you, could I squeeze past you to get to the window seat?'
      },
      {
        consigna: 'Escríbele a un compañero de otro equipo en su hora de entrada para pedirle acceso a una carpeta compartida.',
        estructura: 'Hi [nombre], sorry to bother you, + petición.',
        modelo: 'Hi Sam, sorry to bother you, could you grant me view access to the Q2 folder?'
      }
    ],
    relacionados: ['i-was-wondering-if', 'do-you-mind-if', 'would-you-happen-to-know']
  },
  {
    id: 'thank-you-in-advance',
    texto: 'Thank you in advance',
    significado: 'Gracias de antemano',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'formal',
    tema: 'peticiones y favores',
    nivel: 'B1',
    uso: {
      registro: 'Formal a neutro. Propio de correos y mensajes escritos, casi nunca al hablar cara a cara.',
      situacion: 'Al cierre de un correo donde pides un trámite, un dato o una revisión y quieres quedar educado antes de que te respondan.',
      conQuienSi: 'Soporte técnico, administración escolar, proveedores, colegas, profesores.',
      conQuienNo: 'Si estás pidiendo un favor enorme y voluntario: agradecer «por adelantado» puede sentirse como presión para que no digan que no. Ahí mejor di «I would really appreciate any help».',
    },
    porQue: '«In advance» es «por adelantado» (igual que pagar por adelantado, «pay in advance»). Su versión más informal en correos rápidos es «Thanks in advance».',
    contexto: [
      {
        titulo: 'Trámite escolar por correo',
        lineas: [
          { quien: 'A', texto: 'Could you please send me the stamped enrollment letter for my scholarship application?' },
          { quien: 'B', texto: 'Sure, did you include your student ID in the email?' },
          { quien: 'A', texto: 'Yes, it is right below my name. [[Thank you in advance]]!' }
        ]
      },
      {
        titulo: 'Soporte de sistemas',
        lineas: [
          { quien: 'A', texto: 'My account got locked after changing phones. Could you reset my two-factor access?' },
          { quien: 'B', texto: 'I will forward this to IT security. Anything else to add?' },
          { quien: 'A', texto: 'No, that is everything. [[Thank you in advance]] for your help.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cierra un correo a recursos humanos pidiendo tu constancia laboral antes del viernes.',
        estructura: 'Petición clara. Thank you in advance for + sustantivo.',
        modelo: 'Could you please issue my employment letter by Friday? Thank you in advance for your help.'
      },
      {
        consigna: 'Pide por escrito a un proveedor que actualice los datos fiscales de tu factura y cierra con cortesía.',
        estructura: 'Solicitud + detalle. Thank you in advance.',
        modelo: 'Please update the tax ID on invoice 408 and resend the PDF. Thank you in advance.'
      }
    ],
    relacionados: ['i-appreciate-it', 'don-t-mention-it']
  },
  {
    id: 'don-t-mention-it',
    texto: "Don't mention it",
    significado: 'No hay de qué / Ni lo menciones',
    tipo: 'fórmula',
    funcion: 'agradecer y quitar peso',
    registro: 'neutro',
    tema: 'peticiones y favores',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a ligeramente cortés. Más cálido y menos gastado que «You\'re welcome» en ciertas situaciones.',
      situacion: 'Para responder cuando alguien te da las gracias con mucho énfasis por un favor que hiciste con gusto.',
      conQuienSi: 'Vecinos, colegas, clientes, personas mayores, amigos.',
      conQuienNo: 'Si el favor sí te costó muchísimo esfuerzo y estás bromeando con confianza («You owe me coffee!» va mejor ahí).'
    },
    porQue: 'Literalmente «ni lo menciones»: le quitas importancia a lo que hiciste para que el otro no sienta deuda contigo. Equivale exacto al «no hay de qué» del español.',
    contexto: [
      {
        titulo: 'Ayudando con las bolsas',
        lineas: [
          { quien: 'A', texto: 'Thank you so much for carrying those heavy boxes up the stairs!' },
          { quien: 'B', texto: "[[Don't mention it]], happy to help." }
        ]
      },
      {
        titulo: 'Prestando un cargador',
        lineas: [
          { quien: 'A', texto: 'Seriously, thanks for lending me your charger all afternoon.' },
          { quien: 'B', texto: "[[Don't mention it]]. Glad your phone made it through the meeting." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un compañero te agradece muchísimo por haberle explicado cómo usar una tabla dinámica. Responde quitándole peso.',
        estructura: "Don't mention it, + frase amable.",
        modelo: "Don't mention it, anytime you need a hand with Excel just ask."
      },
      {
        consigna: 'Alguien te agradece por haberle devuelto los lentes que dejó olvidados en la sala. Contesta con naturalidad.',
        estructura: "Don't mention it! + comentario breve.",
        modelo: "Don't mention it! Good thing I noticed them before locking up."
      }
    ],
    relacionados: ['no-worries', 'i-appreciate-it']
  },
  {
    id: 'i-d-rather-not',
    texto: "I'd rather not",
    significado: 'Preferiría que no',
    tipo: 'fórmula',
    funcion: 'avisar o rechazar con tacto',
    registro: 'neutro',
    tema: 'planes y acuerdos',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Firme pero educado para decir que no sin armar pleito.',
      situacion: 'Cuando te invitan a hacer algo incómodo, te piden hablar de un tema personal o te proponen una opción que quieres declinar con claridad.',
      conQuienSi: 'Amigos, colegas, entrevistadores, familia, desconocidos.',
      conQuienNo: 'Cuando rechazas una orden obligatoria de seguridad o trabajo que no es opcional.'
    },
    porQue: 'Es «I would rather not» («preferiría no hacerlo»). Ojo con la negación: el «not» va después de «rather» («I\'d rather not go»), nunca «I wouldn\'t rather go». Sirve tanto solo como seguido de verbo sin «to».',
    contexto: [
      {
        titulo: 'Foto de grupo en redes',
        lineas: [
          { quien: 'A', texto: 'Mind if I tag you in the photo from the party?' },
          { quien: 'B', texto: "[[I'd rather not]], actually—I keep my work contacts on that account." }
        ]
      },
      {
        titulo: 'Viaje de noche',
        lineas: [
          { quien: 'A', texto: 'Should we drive back after midnight to save on a hotel?' },
          { quien: 'B', texto: "[[I'd rather not]] drive three hours that late. Let us leave early tomorrow." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un conocido te pregunta cuánto ganas exactamente en tu nuevo empleo. Declina responder con educación.',
        estructura: "Honestly, I'd rather not + verbo o respuesta corta.",
        modelo: "Honestly, I'd rather not share exact numbers, though I am happy with the offer."
      },
      {
        consigna: 'Te proponen comer mariscos en un puesto callejero cuando hace mucho calor y ya te cayó mal antes. Rechaza con tacto.',
        estructura: "I'd rather not + verbo en forma base + alternativa.",
        modelo: "I'd rather not risk seafood in this heat—let us grab grilled tacos instead."
      }
    ],
    relacionados: ['count-me-in', 'i-hate-to-say-it-but', 'fair-enough']
  }
]);
