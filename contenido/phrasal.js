/*
 * Contenido · Phrasal verbs (actividad "phrasal").
 * Formato campo por campo: ARQUITECTURA.md §5.2 y §5.3.
 * Marca el phrasal verb dentro de los diálogos con [[ ]].
 */
App.contenido('phrasal', [
  {
    id: 'give-up',
    texto: 'give up',
    significado: 'Rendirse / Dejar un hábito',
    particula: 'up',
    verbo: 'give',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Igual de común en plática diaria que en textos de opinión o entrevistas.',
      situacion: 'Cuando dejas de intentar algo difícil o abandonas una costumbre (fumar, el café, un proyecto).',
      conQuienSi: 'Amigos, colegas, maestros o en cualquier conversación cotidiana.',
      conQuienNo: 'En un contrato o comunicado legal donde suene mejor «abandon» o «relinquish».'
    },
    porQue: '«Give» es dar y «up» aquí marca entrega total hacia arriba, como levantar las manos para rendirse o soltar algo por completo. Cuando se usa con un objeto («give up sugar»), literalmente «entregas» ese hábito para dejarlo atrás.',
    contexto: [
      {
        titulo: 'Intentando armar un mueble',
        lineas: [
          { quien: 'A', texto: 'Are you still fighting with that bookshelf?' },
          { quien: 'B', texto: 'I almost [[gave up]], honestly, but then I found the missing screws.' }
        ]
      },
      {
        titulo: 'Cambiando hábitos',
        lineas: [
          { quien: 'A', texto: 'No coffee today?' },
          { quien: 'B', texto: "I'm trying to [[give]] it [[up]] for a month to see if I sleep better." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a un amigo sobre un mal hábito que dejaste o quieres dejar este año.',
        estructura: "I'm trying to / I finally managed to give up + hábito + because + razón.",
        modelo: 'I finally managed to give up checking my phone in bed because it was ruining my sleep.'
      },
      {
        consigna: 'Anima a un compañero que quiere abandonar un ejercicio complicado.',
        estructura: "Don't give up + yet / on + sustantivo + just because + motivo.",
        modelo: "Don't give up on the chemistry problem yet just because the first attempt didn't work."
      }
    ],
    relacionados: ['give-in', 'stick-with']
  },
  {
    id: 'pick-up',
    texto: 'pick up',
    significado: 'Recoger / Pasar por alguien / Aprender sobre la marcha',
    particula: 'up',
    verbo: 'pick',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Indispensable en el habla diaria.',
      situacion: 'Para levantar algo del suelo, pasar a recoger comida o a una persona en coche, o aprender algo sin tomar clases.',
      conQuienSi: 'Familia, amigos, compañeros, en tiendas o por mensaje.',
      conQuienNo: 'En contextos muy formales si hablas de recoger un documento oficial; ahí queda mejor «collect».'
    },
    porQue: '«Pick» es tomar con los dedos y «up» indica elevar del piso o del mostrador. De levantar objetos se extendió a «levantar» pasajeros en el camino y luego a «recoger» palabras o habilidades del ambiente sin esfuerzo formal.',
    contexto: [
      {
        titulo: 'Camino a casa',
        lineas: [
          { quien: 'A', texto: 'Could you [[pick up]] some tortillas on your way back?' },
          { quien: 'B', texto: "Sure, I'll [[pick]] them [[up]] right after work." }
        ]
      },
      {
        titulo: 'Aprendiendo un idioma',
        lineas: [
          { quien: 'A', texto: 'Your Portuguese sounds great. Did you take classes?' },
          { quien: 'B', texto: 'Not really, I just [[picked]] it [[up]] while living in Lisbon.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ofrécete a pasar por un amigo al aeropuerto o a la estación.',
        estructura: 'I can pick you up at + lugar + around + hora.',
        modelo: 'I can pick you up at the bus station around seven so you do not have to take a cab.'
      },
      {
        consigna: 'Menciona algo que aprendiste por tu cuenta viendo videos o practicando.',
        estructura: 'I picked up + habilidad/idioma + by + verbo con -ing.',
        modelo: 'I picked up basic video editing by practicing on weekend projects.'
      }
    ],
    relacionados: ['drop-off', 'clean-up']
  },
  {
    id: 'wake-up',
    texto: 'wake up',
    significado: 'Despertarse',
    particula: 'up',
    verbo: 'wake',
    tipo: 'intransitivo',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. La forma natural en inglés para dejar de dormir.',
      situacion: 'Al hablar de tu rutina de la mañana, de ruidos que te despiertan o en sentido figurado para pedirle a alguien que reaccione.',
      conQuienSi: 'Con cualquier persona en conversación o texto.',
      conQuienNo: 'No lo confundas con «get up»: «wake up» es abrir los ojos; «get up» es salir de la cama.'
    },
    porQue: '«Wake» ya significa despertar, y «up» refuerza el paso de estar dormido (abajo, inactivo) a estar alerta y consciente (arriba, encendido). En inglés la partícula completa la acción de salir del sueño.',
    contexto: [
      {
        titulo: 'Mañana pesada',
        lineas: [
          { quien: 'A', texto: 'You look exhausted.' },
          { quien: 'B', texto: 'I [[woke up]] at five because of a thunderstorm and could not fall back asleep.' }
        ]
      },
      {
        titulo: 'Llegando tarde',
        lineas: [
          { quien: 'A', texto: 'Why did you miss the morning meeting?' },
          { quien: 'B', texto: 'My alarm did not go off, so I [[woke up]] twenty minutes ago.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica a qué hora te despiertas entre semana y qué haces enseguida.',
        estructura: 'I usually wake up at + hora + and then + acción.',
        modelo: 'I usually wake up at six thirty and make coffee before checking my messages.'
      },
      {
        consigna: 'Cuenta una ocasión en la que te despertaste tarde por un descuido.',
        estructura: 'Last week I woke up late because + motivo.',
        modelo: 'Last week I woke up late because my phone battery died overnight.'
      }
    ],
    relacionados: ['sleep-over', 'pass-out']
  },
  {
    id: 'grow-up',
    texto: 'grow up',
    significado: 'Crecer / Madurar',
    particula: 'up',
    verbo: 'grow',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'A2',
    uso: {
      registro: 'Neutro cuando hablas de tu infancia; directo e incluso brusco si le dices «Grow up!» a alguien.',
      situacion: 'Para contar dónde pasaste tu niñez o para pedirle a alguien que deje de portarse de forma infantil.',
      conQuienSi: 'Con cualquiera al hablar de tu infancia; «Grow up!» solo con mucha confianza o en una discusión.',
      conQuienNo: 'Nunca uses el imperativo «Grow up» con un jefe, cliente o maestro: suena ofensivo.'
    },
    porQue: '«Grow» es crecer en tamaño o cantidad, pero la física de hacerse adulto va hacia arriba en estatura y en etapa de vida. Decir solo «I grew in Guadalajara» suena raro porque «grow» sin «up» suele aplicarse a plantas o empresas.',
    contexto: [
      {
        titulo: 'Conociendo a alguien nuevo',
        lineas: [
          { quien: 'A', texto: 'Have you always lived in Monterrey?' },
          { quien: 'B', texto: 'No, I [[grew up]] in Puebla and moved here for college.' }
        ]
      },
      {
        titulo: 'Discusión entre hermanos',
        lineas: [
          { quien: 'A', texto: 'He took my charger again without asking!' },
          { quien: 'B', texto: 'Come on, both of you, [[grow up]] and just buy a spare cable.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Preséntate contando en qué ciudad creciste y qué te gustaba hacer ahí.',
        estructura: 'I grew up in + ciudad/barrio + where I used to + verbo.',
        modelo: 'I grew up in Querétaro, where I used to ride my bike around the park every afternoon.'
      },
      {
        consigna: 'Explica qué querías ser de grande cuando eras niño.',
        estructura: 'When I was growing up, I wanted to + profesión/plan.',
        modelo: 'When I was growing up, I wanted to be a marine biologist.'
      }
    ],
    relacionados: ['settle-down', 'bring-up']
  },
  {
    id: 'set-up',
    texto: 'set up',
    significado: 'Montar / Configurar / Organizar',
    particula: 'up',
    verbo: 'set',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy frecuente en oficina, tecnología, eventos y negocios.',
      situacion: 'Para instalar equipo o software, agendar una junta, o arrancar un negocio o proyecto desde cero.',
      conQuienSi: 'Compañeros de trabajo, clientes, soporte técnico y amigos.',
      conQuienNo: 'Cuidado con «set someone up»: también puede significar tenderle una trampa a alguien o concertarle una cita a ciegas.'
    },
    porQue: '«Set» es colocar en posición y «up» indica dejarlo en pie y listo para funcionar, como levantar una carpa o poner una mesa. Por eso sirve igual para una impresora, una empresa o una reunión en calendario.',
    contexto: [
      {
        titulo: 'Instalando equipo',
        lineas: [
          { quien: 'A', texto: 'Did the new router arrive?' },
          { quien: 'B', texto: 'Yes, I just [[set]] it [[up]] and the signal reaches the patio now.' }
        ]
      },
      {
        titulo: 'Coordinando una llamada',
        lineas: [
          { quien: 'A', texto: 'We still need to talk with the design team.' },
          { quien: 'B', texto: "I'll [[set up]] a quick meeting for Tuesday morning." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Propón a un compañero agendar una videollamada para revisar un proyecto.',
        estructura: 'Let me set up + a call/meeting + for + día/hora + so we can + verbo.',
        modelo: 'Let me set up a short call for tomorrow afternoon so we can review the budget.'
      },
      {
        consigna: 'Explica algo que configuraste recientemente en tu computadora o cuarto.',
        estructura: 'I finally set up + objeto/sistema + and now + resultado.',
        modelo: 'I finally set up a backup drive, and now my laptop syncs every night.'
      }
    ],
    relacionados: ['shut-down', 'carry-out']
  },
  {
    id: 'make-up',
    texto: 'make up',
    significado: 'Inventar (una excusa) / Reconciliarse',
    particula: 'up',
    verbo: 'make',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy común en plática cotidiana.',
      situacion: 'Cuando alguien inventa una historia o pretexto, o cuando dos personas hacen las paces después de pelear (en ese sentido suele ir sin objeto: «make up»).',
      conQuienSi: 'Amigos, familia, compañeros cercanos.',
      conQuienNo: 'En un informe formal si hablas de falsificar datos; ahí usa «fabricate» o «invent».'
    },
    porQue: '«Make» es fabricar y «up» añade el sentido de sacar algo de la nada, armarlo en el aire. Si dices una mentira, la fabricas; si te peleaste con alguien y «make up», vuelves a armar la relación desde cero.',
    contexto: [
      {
        titulo: 'Excusa sospechosa',
        lineas: [
          { quien: 'A', texto: 'He said a stray dog ate his USB drive.' },
          { quien: 'B', texto: 'Oh, come on, he totally [[made]] that [[up]].' }
        ]
      },
      {
        titulo: 'Después de un malentendido',
        lineas: [
          { quien: 'A', texto: 'Are you and Sofía still mad at each other?' },
          { quien: 'B', texto: 'No, we talked it out yesterday and [[made up]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Responde con incredulidad a alguien que te cuenta una historia difícil de creer.',
        estructura: 'Wait, did you make that up, or + pregunta?',
        modelo: 'Wait, did you make that up, or did the bus really break down twice?'
      },
      {
        consigna: 'Describe una situación en la que dos amigos se enojaron pero se contentaron rápido.',
        estructura: 'They argued about + tema, + but they made up + momento.',
        modelo: 'They argued about who forgot to lock the door, but they made up over dinner.'
      }
    ],
    relacionados: ['find-out', 'talk-over']
  },
  {
    id: 'bring-up',
    texto: 'bring up',
    significado: 'Sacar a colación (un tema) / Criar',
    particula: 'up',
    verbo: 'bring',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Sirve tanto en juntas de trabajo como en pláticas personales.',
      situacion: 'Cuando alguien menciona un asunto en medio de una conversación (a veces incómodo), o para hablar de la crianza de hijos.',
      conQuienSi: 'Jefes, colegas, amigos, familia.',
      conQuienNo: 'Evita traducirlo como «traer arriba»; si subes una caja por las escaleras, usa «bring upstairs».'
    },
    porQue: 'Imagina una conversación como la superficie del agua: un tema está guardado abajo y al mencionarlo lo «traes hacia arriba» para que todos lo vean. Con niños, «bring up» es llevarlos hacia arriba hasta la edad adulta.',
    contexto: [
      {
        titulo: 'Antes de una reunión',
        lineas: [
          { quien: 'A', texto: 'Should I ask about the overtime pay today?' },
          { quien: 'B', texto: 'Good idea, please [[bring]] it [[up]] before the manager leaves.' }
        ]
      },
      {
        titulo: 'Cena familiar',
        lineas: [
          { quien: 'A', texto: 'Why did Uncle Luis look annoyed?' },
          { quien: 'B', texto: 'Someone [[brought up]] politics right before dessert.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Aconséjale a un compañero que no saque cierto tema delicado en la junta.',
        estructura: 'I would not bring up + tema + during + evento.',
        modelo: 'I would not bring up the budget cuts during the welcome lunch.'
      },
      {
        consigna: 'Recuerda un punto importante que alguien mencionó en clase o en una charla.',
        estructura: 'Earlier you brought up + punto, + and I think + opinión.',
        modelo: 'Earlier you brought up the deadline issue, and I think we need an extra week.'
      }
    ],
    relacionados: ['point-out', 'leave-out']
  },
  {
    id: 'show-up',
    texto: 'show up',
    significado: 'Aparecer / Llegar (a un lugar)',
    particula: 'up',
    verbo: 'show',
    tipo: 'intransitivo',
    tema: 'planes y tiempo',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy natural para hablar de asistencia y puntualidad.',
      situacion: 'Cuando alguien llega (sobre todo tarde, sin avisar, o cuando no sabías si vendría) o cuando alguien NO aparece.',
      conQuienSi: 'Amigos, compañeros de clase o trabajo.',
      conQuienNo: 'En un acta formal de asistencia; ahí es mejor usar «attend» o «be present».'
    },
    porQue: '«Show» es mostrar y «up» es salir a la vista. Al llegar a un lugar pasas de estar ausente a hacerte visible ante los demás. Por eso lleva un matiz de sorpresa o expectativa («no se apareció nadie»).',
    contexto: [
      {
        titulo: 'Esperando en el café',
        lineas: [
          { quien: 'A', texto: 'Did Marco ever [[show up]]?' },
          { quien: 'B', texto: 'Yeah, he finally got here forty minutes late.' }
        ]
      },
      {
        titulo: 'Fiesta sorpresa',
        lineas: [
          { quien: 'A', texto: 'How many people came?' },
          { quien: 'B', texto: 'Almost thirty people [[showed up]], even though it was raining.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a un amigo que alguien llegó sin avisar o muy tarde a un plan.',
        estructura: 'Persona + showed up + tiempo/situación + without + detalle.',
        modelo: 'My cousin showed up at my apartment at midnight without calling first.'
      },
      {
        consigna: 'Menciona una clase o evento al que casi nadie asistió.',
        estructura: 'Hardly anyone showed up for + evento + because + razón.',
        modelo: 'Hardly anyone showed up for the seven a.m. lab because the subway was closed.'
      }
    ],
    relacionados: ['drop-in', 'stand-out']
  },
  {
    id: 'end-up',
    texto: 'end up',
    significado: 'Terminar / Acabar (en una situación no planeada)',
    particula: 'up',
    verbo: 'end',
    tipo: 'intransitivo',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Sirve en casi cualquier conversación o narración.',
      situacion: 'Para contar el desenlace inesperado de un plan, un viaje o una decisión, casi siempre seguido de lugar o verbo con «-ing».',
      conQuienSi: 'Con todo mundo: amigos, colegas, maestros.',
      conQuienNo: 'No lo uses para «terminar» una tarea voluntaria; ahí es «finish». «End up» implica que las circunstancias te llevaron ahí.'
    },
    porQue: '«End» es el final del camino y «up» remata el cierre total de la historia. No es «llegué ahí porque quise», sino «a fin de cuentas fui a parar ahí».',
    contexto: [
      {
        titulo: 'Cambio de planes',
        lineas: [
          { quien: 'A', texto: 'I thought you were staying home to study.' },
          { quien: 'B', texto: 'I was, but my friends called and we [[ended up]] eating tacos at midnight.' }
        ]
      },
      {
        titulo: 'Buscando trabajo',
        lineas: [
          { quien: 'A', texto: 'How did you get into logistics?' },
          { quien: 'B', texto: 'I studied economics, yet I [[ended up]] managing a warehouse.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una salida en la que pensabas hacer una cosa y acabaste haciendo otra.',
        estructura: 'We planned to + plan, + but we ended up + verbo con -ing.',
        modelo: 'We planned to watch one episode, but we ended up finishing the whole season.'
      },
      {
        consigna: 'Explica qué pasa si dejas una tarea hasta el último momento.',
        estructura: 'If you wait until the last minute, you end up + verbo con -ing.',
        modelo: 'If you wait until the last minute, you end up making careless mistakes.'
      }
    ],
    relacionados: ['work-out', 'turn-into']
  },
  {
    id: 'catch-up',
    texto: 'catch up',
    significado: 'Ponerse al día / Alcanzar',
    particula: 'up',
    verbo: 'catch',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy usado tanto para chismear con amigos como para trabajo atrasado.',
      situacion: 'Cuando hace mucho que no ves a alguien y quieres saber qué ha pasado, o cuando tienes pendientes acumulados.',
      conQuienSi: 'Amigos, conocidos de antes, compañeros de escuela o trabajo.',
      conQuienNo: 'Si vas a mencionar a la persona o el tema, recuerda añadir «with» o «on» («catch up with you», «catch up on sleep»).'
    },
    porQue: '«Catch» es atrapar y «up» marca alcanzar la altura o el ritmo del presente. Si alguien va adelante caminando o la semana avanzó sin ti, corres para ponerte a su nivel y no quedarte atrás.',
    contexto: [
      {
        titulo: 'Reencuentro por mensaje',
        lineas: [
          { quien: 'A', texto: 'Long time no see! Are you free for coffee this week?' },
          { quien: 'B', texto: 'Yes! We really need to [[catch up]].' }
        ]
      },
      {
        titulo: 'Fin de semana tranquilo',
        lineas: [
          { quien: 'A', texto: 'Any big plans for Saturday?' },
          { quien: 'B', texto: 'Nothing crazy, I just want to [[catch up]] on sleep.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Invita a un amigo que no ves hace meses a tomar algo para ponerse al corriente.',
        estructura: "Let's grab + bebida/comida + soon so we can catch up.",
        modelo: "Let's grab coffee this Friday so we can catch up on everything."
      },
      {
        consigna: 'Di qué pendientes atrasados vas a sacar adelante este fin de semana.',
        estructura: 'This weekend I need to catch up on + sustantivo.',
        modelo: 'This weekend I need to catch up on my reading before the midterm.'
      }
    ],
    relacionados: ['keep-up-with', 'fall-through']
  },
  {
    id: 'clean-up',
    texto: 'clean up',
    significado: 'Limpiar a fondo / Recoger el desorden',
    particula: 'up',
    verbo: 'clean',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Más específico y completo que solo «clean».',
      situacion: 'Después de cocinar, de una fiesta o cuando un cuarto está hecho un desastre y hay que dejarlo impecable.',
      conQuienSi: 'Familia, roomies, amigos, compañeros de trabajo.',
      conQuienNo: 'Si solo limpias una mancha puntual en la mesa, basta con «wipe» o «clean».'
    },
    porQue: 'Aquí «up» funciona como señal de totalidad: no es pasar un trapo por encima, sino limpiar hasta dejar todo recogido y terminado de principio a fin.',
    contexto: [
      {
        titulo: 'Después de la cena',
        lineas: [
          { quien: 'A', texto: 'Thanks for cooking, the pasta was amazing.' },
          { quien: 'B', texto: 'Glad you liked it! Now help me [[clean up]] the kitchen.' }
        ]
      },
      {
        titulo: 'Derrame en la mesa',
        lineas: [
          { quien: 'A', texto: 'Oops, I knocked over my water bottle.' },
          { quien: 'B', texto: "Here are some paper towels to [[clean]] it [[up]] before it reaches the laptop." }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a tu roomie o hermano que te ayude a recoger la sala antes de que lleguen visitas.',
        estructura: 'Could you help me clean up + lugar + before + evento?',
        modelo: 'Could you help me clean up the living room before everyone gets here at eight?'
      },
      {
        consigna: 'Cuenta qué parte de tu casa o escritorio tuviste que ordenar hoy.',
        estructura: 'I spent an hour cleaning up + lugar/objeto + because + motivo.',
        modelo: 'I spent an hour cleaning up my desk because I could not even find my notebook.'
      }
    ],
    relacionados: ['put-away', 'pick-up']
  },
  {
    id: 'follow-up',
    texto: 'follow up',
    significado: 'Dar seguimiento',
    particula: 'up',
    verbo: 'follow',
    tipo: 'intransitivo',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a profesional. Muy común en correos laborales y escolares.',
      situacion: 'Cuando vuelves a contactar a alguien después de una entrevista, un correo sin respuesta o una junta para confirmar avances.',
      conQuienSi: 'Jefes, clientes, profesores, reclutadores, compañeros de proyecto.',
      conQuienNo: 'No se usa como sustantivo sin guion; como sustantivo lleva guion («a follow-up email»). Como verbo va separado.'
    },
    porQue: '«Follow» es seguir detrás y «up» es no soltar el hilo hasta cerrar el asunto. En vez de mandar un mensaje y olvidarte, vas detrás de ese primer contacto para concretar el resultado.',
    contexto: [
      {
        titulo: 'Correo sin respuesta',
        lineas: [
          { quien: 'A', texto: 'Did the supplier reply to your quote request?' },
          { quien: 'B', texto: "Not yet. I'll [[follow up]] with them tomorrow morning." }
        ]
      },
      {
        titulo: 'Después de la entrevista',
        lineas: [
          { quien: 'A', texto: 'Should I send an email after the interview?' },
          { quien: 'B', texto: 'Definitely. It always looks good to [[follow up]] within a day or two.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Redacta una línea de correo para darle seguimiento a una solicitud que enviaste la semana pasada.',
        estructura: "I'm writing to follow up on + asunto + I sent + fecha.",
        modelo: "I'm writing to follow up on the internship application I sent last Monday."
      },
      {
        consigna: 'Dile a un colega que tú te encargas de confirmar con el cliente mañana.',
        estructura: 'I will follow up with + persona + tomorrow to + objetivo.',
        modelo: 'I will follow up with the printing shop tomorrow to confirm the delivery time.'
      }
    ],
    relacionados: ['check-out', 'look-into']
  },
  {
    id: 'back-up',
    texto: 'back up',
    significado: 'Respaldar (datos o a una persona) / Echarse de reversa',
    particula: 'up',
    verbo: 'back',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Indispensable en tecnología, oficina y conversación.',
      situacion: 'Para guardar una copia de seguridad de tus archivos, apoyar el argumento de alguien o dar marcha atrás con un coche.',
      conQuienSi: 'Colegas, soporte técnico, amigos, profesores.',
      conQuienNo: 'No lo confundas con el sustantivo «a backup» (una copia de respaldo), que va junto.'
    },
    porQue: '«Back» es la espalda y «up» refuerza el sostén. Respaldar a alguien es ponerte detrás de su espalda para sostenerlo firme; respaldar un archivo es crear un soporte detrás del original por si falla.',
    contexto: [
      {
        titulo: 'Antes de actualizar la laptop',
        lineas: [
          { quien: 'A', texto: 'Are you sure you want to install the update right now?' },
          { quien: 'B', texto: "It's fine, I [[backed]] everything [[up]] on an external drive." }
        ]
      },
      {
        titulo: 'En una junta',
        lineas: [
          { quien: 'A', texto: 'Thanks for supporting my proposal in there.' },
          { quien: 'B', texto: 'Of course, I knew you were right so I had to [[back]] you [[up]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Recuérdale a un compañero que haga copia de seguridad de su tesis o proyecto.',
        estructura: 'Make sure you back up + archivos + before + acción.',
        modelo: 'Make sure you back up your presentation slides on the cloud before the event.'
      },
      {
        consigna: 'Agradece a un colega por haberte apoyado frente al equipo.',
        estructura: 'Thanks for backing me up when + situación.',
        modelo: 'Thanks for backing me up when the client questioned our timeline.'
      }
    ],
    relacionados: ['set-up', 'stand-up-for']
  },
  {
    id: 'speed-up',
    texto: 'speed up',
    significado: 'Acelerar / Apurar el paso',
    particula: 'up',
    verbo: 'speed',
    tipo: 'separable',
    tema: 'planes y tiempo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Útil tanto en tráfico como en procesos de trabajo.',
      situacion: 'Cuando un trámite, una descarga o un coche va demasiado lento y necesita ir más rápido.',
      conQuienSi: 'Compañeros de equipo, amigos, familia.',
      conQuienNo: 'Evita decirle «Speed up!» de golpe a un desconocido o a un cliente; suena impaciente.'
    },
    porQue: '«Speed» es velocidad y «up» indica subida en la escala: subir la velocidad hacia arriba, igual que «turn up» sube el volumen y «slow down» baja el ritmo.',
    contexto: [
      {
        titulo: 'Entrega apretada',
        lineas: [
          { quien: 'A', texto: 'At this pace, we will not finish the inventory today.' },
          { quien: 'B', texto: 'True, let us split the list to [[speed]] things [[up]].' }
        ]
      },
      {
        titulo: 'En carretera',
        lineas: [
          { quien: 'A', texto: 'Why are we barely moving?' },
          { quien: 'B', texto: 'The truck in front finally moved over, so we can [[speed up]] now.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Propón una idea para agilizar un proceso lento en tu escuela o trabajo.',
        estructura: 'We could speed up + proceso + by + verbo con -ing.',
        modelo: 'We could speed up the check-in process by sending the QR code in advance.'
      },
      {
        consigna: 'Dile a un amigo que apuren el paso porque van tarde al cine.',
        estructura: 'We need to speed up if we want to + meta.',
        modelo: "We need to speed up if we want to catch the six o'clock movie."
      }
    ],
    relacionados: ['slow-down', 'put-off']
  },
  {
    id: 'break-down',
    texto: 'break down',
    significado: 'Descomponerse / Venirse abajo / Desglosar',
    particula: 'down',
    verbo: 'break',
    tipo: 'intransitivo',
    tema: 'problemas y soluciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy versátil para máquinas, emociones y explicaciones.',
      situacion: 'Cuando el coche o una máquina deja de funcionar, cuando alguien rompe en llanto por estrés, o cuando divides un problema grande en partes.',
      conQuienSi: 'Con cualquier persona; para máquinas y emociones es la opción natural.',
      conQuienNo: 'Para personas que se enferman no se usa; para alguien que llora por presión, sí.'
    },
    porQue: '«Break» es romperse y «down» indica colapso hacia el suelo: una máquina que se rompe y se queda tirada en la carretera, una persona que se derrumba emocionalmente, o un tema grande que partes en pedacitos manejables.',
    contexto: [
      {
        titulo: 'Camino al trabajo',
        lineas: [
          { quien: 'A', texto: 'Where are you? The client is waiting.' },
          { quien: 'B', texto: 'My car [[broke down]] on the highway, I am waiting for the tow truck.' }
        ]
      },
      {
        titulo: 'Semana pesada',
        lineas: [
          { quien: 'A', texto: 'Is Dani okay? She looked really stressed.' },
          { quien: 'B', texto: 'She almost [[broke down]] after the third exam, so we took her out for ice cream.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Avisa a tu equipo que llegarás tarde porque falló el transporte o tu vehículo.',
        estructura: 'I am running late because + vehículo + broke down near + lugar.',
        modelo: 'I am running late because the bus broke down near the central station.'
      },
      {
        consigna: 'Cuenta cómo una máquina o electrodoméstico te dejó tirado en mal momento.',
        estructura: 'My + aparato + broke down right when + situación.',
        modelo: 'My washing machine broke down right when I had a mountain of dirty clothes.'
      }
    ],
    relacionados: ['sort-out', 'burn-out']
  },
  {
    id: 'turn-down',
    texto: 'turn down',
    significado: 'Rechazar (una oferta) / Bajar el volumen',
    particula: 'down',
    verbo: 'turn',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Suena más natural y menos duro que «reject» al hablar de ofertas o invitaciones.',
      situacion: 'Cuando dices que no a un trabajo, beca o propuesta, o cuando bajas la música o la calefacción.',
      conQuienSi: 'Amigos, colegas, familiares, en entrevistas.',
      conQuienNo: 'En un rechazo oficial por escrito de un banco o universidad suele usarse «decline».'
    },
    porQue: 'Girar una perilla hacia abajo baja el volumen o la flama. De bajar algo físico pasó a «bajar el pulgar» o echar abajo una propuesta con cortesía.',
    contexto: [
      {
        titulo: 'Decisión laboral',
        lineas: [
          { quien: 'A', texto: 'Did you take the sales job?' },
          { quien: 'B', texto: 'No, I [[turned]] it [[down]] because the commute was two hours each way.' }
        ]
      },
      {
        titulo: 'Ruido en la sala',
        lineas: [
          { quien: 'A', texto: 'Could you [[turn down]] the TV? I am on a call.' },
          { quien: 'B', texto: 'Sorry, I will [[turn]] it [[down]] right now.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica por qué rechazaste una oferta, invitación o plan.',
        estructura: 'I had to turn down + oferta/invitación + because + razón.',
        modelo: 'I had to turn down the weekend trip because my finals start on Monday.'
      },
      {
        consigna: 'Pídele amablemente a alguien que le baje a la música porque estás estudiando.',
        estructura: 'Would you mind turning down + ruido + a bit? I need to + razón.',
        modelo: 'Would you mind turning down the music a bit? I need to finish this report.'
      }
    ],
    relacionados: ['turn-off', 'think-over']
  },
  {
    id: 'write-down',
    texto: 'write down',
    significado: 'Anotar / Apuntar',
    particula: 'down',
    verbo: 'write',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Más concreto y hablado que «note».',
      situacion: 'Cuando pones un teléfono, una dirección o una idea en papel o en el celular para que no se te olvide.',
      conQuienSi: 'Cualquiera: en clase, en una llamada, con amigos.',
      conQuienNo: 'Si estás redactando un ensayo o un libro completo, usa simplemente «write».'
    },
    porQue: '«Write» es escribir y «down» representa bajar las palabras de tu cabeza al papel que está sobre la mesa. Fijar algo «abajo» en papel evita que se pierda en el aire.',
    contexto: [
      {
        titulo: 'Dando una dirección',
        lineas: [
          { quien: 'A', texto: 'Wait, let me grab a pen so I can [[write down]] the address.' },
          { quien: 'B', texto: 'No rush, tell me when you are ready.' }
        ]
      },
      {
        titulo: 'Lluvia de ideas',
        lineas: [
          { quien: 'A', texto: 'That is a great slogan. Did anyone save it?' },
          { quien: 'B', texto: 'Yes, I [[wrote]] it [[down]] in our shared doc.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a un compañero que hable más despacio para alcanzar a apuntar un dato.',
        estructura: 'Hold on, let me write down + dato + before I forget.',
        modelo: 'Hold on, let me write down the wifi password before I forget it.'
      },
      {
        consigna: 'Explica qué acostumbras anotar para no olvidar tus pendientes.',
        estructura: 'I always write down + cosa + in + dónde.',
        modelo: 'I always write down my daily tasks in a small pocket notebook.'
      }
    ],
    relacionados: ['fill-out', 'look-over']
  },
  {
    id: 'calm-down',
    texto: 'calm down',
    significado: 'Calmarse / Tranquilizarse',
    particula: 'down',
    verbo: 'calm',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Ojo: decirle «Calm down!» a alguien muy enojado suele empeorarlo.',
      situacion: 'Para hablar de bajar la ansiedad o el enojo después de un susto o discusión.',
      conQuienSi: 'Para hablar de ti mismo o de una situación que ya pasó («things calmed down»).',
      conQuienNo: 'En medio de una pelea con un jefe o cliente: decir «Calm down» suena condescendiente.'
    },
    porQue: 'El nerviosismo y el enojo hacen que la energía y la voz «suban» (como agua hirviendo). «Down» devuelve esa agitación al nivel normal, quieto y abajo.',
    contexto: [
      {
        titulo: 'Después de un susto',
        lineas: [
          { quien: 'A', texto: 'You look pale. What happened?' },
          { quien: 'B', texto: 'A bike almost hit me at the corner. Give me a second to [[calm down]].' }
        ]
      },
      {
        titulo: 'Semana en la oficina',
        lineas: [
          { quien: 'A', texto: 'Still swamped with orders?' },
          { quien: 'B', texto: 'Finally things [[calmed down]] a little this afternoon.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta qué haces para tranquilizarte antes de un examen o presentación.',
        estructura: 'Before + evento, + I usually + acción + to calm down.',
        modelo: 'Before an oral exam, I usually take a five-minute walk outside to calm down.'
      },
      {
        consigna: 'Di que una situación intensa en tu casa o trabajo por fin se tranquilizó.',
        estructura: 'After + momento caótico, + things finally calmed down.',
        modelo: 'After the launch week, things at the office finally calmed down.'
      }
    ],
    relacionados: ['break-down', 'hold-back']
  },
  {
    id: 'slow-down',
    texto: 'slow down',
    significado: 'Bajar el ritmo / Frenar',
    particula: 'down',
    verbo: 'slow',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Se usa tanto al manejar como para hablar del ritmo de vida o trabajo.',
      situacion: 'Cuando vas demasiado rápido en coche, bicicleta o hablando, o cuando alguien trabaja sin parar.',
      conQuienSi: 'Familiares, amigos, conductores, compañeros.',
      conQuienNo: 'En instrucciones técnicas de física se prefiere «decelerate».'
    },
    porQue: 'Lo opuesto exacto de «speed up»: bajar la velocidad en la escala hacia abajo. Sirve igual para pisar el freno que para pedirle a alguien que hable más despacio o viva sin tanta prisa.',
    contexto: [
      {
        titulo: 'Manejando bajo la lluvia',
        lineas: [
          { quien: 'A', texto: 'Careful, there is a big puddle ahead.' },
          { quien: 'B', texto: 'Good catch, let me [[slow down]] before the curve.' }
        ]
      },
      {
        titulo: 'Practicando inglés',
        lineas: [
          { quien: 'A', texto: 'Sorry, did you catch that?' },
          { quien: 'B', texto: 'Not all of it. Could you [[slow down]] a tiny bit?' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a alguien que hable un poco más despacio para entenderle mejor.',
        estructura: 'Sorry, could you slow down a little? I want to + motivo.',
        modelo: 'Sorry, could you slow down a little? I want to make sure I get the instructions right.'
      },
      {
        consigna: 'Aconséjale a un amigo que baje el ritmo porque lleva semanas sin descansar.',
        estructura: 'You have been + actividad + nonstop; you really need to slow down.',
        modelo: 'You have been working twelve-hour days nonstop; you really need to slow down.'
      }
    ],
    relacionados: ['speed-up', 'burn-out']
  },
  {
    id: 'let-down',
    texto: 'let down',
    significado: 'Decepcionar / Fallarle a alguien',
    particula: 'down',
    verbo: 'let',
    tipo: 'separable',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a emocional. Más cercano y personal que «disappoint».',
      situacion: 'Cuando alguien prometió estar ahí o cumplir con algo y te falla en el momento clave.',
      conQuienSi: 'Amigos, pareja, familia, compañeros cercanos.',
      conQuienNo: 'En una queja formal a una empresa; ahí suena más profesional «disappointed with the service».'
    },
    porQue: '«Let» es dejar y «down» es caer abajo. Si alguien cuenta contigo y tú lo sueltas para que caiga al piso, lo dejas caer: le fallaste justo cuando esperaba apoyo.',
    contexto: [
      {
        titulo: 'Proyecto en equipo',
        lineas: [
          { quien: 'A', texto: 'Why are you working so late?' },
          { quien: 'B', texto: 'Leo forgot to send his part, and I do not want to [[let]] the team [[down]].' }
        ]
      },
      {
        titulo: 'Promesa rota',
        lineas: [
          { quien: 'A', texto: 'Are you still mad at him?' },
          { quien: 'B', texto: 'A bit. He promised to help me move and really [[let]] me [[down]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Asegúrale a un compañero o amigo que no le vas a fallar con un compromiso.',
        estructura: 'Count on me, I will not let you down + detalle.',
        modelo: 'Count on me, I will not let you down with the slides for Friday.'
      },
      {
        consigna: 'Describe una vez en que una película, evento o persona te decepcionó.',
        estructura: 'Expectativa + really let me down because + razón.',
        modelo: 'The sequel really let me down because the ending felt rushed.'
      }
    ],
    relacionados: ['count-on', 'rely-on']
  },
  {
    id: 'shut-down',
    texto: 'shut down',
    significado: 'Cerrar definitivamente / Apagar un sistema',
    particula: 'down',
    verbo: 'shut',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Común en tecnología, negocios y noticias.',
      situacion: 'Para apagar por completo una computadora o servidor, o cuando cierra una tienda, fábrica o cuenta.',
      conQuienSi: 'Colegas, soporte técnico, amigos, profesores.',
      conQuienNo: 'Para una tienda que cierra solo por la noche se dice «close»; «shut down» suena a cierre total o indefinido.'
    },
    porQue: '«Shut» es cerrar y «down» marca el paro completo de actividad, como bajar la cortina metálica de un local o bajar el interruptor principal hasta cero.',
    contexto: [
      {
        titulo: 'Fin de la jornada',
        lineas: [
          { quien: 'A', texto: 'Did you leave the lab computer running?' },
          { quien: 'B', texto: 'No, I [[shut]] it [[down]] before locking the door.' }
        ]
      },
      {
        titulo: 'Negocio del barrio',
        lineas: [
          { quien: 'A', texto: 'Whatever happened to the corner bakery?' },
          { quien: 'B', texto: 'They [[shut down]] last month after the rent doubled.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Recuérdale a alguien apagar por completo su equipo antes de guardarlo en la mochila.',
        estructura: 'Remember to shut down + dispositivo + before + acción.',
        modelo: 'Remember to shut down your laptop before putting it in the backpack so it does not overheat.'
      },
      {
        consigna: 'Comenta sobre un servicio, aplicación o local que cerró hace poco.',
        estructura: 'Nombre + shut down + cuándo + because + motivo.',
        modelo: 'That streaming app shut down last year because it could not compete.'
      }
    ],
    relacionados: ['set-up', 'turn-off']
  },
  {
    id: 'narrow-down',
    texto: 'narrow down',
    significado: 'Acotar / Reducir las opciones',
    particula: 'down',
    verbo: 'narrow',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a profesional. Muy útil en búsquedas, compras y proyectos.',
      situacion: 'Cuando tienes veinte alternativas (casas, temas de tesis, candidatos) y vas eliminando hasta quedarte con dos o tres.',
      conQuienSi: 'Compañeros de proyecto, asesores, amigos eligiendo dónde viajar.',
      conQuienNo: 'No lo uses para bajar precios; ahí es «bring down» o «cut down».'
    },
    porQue: '«Narrow» es estrecho y «down» reduce hacia un punto más chico. Imagina un embudo ancho arriba que se va estrechando hacia abajo hasta dejar pasar solo las mejores opciones.',
    contexto: [
      {
        titulo: 'Eligiendo tema de tesis',
        lineas: [
          { quien: 'A', texto: 'Your topic still sounds huge.' },
          { quien: 'B', texto: 'Yeah, my advisor told me to [[narrow]] it [[down]] to one city.' }
        ]
      },
      {
        titulo: 'Buscando departamento',
        lineas: [
          { quien: 'A', texto: 'Have you picked a place yet?' },
          { quien: 'B', texto: 'Almost. We [[narrowed]] the list [[down]] to two apartments near the metro.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cómo fuiste descartando opciones hasta quedarte con pocas alternativas.',
        estructura: 'We started with + cantidad, + but we narrowed it down to + final.',
        modelo: 'We started with ten destinations, but we narrowed it down to Oaxaca and Mérida.'
      },
      {
        consigna: 'Sugiere acotar una lista de tareas o ideas antes de empezar.',
        estructura: 'Let us narrow down + lista + by + criterio.',
        modelo: 'Let us narrow down the restaurant options by price and distance.'
      }
    ],
    relacionados: ['rule-out', 'figure-out']
  },
  {
    id: 'settle-down',
    texto: 'settle down',
    significado: 'Establecerse / Sentar cabeza / Tranquilizarse',
    particula: 'down',
    verbo: 'settle',
    tipo: 'intransitivo',
    tema: 'vida diaria',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado al hablar de planes de vida o de niños inquietos.',
      situacion: 'Cuando alguien deja de mudarse o viajar sin rumbo y arma una vida estable en un lugar, o cuando un grupo ruidoso guarda silencio.',
      conQuienSi: 'Amigos, familia, conversaciones sobre el futuro.',
      conQuienNo: 'Cuidado al preguntar a alguien cuándo va a «settle down» si no hay confianza: puede sonar entrometido.'
    },
    porQue: '«Settle» es asentarse, como el polvo o la arena en el fondo de un vaso de agua. Ir hacia «down» es dejar de dar vueltas en el aire y quedarse quieto en un sitio firme.',
    contexto: [
      {
        titulo: 'Planes después de graduarse',
        lineas: [
          { quien: 'A', texto: 'Are you planning to move abroad again?' },
          { quien: 'B', texto: 'Maybe for a year, then I want to [[settle down]] somewhere quiet.' }
        ]
      },
      {
        titulo: 'En el salón',
        lineas: [
          { quien: 'A', texto: 'Okay everyone, [[settle down]], we are starting the quiz.' },
          { quien: 'B', texto: 'Shh, put your phones away.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di en qué tipo de lugar te gustaría establecerte a largo plazo y por qué.',
        estructura: 'Eventually, I would like to settle down in + lugar + because + razón.',
        modelo: 'Eventually, I would like to settle down in a mid-sized city with good public transit.'
      },
      {
        consigna: 'Describe cuánto tardó en calmarse el ambiente después de una mudanza o cambio.',
        estructura: 'It took + tiempo + to settle down after + evento.',
        modelo: 'It took us a couple of months to settle down after moving to the new apartment.'
      }
    ],
    relacionados: ['grow-up', 'calm-down']
  },
  {
    id: 'track-down',
    texto: 'track down',
    significado: 'Rastrear / Localizar tras buscar mucho',
    particula: 'down',
    verbo: 'track',
    tipo: 'separable',
    tema: 'problemas y soluciones',
    nivel: 'C1',
    uso: {
      registro: 'Neutro. Más expresivo que «find» porque implica esfuerzo y búsqueda.',
      situacion: 'Cuando por fin encuentras un libro agotado, a un contacto perdido o el origen de un fallo difícil.',
      conQuienSi: 'Colegas, amigos, bibliotecarios, soporte técnico.',
      conQuienNo: 'Si encontraste tus llaves en tu bolsillo en dos segundos, no digas «track down»; usa «find».'
    },
    porQue: '«Track» es seguir huellas o pistas y «down» remata la captura al final de la persecución. Implica seguir rastro tras rastro hasta dar con la persona o el objeto.',
    contexto: [
      {
        titulo: 'Buscando un dato antiguo',
        lineas: [
          { quien: 'A', texto: 'Did you get the invoice from 2022?' },
          { quien: 'B', texto: 'Yeah, I finally [[tracked]] it [[down]] in the archive folder.' }
        ]
      },
      {
        titulo: 'Objeto difícil de conseguir',
        lineas: [
          { quien: 'A', texto: 'Where did you get that edition of the book?' },
          { quien: 'B', texto: 'I had to [[track]] it [[down]] in three different used bookstores.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta algo difícil de conseguir que lograste localizar después de buscar bastante.',
        estructura: 'It took me + tiempo + to track down + objeto/persona.',
        modelo: 'It took me two weeks to track down the original replacement part for my bike.'
      },
      {
        consigna: 'Dile a un colega que estás intentando localizar al responsable de un trámite.',
        estructura: 'I am trying to track down + persona + to + objetivo.',
        modelo: 'I am trying to track down the coordinator to get the signature we need.'
      }
    ],
    relacionados: ['find-out', 'look-into']
  },
  {
    id: 'find-out',
    texto: 'find out',
    significado: 'Enterarse / Averiguar',
    particula: 'out',
    verbo: 'find',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. El verbo estándar en inglés para descubrir información o un hecho.',
      situacion: 'Cuando descubres un dato que no sabías, ya sea por accidente o preguntando.',
      conQuienSi: 'Con cualquier persona y en cualquier registro.',
      conQuienNo: 'No lo uses para encontrar objetos físicos (para tus lentes es «find», no «find out»).'
    },
    porQue: '«Find» es hallar y «out» es sacar a la luz lo que estaba oculto o cerrado. No encuentras una cosa física, sino que sacas afuera una verdad o un dato que estaba escondido.',
    contexto: [
      {
        titulo: 'Noticia inesperada',
        lineas: [
          { quien: 'A', texto: 'Wait, the exam was moved to Friday?' },
          { quien: 'B', texto: 'Yeah, I just [[found out]] ten minutes ago.' }
        ]
      },
      {
        titulo: 'Investigando un requisito',
        lineas: [
          { quien: 'A', texto: 'Do we need a visa for that layover?' },
          { quien: 'B', texto: 'Let me call the airline and [[find]] it [[out]] today.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cómo te enteraste de un cambio de planes o noticia reciente.',
        estructura: 'I only found out about + noticia + when + momento.',
        modelo: 'I only found out about the schedule change when I arrived at the classroom.'
      },
      {
        consigna: 'Ofrécete a averiguar un dato práctico para un viaje o evento.',
        estructura: 'I will find out + pregunta indirecta + and let you know.',
        modelo: 'I will find out what time the museum closes and let you know.'
      }
    ],
    relacionados: ['figure-out', 'point-out']
  },
  {
    id: 'figure-out',
    texto: 'figure out',
    significado: 'Descifrar / Resolver / Entender cómo',
    particula: 'out',
    verbo: 'figure',
    tipo: 'separable',
    tema: 'problemas y soluciones',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Súper común en el inglés cotidiano y laboral.',
      situacion: 'Cuando analizas un problema, un error de código, un mapa o a una persona hasta que por fin le encuentras sentido.',
      conQuienSi: 'Amigos, colegas, profesores, soporte técnico.',
      conQuienNo: 'En un artículo académico muy formal se prefiere «determine» o «deduce».'
    },
    porQue: '«Figure» viene de calcular con cifras o trazar una forma, y «out» es sacar la solución limpia hacia afuera. A diferencia de «find out» (enterarse de un dato), «figure out» requiere pensar y armar el rompecabezas.',
    contexto: [
      {
        titulo: 'Falla en la hoja de cálculo',
        lineas: [
          { quien: 'A', texto: 'Why is the total off by three hundred pesos?' },
          { quien: 'B', texto: 'Give me five minutes, I will [[figure]] it [[out]].' }
        ]
      },
      {
        titulo: 'Usando una app nueva',
        lineas: [
          { quien: 'A', texto: 'Did you manage to export the audio?' },
          { quien: 'B', texto: 'Yeah, it took a few tries, but I [[figured out]] how the menu works.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica un problema técnico o práctico que lograste resolver por tu cuenta.',
        estructura: 'At first I was stuck, but I finally figured out + how to / why + detalle.',
        modelo: 'At first I was stuck, but I finally figured out why the printer kept jamming.'
      },
      {
        consigna: 'Dile a un amigo que todavía estás viendo cómo resolver un detalle de un viaje.',
        estructura: 'I am still trying to figure out + detalle + before + fecha.',
        modelo: 'I am still trying to figure out how to get from the airport to the hotel.'
      }
    ],
    relacionados: ['sort-out', 'find-out']
  },
  {
    id: 'work-out',
    texto: 'work out',
    significado: 'Hacer ejercicio / Salir bien (un plan)',
    particula: 'out',
    verbo: 'work',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Dos sentidos igual de frecuentes en la vida diaria.',
      situacion: 'Para hablar de entrenar en el gimnasio o en casa, o para decir que un plan complicado al final funcionó bien.',
      conQuienSi: 'Con cualquier persona en plática o mensajes.',
      conQuienNo: 'Si hablas de trabajar en tu empleo normal, es «work»; «work out» es entrenar el cuerpo o resolver/funcionar.'
    },
    porQue: '«Work» es trabajar o esforzarse y «out» lleva ese esfuerzo hacia afuera hasta completarlo: sacas la energía entrenando el cuerpo, o un plan se va ajustando hasta salir bien.',
    contexto: [
      {
        titulo: 'Rutina diaria',
        lineas: [
          { quien: 'A', texto: 'Do you usually [[work out]] before or after class?' },
          { quien: 'B', texto: 'In the morning, otherwise I am too tired by evening.' }
        ]
      },
      {
        titulo: 'Acomodo de horarios',
        lineas: [
          { quien: 'A', texto: 'Were you able to switch shifts with Ana?' },
          { quien: 'B', texto: 'Yes, everything [[worked out]] great in the end.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cuántos días a la semana haces ejercicio o qué rutina prefieres.',
        estructura: 'I try to work out + frecuencia + by + actividad.',
        modelo: 'I try to work out three times a week at the neighborhood park.'
      },
      {
        consigna: 'Tranquiliza a alguien diciéndole que un problema de logística se va a acomodar bien.',
        estructura: 'Do not worry, it will work out because + razón.',
        modelo: 'Do not worry, it will work out because everyone is willing to adjust the schedule.'
      }
    ],
    relacionados: ['end-up', 'calm-down']
  },
  {
    id: 'check-out',
    texto: 'check out',
    significado: 'Echar un vistazo / Revisar / Salir del hotel',
    particula: 'out',
    verbo: 'check',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro para recomendar o revisar algo; neutro en hoteles y bibliotecas.',
      situacion: 'Para invitar a alguien a ver una serie, lugar o enlace («Check this out»), o al entregar la llave de un hotel.',
      conQuienSi: 'Amigos, compañeros, recepcionistas.',
      conQuienNo: 'En un informe muy serio evita «check out that article»; usa «review» o «examine».'
    },
    porQue: '«Check» es revisar y «out» es mirar hacia afuera con curiosidad, o salir del registro de un hotel o biblioteca llevando un libro afuera.',
    contexto: [
      {
        titulo: 'Recomendando un lugar',
        lineas: [
          { quien: 'A', texto: 'Have you been to the new coffee shop on Reforma?' },
          { quien: 'B', texto: 'Not yet, let us [[check]] it [[out]] this Saturday.' }
        ]
      },
      {
        titulo: 'En el hotel',
        lineas: [
          { quien: 'A', texto: 'What time do we have to [[check out]] tomorrow?' },
          { quien: 'B', texto: 'At eleven, unless we ask for a late departure.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Recomiéndale a un amigo ver una serie, video o lugar nuevo.',
        estructura: 'You should check out + cosa + because + razón.',
        modelo: 'You should check out that documentary on street food because the photography is amazing.'
      },
      {
        consigna: 'Pregunta en recepción a qué hora es la salida del hotel y si pueden guardar tus maletas.',
        estructura: 'We need to check out at + hora, + could we + petición?',
        modelo: 'We need to check out at eleven; could we leave our bags here until five?'
      }
    ],
    relacionados: ['check-in', 'look-over']
  },
  {
    id: 'point-out',
    texto: 'point out',
    significado: 'Señalar / Hacer notar',
    particula: 'out',
    verbo: 'point',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy útil en clases, revisiones de texto y debates.',
      situacion: 'Cuando diriges la atención de alguien hacia un detalle, un error o un argumento que no había visto.',
      conQuienSi: 'Profesores, colegas, amigos, en ensayos y juntas.',
      conQuienNo: 'No lo uses para señalar físicamente a una persona de forma grosera; ahí es «point at someone».'
    },
    porQue: '«Point» es apuntar con el dedo y «out» es sacar el detalle del montón para que destaque frente a todos. Lo sacas a la vista con palabras.',
    contexto: [
      {
        titulo: 'Revisando un reporte',
        lineas: [
          { quien: 'A', texto: 'Thanks for catching that typo on page four.' },
          { quien: 'B', texto: 'No problem, I almost missed it too, glad I could [[point]] it [[out]].' }
        ]
      },
      {
        titulo: 'En clase',
        lineas: [
          { quien: 'A', texto: 'Did the professor like the presentation?' },
          { quien: 'B', texto: 'Yes, though she [[pointed out]] that our sample size was small.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Señala con tacto un error o detalle que faltó en el trabajo de un compañero.',
        estructura: 'I just wanted to point out that + observación.',
        modelo: 'I just wanted to point out that the total on slide six does not match the table.'
      },
      {
        consigna: 'Agradece a alguien que te hizo notar algo importante a tiempo.',
        estructura: 'Thank you for pointing out + detalle + before + evento.',
        modelo: 'Thank you for pointing out the missing signature before I sent the forms.'
      }
    ],
    relacionados: ['bring-up', 'find-out']
  },
  {
    id: 'hang-out',
    texto: 'hang out',
    significado: 'Pasar el rato / Convivir sin plan fijo',
    particula: 'out',
    verbo: 'hang',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'A2',
    uso: {
      registro: 'Informal. La forma más natural de decir «cotorrear» o pasar el tiempo con amigos.',
      situacion: 'Cuando te juntas con alguien sin agenda formal: platicar, tomar algo, ver tele o caminar.',
      conQuienSi: 'Amigos, primos, pareja, compañeros de universidad.',
      conQuienNo: 'Con un jefe o cliente: no les propongas «hang out»; di «meet» o «catch up over coffee».'
    },
    porQue: '«Hang» es colgar o quedarse suspendido sin hacer esfuerzo, y «out» es estar afuera en un lugar común. Viene de la idea de pasar el tiempo relajado, sin prisa ni objetivo estricto.',
    contexto: [
      {
        titulo: 'Plan del viernes',
        lineas: [
          { quien: 'A', texto: 'What are you guys doing tonight?' },
          { quien: 'B', texto: "Nothing fancy, just [[hanging out]] at Luis's place and ordering pizza." }
        ]
      },
      {
        titulo: 'Después de clases',
        lineas: [
          { quien: 'A', texto: 'Where did you usually [[hang out]] in high school?' },
          { quien: 'B', texto: 'By the basketball courts behind the cafeteria.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Invita a un amigo a pasar el rato el fin de semana sin nada muy planeado.',
        estructura: 'Do you want to hang out + cuándo + and + actividad sencilla?',
        modelo: 'Do you want to hang out on Sunday afternoon and play some board games?'
      },
      {
        consigna: 'Cuenta con quién y dónde solías pasar el rato de adolescente.',
        estructura: 'I used to hang out with + personas + at + lugar.',
        modelo: 'I used to hang out with my neighbors at the skate park after school.'
      }
    ],
    relacionados: ['catch-up', 'get-along-with']
  },

  {
    id: 'leave-out',
    texto: 'leave out',
    significado: 'Dejar fuera / Omitir',
    particula: 'out',
    verbo: 'leave',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Sirve para textos, recetas, listas o personas en un grupo.',
      situacion: 'Cuando omites un dato a propósito o por descuido, o cuando alguien queda excluido de un plan.',
      conQuienSi: 'Colegas, maestros, amigos, familia.',
      conQuienNo: 'En un contrato legal si hablas de una cláusula excluida; ahí queda mejor «exclude» o «omit».'
    },
    porQue: '«Leave» es dejar y «out» es afuera del círculo o de la lista. Si estás armando una mochila, un reporte o una fiesta, lo que no entra se queda «afuera».',
    contexto: [
      {
        titulo: 'Editando un correo',
        lineas: [
          { quien: 'A', texto: 'Should we mention the delay from last month?' },
          { quien: 'B', texto: 'Better [[leave]] that [[out]] unless the client asks directly.' }
        ]
      },
      {
        titulo: 'Cocinando juntos',
        lineas: [
          { quien: 'A', texto: 'Does this soup have cilantro?' },
          { quien: 'B', texto: 'I [[left]] it [[out]] because I know you cannot stand it.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pide en un restaurante o a un amigo que omitan un ingrediente de tu platillo.',
        estructura: 'Could you leave out + ingrediente + please? I am allergic to / do not eat + motivo.',
        modelo: 'Could you leave out the peanuts, please? I have a mild allergy.'
      },
      {
        consigna: 'Señala qué detalle conviene quitar de una presentación para que no sea tan larga.',
        estructura: 'We can leave out + sección/dato + so the talk stays under + tiempo.',
        modelo: 'We can leave out the historical background so the talk stays under ten minutes.'
      }
    ],
    relacionados: ['bring-up', 'rule-out']
  },
  {
    id: 'burn-out',
    texto: 'burn out',
    significado: 'Agotarse por exceso de trabajo / Fundirse',
    particula: 'out',
    verbo: 'burn',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy común al hablar de escuela, empleo y salud mental.',
      situacion: 'Cuando trabajas o estudias tanto sin descanso que pierdes energía, concentración y ganas de hacer las cosas.',
      conQuienSi: 'Amigos, compañeros, tutores, jefes abiertos al tema.',
      conQuienNo: 'No lo uses para el cansancio normal de un solo día pesado; «burn out» es agotamiento acumulado.'
    },
    porQue: '«Burn» es arder y «out» es consumirse hasta apagarse. Como una vela o un foco que brilla demasiado fuerte hasta que se acaba la cera o se funde el filamento por completo.',
    contexto: [
      {
        titulo: 'Fin de semestre',
        lineas: [
          { quien: 'A', texto: 'Are you taking summer classes too?' },
          { quien: 'B', texto: 'No way, if I do not take a break now I am going to [[burn out]].' }
        ]
      },
      {
        titulo: 'En la oficina',
        lineas: [
          { quien: 'A', texto: 'Why did Sofía quit her agency job?' },
          { quien: 'B', texto: 'She [[burned out]] after working six days a week for almost a year.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué haces para no fundirte durante semanas de exámenes o entregas.',
        estructura: 'To avoid burning out during + etapa, + I always + hábito.',
        modelo: 'To avoid burning out during finals, I stop studying at nine p.m. no matter what.'
      },
      {
        consigna: 'Advierte a un amigo que se está sobrecargando de compromisos.',
        estructura: 'If you keep + verbo con -ing, + you are going to burn out.',
        modelo: 'If you keep taking extra shifts every weekend, you are going to burn out before December.'
      }
    ],
    relacionados: ['slow-down', 'break-down']
  },
  {
    id: 'stand-out',
    texto: 'stand out',
    significado: 'Destacar / Sobresalir',
    particula: 'out',
    verbo: 'stand',
    tipo: 'intransitivo',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a positivo. Muy usado al evaluar currículums, diseños, lugares o personas.',
      situacion: 'Cuando algo o alguien llama la atención de inmediato frente al resto por su calidad, color o diferencia.',
      conQuienSi: 'Entrevistas, reseñas, profesores, amigos.',
      conQuienNo: 'Si alguien llama la atención por hacer el ridículo, suele ser mejor «stick out like a sore thumb».'
    },
    porQue: 'Si todos están formados en una fila y alguien da un paso al frente («out»), esa persona sobresale visualmente del grupo. De ahí pasa a cualquier cualidad que se distingue del promedio.',
    contexto: [
      {
        titulo: 'Revisando un currículum',
        lineas: [
          { quien: 'A', texto: 'What made this candidate [[stand out]]?' },
          { quien: 'B', texto: 'She built a working prototype in two weeks with zero budget.' }
        ]
      },
      {
        titulo: 'De visita en otra ciudad',
        lineas: [
          { quien: 'A', texto: 'Do I look like a tourist in this bright jacket?' },
          { quien: 'B', texto: 'A little, you definitely [[stand out]] in a crowd.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Menciona qué hace que tu proyecto, ciudad o comida favorita destaque sobre otras.',
        estructura: 'What makes + tema + stand out is + cualidad.',
        modelo: 'What makes that taquería stand out is that they make the tortillas by hand right there.'
      },
      {
        consigna: 'Explica cómo puedes hacer que una solicitud de beca o empleo sobresalga.',
        estructura: 'You can stand out from other applicants by + verbo con -ing.',
        modelo: 'You can stand out from other applicants by showing real results from past projects.'
      }
    ],
    relacionados: ['fit-in', 'show-up']
  },
  {
    id: 'carry-out',
    texto: 'carry out',
    significado: 'Llevar a cabo / Ejecutar',
    particula: 'out',
    verbo: 'carry',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a formal. Muy común en ciencia, negocios, encuestas y reportes.',
      situacion: 'Cuando ejecutas un plan, un experimento, una investigación o una orden de principio a fin.',
      conQuienSi: 'Jefes, profesores, reportes escritos, presentaciones.',
      conQuienNo: 'Para cosas cotidianas sencillas como hacer la tarea o lavar los platos usa «do»; «carry out» suena a plan o tarea estructurada.'
    },
    porQue: '«Carry» es cargar y «out» es llevar hasta la salida final. Una idea empieza adentro en papel, y llevarla «afuera» hasta concretarla en la realidad es ejecutarla.',
    contexto: [
      {
        titulo: 'Proyecto de investigación',
        lineas: [
          { quien: 'A', texto: 'When will we [[carry out]] the user interviews?' },
          { quien: 'B', texto: 'We are scheduled to [[carry]] them [[out]] next Wednesday.' }
        ]
      },
      {
        titulo: 'Inspección de rutina',
        lineas: [
          { quien: 'A', texto: 'Why is the elevator out of service?' },
          { quien: 'B', texto: 'Technicians are [[carrying out]] a safety check on the cables.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Describe una prueba, encuesta o plan que tu equipo realizó hace poco.',
        estructura: 'Our team carried out + sustantivo + to + objetivo.',
        modelo: 'Our team carried out a short survey to find out why users dropped off at checkout.'
      },
      {
        consigna: 'Explica qué pasos faltan para ejecutar un proyecto que planeaste.',
        estructura: 'To carry out this plan, we first need to + verbo.',
        modelo: 'To carry out this renovation, we first need to get permission from the building manager.'
      }
    ],
    relacionados: ['set-up', 'carry-on']
  },
  {
    id: 'rule-out',
    texto: 'rule out',
    significado: 'Descartar (una posibilidad)',
    particula: 'out',
    verbo: 'rule',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'C1',
    uso: {
      registro: 'Neutro a formal. Frecuente en medicina, diagnósticos, planes y noticias.',
      situacion: 'Cuando eliminas una opción, sospecha o hipótesis porque la evidencia demuestra que no aplica.',
      conQuienSi: 'Médicos, ingenieros, colegas, amigos tomando decisiones.',
      conQuienNo: 'Si simplemente eliges una cosa en un menú de restaurante no digas «rule out»; es más para hipótesis o alternativas serias.'
    },
    porQue: '«Rule» es trazar una raya con regla (o dictar norma) y «out» es tachar y dejar afuera. Literalmente trazas una línea sobre esa opción para sacarla de la lista.',
    contexto: [
      {
        titulo: 'Buscando una falla',
        lineas: [
          { quien: 'A', texto: 'Could it be a bad battery?' },
          { quien: 'B', texto: 'No, we swapped it this morning, so we can [[rule]] that [[out]].' }
        ]
      },
      {
        titulo: 'Planes de mudanza',
        lineas: [
          { quien: 'A', texto: 'Are you still considering moving to Guadalajara?' },
          { quien: 'B', texto: 'I have not [[ruled]] it [[out]], though Monterrey looks more likely.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di que todavía no descartas una opción de viaje, carrera o trabajo.',
        estructura: 'I have not ruled out + opción + yet, because + motivo.',
        modelo: 'I have not ruled out studying abroad yet, because the scholarship results come out in May.'
      },
      {
        consigna: 'Explica cómo descartaste una causa al buscar un problema técnico o doméstico.',
        estructura: 'We ruled out + causa + after + prueba.',
        modelo: 'We ruled out a wifi issue after plugging the computer directly into the router.'
      }
    ],
    relacionados: ['narrow-down', 'leave-out']
  },
  {
    id: 'sort-out',
    texto: 'sort out',
    significado: 'Resolver / Ordenar un lío',
    particula: 'out',
    verbo: 'sort',
    tipo: 'separable',
    tema: 'problemas y soluciones',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muy común en inglés británico y totalmente entendido en todos lados.',
      situacion: 'Cuando pones orden en papeles, en un malentendido, en un problema administrativo o en tu cabeza.',
      conQuienSi: 'Amigos, compañeros, atención a clientes.',
      conQuienNo: 'En un documento legal oficial es mejor «resolve» o «settle».'
    },
    porQue: '«Sort» es clasificar por tipo y «out» es ir sacando cada cosa de un montón revuelto hasta que todo queda claro y separado en su sitio.',
    contexto: [
      {
        titulo: 'Error en el recibo',
        lineas: [
          { quien: 'A', texto: 'They charged me twice for the internet bill.' },
          { quien: 'B', texto: 'Call billing right now and [[sort]] it [[out]] before the cutoff date.' }
        ]
      },
      {
        titulo: 'Organizando el clóset',
        lineas: [
          { quien: 'A', texto: 'What are those boxes by the door?' },
          { quien: 'B', texto: 'Old clothes I [[sorted out]] to donate.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tranquiliza a un compañero diciéndole que van a resolver un problema de horario antes del evento.',
        estructura: 'We will sort out + problema + before + momento.',
        modelo: 'We will sort out the seating arrangement before the guests arrive.'
      },
      {
        consigna: 'Cuenta un enredo burocrático o de pagos que lograste arreglar.',
        estructura: 'It took a few calls, but I finally sorted out + asunto.',
        modelo: 'It took a few calls, but I finally sorted out the wrong address on my package.'
      }
    ],
    relacionados: ['figure-out', 'break-down']
  },
  {
    id: 'pass-out',
    texto: 'pass out',
    significado: 'Desmayarse / Quedarse dormido de golpe / Repartir',
    particula: 'out',
    verbo: 'pass',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro para desmayarse; informal para quedarse dormido muerto de cansancio (o por beber); separable si significa repartir hojas o folletos.',
      situacion: 'Cuando alguien pierde el conocimiento por calor o ayuno, o cuando llegas a tu cama y te quedas dormido en segundos.',
      conQuienSi: 'Médicos, amigos, familia.',
      conQuienNo: 'No lo confundas con «pass away» (fallecer): cambiar «out» por «away» cambia por completo el sentido.'
    },
    porQue: '«Pass» es cruzar un límite y «out» es salir del estado consciente. Tu conciencia «sale fuera» de escena de golpe. (Cuando es repartir, «pasas» hojas hacia afuera a cada persona).',
    contexto: [
      {
        titulo: 'En el metro lleno',
        lineas: [
          { quien: 'A', texto: 'Did you eat anything before leaving?' },
          { quien: 'B', texto: 'No, and it was so hot on the train that I thought I might [[pass out]].' }
        ]
      },
      {
        titulo: 'Después de un viaje largo',
        lineas: [
          { quien: 'A', texto: 'Did you watch the game last night?' },
          { quien: 'B', texto: 'Nope, I hit the pillow at nine and [[passed out]] immediately.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una noche en la que estabas tan cansado que te quedaste dormido al instante.',
        estructura: 'I was so exhausted after + actividad + that I passed out + detalle.',
        modelo: 'I was so exhausted after the hike that I passed out on the couch with my boots still on.'
      },
      {
        consigna: 'Advierte a alguien que desayune antes de salir al sol o a donar sangre.',
        estructura: 'Eat something first so you do not pass out + situación.',
        modelo: 'Eat something first so you do not pass out while standing in line under the sun.'
      }
    ],
    relacionados: ['wake-up', 'pass-away']
  },
  {
    id: 'fill-out',
    texto: 'fill out',
    significado: 'Llenar (un formulario)',
    particula: 'out',
    verbo: 'fill',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Muy común en trámites, clínicas, aeropuertos y sitios web.',
      situacion: 'Cuando escribes tus datos en una solicitud, encuesta o formato completo.',
      conQuienSi: 'Recepcionistas, oficinas escolares, bancos, compañeros.',
      conQuienNo: 'Para llenar un vaso con agua no se usa «fill out»; ahí es «fill» o «fill up».'
    },
    porQue: '«Fill» es llenar y «out» es cubrir de borde a borde hasta afuera cada casilla de la hoja o pantalla. (En Reino Unido suelen decir «fill in», y en México y EE. UU. se escucha muchísimo «fill out»).',
    contexto: [
      {
        titulo: 'En la clínica',
        lineas: [
          { quien: 'A', texto: 'Is this your first visit with us?' },
          { quien: 'B', texto: 'Yes. Do I need to [[fill out]] this form?' }
        ]
      },
      {
        titulo: 'Solicitud en línea',
        lineas: [
          { quien: 'A', texto: 'Did you apply for the workshop yet?' },
          { quien: 'B', texto: 'Just did, it took five minutes to [[fill]] it [[out]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Indícale a un visitante nuevo qué formulario debe llenar antes de pasar.',
        estructura: 'Please fill out + documento + and + siguiente paso.',
        modelo: 'Please fill out this registration card and hand it back to the guard.'
      },
      {
        consigna: 'Quéjate amablemente de un trámite en línea que pedía demasiados datos.',
        estructura: 'I had to fill out + cantidad/tipo de formulario + just to + acción.',
        modelo: 'I had to fill out three pages of personal details just to download a free brochure.'
      }
    ],
    relacionados: ['fill-in', 'hand-in']
  },
  {
    id: 'try-out',
    texto: 'try out',
    significado: 'Probar (algo nuevo antes de decidir) / Hacer audición',
    particula: 'out',
    verbo: 'try',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Común para tecnología, recetas, métodos o deportes.',
      situacion: 'Cuando pruebas una herramienta, bicicleta, receta o sistema para ver si te convence (o haces prueba para entrar a un equipo: «try out for»).',
      conQuienSi: 'Amigos, vendedores, colegas, entrenadores.',
      conQuienNo: 'Para probar un bocado de comida o un suéter en la tienda hay verbos más específicos («taste», «try on»).'
    },
    porQue: '«Try» es intentar y «out» es sacar el objeto a la cancha o a la vida real para ver cómo rinde bajo prueba antes de comprarlo o comprometerte.',
    contexto: [
      {
        titulo: 'En la tienda de bicis',
        lineas: [
          { quien: 'A', texto: 'Can I [[try]] this bike [[out]] around the block?' },
          { quien: 'B', texto: 'Sure, just leave your ID at the counter.' }
        ]
      },
      {
        titulo: 'Nueva app de notas',
        lineas: [
          { quien: 'A', texto: 'Are you still using Notion?' },
          { quien: 'B', texto: 'I am [[trying out]] a simpler offline app this week.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta sobre una aplicación, receta o método de estudio que estás probando esta semana.',
        estructura: 'I am trying out + cosa + to see if + objetivo.',
        modelo: 'I am trying out the Pomodoro timer this week to see if I get less distracted.'
      },
      {
        consigna: 'Invita a un amigo a probar una actividad o deporte nuevo contigo.',
        estructura: 'Do you want to try out + actividad + with me + cuándo?',
        modelo: 'Do you want to try out the climbing wall with me on Saturday morning?'
      }
    ],
    relacionados: ['check-out', 'stick-with']
  },
  {
    id: 'check-in',
    texto: 'check in',
    significado: 'Registrarse (hotel o vuelo) / Reportarse',
    particula: 'in',
    verbo: 'check',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Obligatorio en aeropuertos, hoteles y citas médicas; también en trabajo remoto para reportar avances.',
      situacion: 'Al llegar a hospedarte o abordar un vuelo, o cuando le escribes a alguien para avisar que estás bien o ver cómo va.',
      conQuienSi: 'Aerolíneas, hoteles, familia al viajar, compañeros de trabajo.',
      conQuienNo: 'Si estás pagando en el supermercado eso es «check out», no «check in».'
    },
    porQue: '«Check» es verificar datos y «in» es entrar al sistema o al edificio. Al registrarte entras oficialmente a la lista de huéspedes o pasajeros; al «check in on someone» entras un momento a ver cómo está.',
    contexto: [
      {
        titulo: 'Antes del vuelo',
        lineas: [
          { quien: 'A', texto: 'Did you [[check in]] online already?' },
          { quien: 'B', texto: 'Yes, I already have our boarding passes on my phone.' }
        ]
      },
      {
        titulo: 'Aviso de viaje',
        lineas: [
          { quien: 'A', texto: 'Have a safe flight! Text me when you land.' },
          { quien: 'B', texto: 'Will do, I will [[check in]] as soon as we get to the hotel.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregunta en un hotel si puedes registrarte antes de la hora oficial.',
        estructura: 'Hi, we arrived early; is it possible to check in + momento?',
        modelo: "Hi, we arrived early; is it possible to check in before three o'clock?"
      },
      {
        consigna: 'Escríbele a un amigo solo para saber cómo le ha ido esta semana.',
        estructura: 'Hey! Just checking in to see + pregunta.',
        modelo: 'Hey! Just checking in to see how your first week at the new job is going.'
      }
    ],
    relacionados: ['check-out', 'drop-in']
  },
  {
    id: 'fill-in',
    texto: 'fill in',
    significado: 'Completar datos / Poner al tanto / Cubrir a alguien',
    particula: 'in',
    verbo: 'fill',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy usado en la oficina para resumirle a alguien lo que se perdió («fill me in»).',
      situacion: 'Para llenar un espacio en blanco, suplir a un compañero ausente o actualizar a alguien sobre un chisme o junta.',
      conQuienSi: 'Colegas, amigos, maestros.',
      conQuienNo: 'Si vas a poner al tanto a alguien, lleva «on» después («fill me in on what happened»).'
    },
    porQue: '«Fill» es rellenar y «in» es adentro de un hueco vacío. Ya sea un hueco en una tabla, un turno vacío en el trabajo o el hueco de información que tiene alguien que faltó.',
    contexto: [
      {
        titulo: 'Faltando a una junta',
        lineas: [
          { quien: 'A', texto: 'Sorry I missed the call. Anything urgent?' },
          { quien: 'B', texto: 'Grab some coffee and I will [[fill]] you [[in]] on the new dates.' }
        ]
      },
      {
        titulo: 'Cubriendo un turno',
        lineas: [
          { quien: 'A', texto: 'Who is opening the store on Sunday?' },
          { quien: 'B', texto: 'Diego is sick, so I am [[filling in]] for him.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a un compañero que te ponga al corriente de una clase o reunión a la que no fuiste.',
        estructura: 'Could you fill me in on + evento + cuando tengas chance?',
        modelo: 'Could you fill me in on what the professor said about the final project?'
      },
      {
        consigna: 'Ofrécete a cubrir a un colega que tiene una emergencia.',
        estructura: 'Go ahead and take care of that; I can fill in for you + horario.',
        modelo: 'Go ahead and take care of your appointment; I can fill in for you at the front desk.'
      }
    ],
    relacionados: ['fill-out', 'catch-up']
  },
  {
    id: 'fit-in',
    texto: 'fit in',
    significado: 'Encajar (en un grupo o agenda)',
    particula: 'in',
    verbo: 'fit',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Común tanto para adaptación social como para acomodar citas en un horario.',
      situacion: 'Cuando llegas a una escuela o trabajo nuevo y buscas sentirte parte del grupo, o cuando metes un pendiente en un día ocupado.',
      conQuienSi: 'Amigos, consejeros, colegas, dentistas o recepcionistas.',
      conQuienNo: 'Si un zapato te queda bien de talla usa simplemente «fit» («these shoes fit»), no «fit in».'
    },
    porQue: '«Fit» es caber a la medida y «in» es adentro de un espacio o comunidad. Como una pieza de rompecabezas que entra sin forzar en el hueco exacto del grupo o del calendario.',
    contexto: [
      {
        titulo: 'Nuevo en el equipo',
        lineas: [
          { quien: 'A', texto: 'How is the new intern doing?' },
          { quien: 'B', texto: 'Really well, she [[fit in]] with the team right away.' }
        ]
      },
      {
        titulo: 'Agenda apretada',
        lineas: [
          { quien: 'A', texto: 'Can you see the doctor before noon?' },
          { quien: 'B', texto: 'Let me ask if they can [[fit]] me [[in]] at eleven.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cómo te sentiste al llegar a una escuela, ciudad o trabajo nuevo.',
        estructura: 'At first it was hard to fit in, but + qué ayudó.',
        modelo: 'At first it was hard to fit in at the new office, but everyone was welcoming at lunch.'
      },
      {
        consigna: 'Explica cómo logras hacer espacio en tu semana para estudiar o descansar.',
        estructura: 'I try to fit in + actividad + during/between + rutina.',
        modelo: 'I try to fit in twenty minutes of reading on the train every morning.'
      }
    ],
    relacionados: ['stand-out', 'get-along-with']
  },
  {
    id: 'give-in',
    texto: 'give in',
    significado: 'Ceder (ante presión o antojo)',
    particula: 'in',
    verbo: 'give',
    tipo: 'intransitivo',
    tema: 'decisiones y cambios',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy expresivo para discusiones, negociaciones y tentaciones.',
      situacion: 'Cuando resistes algo por un rato (una petición insistente, un antojo, una presión) y al final dices que sí.',
      conQuienSi: 'Amigos, familia, colegas en negociación.',
      conQuienNo: 'No es lo mismo que «give up»: «give up» es rendirse ante una dificultad; «give in» es ceder ante la presión de alguien o de un deseo.'
    },
    porQue: '«Give» es entregar y «in» es hacia adentro, como una muralla que cede hacia el interior cuando la empujan desde afuera. Aguantaste la línea, pero al final te doblaste.',
    contexto: [
      {
        titulo: 'Antojo nocturno',
        lineas: [
          { quien: 'A', texto: 'I thought you were avoiding sugar this week.' },
          { quien: 'B', texto: 'I was, then my sister baked brownies and I [[gave in]].' }
        ]
      },
      {
        titulo: 'Pidiendo permiso',
        lineas: [
          { quien: 'A', texto: 'Did your dad finally let you borrow the car?' },
          { quien: 'B', texto: 'After three days of begging, he finally [[gave in]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una vez en que cediste ante un antojo o compra que habías estado evitando.',
        estructura: 'I held out for + tiempo, + but I finally gave in and + acción.',
        modelo: 'I held out for two weeks, but I finally gave in and bought the concert tickets.'
      },
      {
        consigna: 'Aconseja a un amigo que no ceda ante una presión injusta en el trabajo.',
        estructura: 'Do not give in to + presión + just to + motivo.',
        modelo: 'Do not give in to an unrealistic deadline just to avoid an uncomfortable conversation.'
      }
    ],
    relacionados: ['give-up', 'stand-up-for']
  },
  {
    id: 'hand-in',
    texto: 'hand in',
    significado: 'Entregar (una tarea, reporte o renuncia)',
    particula: 'in',
    verbo: 'hand',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Clásico en escuelas, universidades y oficinas.',
      situacion: 'Cuando entregas un trabajo al profesor, un formulario en ventanilla o tu carta de renuncia.',
      conQuienSi: 'Profesores, jefes, compañeros de clase, oficinas.',
      conQuienNo: 'Para entregar un paquete de mensajería se dice «deliver»; «hand in» es entregar un trabajo o documento a una autoridad.'
    },
    porQue: '«Hand» es pasar con la mano y «in» es hacia adentro de la oficina, buzón o escritorio de quien evalúa o recibe.',
    contexto: [
      {
        titulo: 'Entrega de ensayo',
        lineas: [
          { quien: 'A', texto: 'When do we have to [[hand in]] the lab report?' },
          { quien: 'B', texto: 'By five today, or the professor takes off ten points.' }
        ]
      },
      {
        titulo: 'En la oficina',
        lineas: [
          { quien: 'A', texto: 'Did you hear? Carlos [[handed]] his notice [[in]] yesterday.' },
          { quien: 'B', texto: 'Really? Where is he going?' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregúntale a un profesor o compañero cuál es la fecha límite para entregar un proyecto.',
        estructura: 'When is the deadline to hand in + trabajo?',
        modelo: 'When is the deadline to hand in the final essay for history class?'
      },
      {
        consigna: 'Di que ya entregaste un pendiente y te quitaste un peso de encima.',
        estructura: 'I finally handed in + documento + this morning, so now + alivio.',
        modelo: 'I finally handed in my thesis draft this morning, so now I can breathe.'
      }
    ],
    relacionados: ['hand-over', 'fill-out']
  },
  {
    id: 'join-in',
    texto: 'join in',
    significado: 'Sumarse / Unirse a una actividad',
    particula: 'in',
    verbo: 'join',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro y cálido. Muy natural para invitar a alguien que está mirando desde afuera.',
      situacion: 'Cuando ya hay un juego, plática o canción empezada y alguien más se integra al grupo.',
      conQuienSi: 'Amigos, niños, compañeros en dinámicas o fiestas.',
      conQuienNo: 'Para inscribirte a un gimnasio o club usa solo «join» («join a gym»), sin «in».'
    },
    porQue: '«Join» es unir y «in» es entrar en el círculo de lo que ya está sucediendo. No empiezas algo nuevo, sino que te metes a participar en algo en marcha.',
    contexto: [
      {
        titulo: 'Juego de mesa',
        lineas: [
          { quien: 'A', texto: 'Do not just sit there watching, come [[join in]]!' },
          { quien: 'B', texto: 'Okay, deal me in for the next round.' }
        ]
      },
      {
        titulo: 'Debate en clase',
        lineas: [
          { quien: 'A', texto: 'Luis was super quiet at the start.' },
          { quien: 'B', texto: 'Yeah, but once we talked about movies he [[joined in]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Invita a alguien que acaba de llegar a integrarse al juego o conversación.',
        estructura: 'We are just + actividad; + feel free to join in!',
        modelo: 'We are just warming up for volleyball; grab some water and feel free to join in!'
      },
      {
        consigna: 'Cuenta una actividad en grupo a la que te dio pena unirte al principio.',
        estructura: 'I hesitated at first, then I joined in on + actividad.',
        modelo: 'I hesitated at first, then I joined in on the karaoke and had a blast.'
      }
    ],
    relacionados: ['fit-in', 'hang-out']
  },
  {
    id: 'drop-in',
    texto: 'drop in',
    significado: 'Darse una vuelta sin avisar / Pasar a saludar',
    particula: 'in',
    verbo: 'drop',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muy amable y relajado.',
      situacion: 'Cuando pasas por casa de un amigo, por una oficina o por una clase abierta un rato breve, sin cita formal.',
      conQuienSi: 'Amigos cercanos, vecinos, profesores con horario de asesoría («drop-in hours»).',
      conQuienNo: 'No llegues a «drop in» a casa de alguien poco cercano sin preguntar antes si está ocupado.'
    },
    porQue: '«Drop» es caer de paso como una gota y «in» es entrar brevemente por la puerta. Transmite ligereza: «no vengo a estorbar horas, solo caigo un ratito de pasada».',
    contexto: [
      {
        titulo: 'Pasando por el barrio',
        lineas: [
          { quien: 'A', texto: 'I will be near your street around four.' },
          { quien: 'B', texto: 'Nice, [[drop in]] for a coffee if you have time.' }
        ]
      },
      {
        titulo: 'Visita sorpresa',
        lineas: [
          { quien: 'A', texto: 'Who was at the door?' },
          { quien: 'B', texto: 'Just Aunt Rosa, she [[dropped in]] to bring us some mangoes.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Dile a un amigo que puede pasar por tu casa cuando ande por la zona.',
        estructura: 'Whenever you are in the neighborhood, feel free to drop in + detalle.',
        modelo: 'Whenever you are in the neighborhood, feel free to drop in and say hi.'
      },
      {
        consigna: 'Explica que pasaste rápido a una oficina o evento solo unos minutos.',
        estructura: 'I only had time to drop in for + duración + before + compromiso.',
        modelo: 'I only had time to drop in for twenty minutes before catching my train.'
      }
    ],
    relacionados: ['drop-off', 'show-up']
  },
  {
    id: 'step-in',
    texto: 'step in',
    significado: 'Intervenir / Entrar al quite',
    particula: 'in',
    verbo: 'step',
    tipo: 'intransitivo',
    tema: 'problemas y soluciones',
    nivel: 'C1',
    uso: {
      registro: 'Neutro a formal. Muy común en noticias, liderazgo y trabajo en equipo.',
      situacion: 'Cuando una situación se complica o alguien falta, y otra persona da un paso al frente para mediar o resolver.',
      conQuienSi: 'Colegas, gerentes, noticias, discusiones serias.',
      conQuienNo: 'Si solo estás entrando físicamente a un cuarto por primera vez, suele decirse «step inside».'
    },
    porQue: '«Step» es dar un paso y «in» es meterse dentro del problema o conflicto. Estabas mirando desde la orilla y decides dar un paso adentro para tomar cartas en el asunto.',
    contexto: [
      {
        titulo: 'Conflicto en el equipo',
        lineas: [
          { quien: 'A', texto: 'Those two departments could not agree on the budget.' },
          { quien: 'B', texto: 'The director had to [[step in]] and make the final call.' }
        ]
      },
      {
        titulo: 'Emergencia de última hora',
        lineas: [
          { quien: 'A', texto: 'Our main speaker lost her voice this morning.' },
          { quien: 'B', texto: 'Thankfully, Dr. Vera offered to [[step in]] at short notice.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Describe una ocasión en la que alguien intervino para calmar un pleito o salvar un evento.',
        estructura: 'When + problema, + persona + stepped in to + acción.',
        modelo: 'When the sound technician got stuck in traffic, a volunteer stepped in to test the mics.'
      },
      {
        consigna: 'Opina cuándo debería intervenir un maestro o gerente en un problema de equipo.',
        estructura: 'A manager should only step in when + condición.',
        modelo: 'A manager should only step in when the team cannot resolve the conflict on its own.'
      }
    ],
    relacionados: ['fill-in', 'take-over']
  },
  {
    id: 'put-on',
    texto: 'put on',
    significado: 'Ponerse (ropa) / Encender música / Fingir',
    particula: 'on',
    verbo: 'put',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Básico e indispensable todos los días.',
      situacion: 'Para vestirte, poner crema o música, subir de peso («put on weight») o montar una obra o evento.',
      conQuienSi: 'Con cualquier persona.',
      conQuienNo: 'En inglés no se usa «wear» para la acción de vestirte en ese instante; «put on» es ponerte la prenda, «wear» es traerla puesta.'
    },
    porQue: '«Put» es colocar y «on» es sobre la superficie de tu cuerpo o sobre una plataforma. Colocas la chamarra «encima» de ti o colocas un disco «en» el reproductor.',
    contexto: [
      {
        titulo: 'Saliendo de casa',
        lineas: [
          { quien: 'A', texto: 'It got chilly outside.' },
          { quien: 'B', texto: 'Good thing you told me, I will [[put on]] a sweater.' }
        ]
      },
      {
        titulo: 'En el coche',
        lineas: [
          { quien: 'A', texto: 'This drive is so quiet.' },
          { quien: 'B', texto: 'Wait, let me [[put]] my road-trip playlist [[on]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Recomiéndale a alguien qué ponerse hoy según el clima.',
        estructura: 'You should put on + prenda + because + clima.',
        modelo: 'You should put on a raincoat because the forecast says heavy showers at four.'
      },
      {
        consigna: 'Di qué música o podcast pones cuando cocinas o haces limpieza.',
        estructura: 'Whenever I + actividad, + I like to put on + audio.',
        modelo: 'Whenever I cook dinner, I like to put on an old jazz playlist.'
      }
    ],
    relacionados: ['take-off', 'turn-on']
  },
  {
    id: 'turn-on',
    texto: 'turn on',
    significado: 'Prender / Encender (un aparato o luz)',
    particula: 'on',
    verbo: 'turn',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. El verbo estándar para luces, tele, estufa, llave del agua y aparatos.',
      situacion: 'Cuando enciendes cualquier dispositivo eléctrico o abres una llave.',
      conQuienSi: 'Cualquiera.',
      conQuienNo: 'Cuidado con la frase «turn someone on» con personas: significa excitar sexualmente. Con máquinas es prender; con personas puede causar risa o pena.'
    },
    porQue: '«Turn» viene de girar una perilla o llave antigua, y «on» es el estado de contacto o circuito activo. Giras el interruptor hasta ponerlo en «encendido».',
    contexto: [
      {
        titulo: 'Cuarto oscuro',
        lineas: [
          { quien: 'A', texto: 'Careful, the floor is wet.' },
          { quien: 'B', texto: 'Let me [[turn on]] the hallway light so we can see.' }
        ]
      },
      {
        titulo: 'Empezando la clase en línea',
        lineas: [
          { quien: 'A', texto: 'We cannot hear you, your mic is muted.' },
          { quien: 'B', texto: 'Oops, let me [[turn]] it [[on]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a alguien que encienda el aire acondicionado, el ventilador o una luz.',
        estructura: 'Could you turn on + aparato? It is + razón.',
        modelo: 'Could you turn on the fan? It is getting really warm in here.'
      },
      {
        consigna: 'Menciona el primer aparato que prendes cada mañana al levantarte.',
        estructura: 'The first thing I turn on in the morning is + aparato + because + razón.',
        modelo: 'The first thing I turn on in the morning is the electric kettle for tea.'
      }
    ],
    relacionados: ['turn-off', 'put-on']
  },
  {
    id: 'carry-on',
    texto: 'carry on',
    significado: 'Seguir adelante / Continuar',
    particula: 'on',
    verbo: 'carry',
    tipo: 'intransitivo',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy frecuente en el Reino Unido y en tonos de ánimo o instrucciones.',
      situacion: 'Cuando continúas haciendo algo después de una pausa, distracción o dificultad.',
      conQuienSi: 'Profesores, colegas, amigos.',
      conQuienNo: 'Si hablas de tu equipaje de mano en el avión, «carry-on» es sustantivo/adjetivo con guion.'
    },
    porQue: '«Carry» es llevar y «on» indica movimiento continuo sobre la vía sin detenerse. Sigues cargando la tarea sobre la marcha a pesar de la interrupción.',
    contexto: [
      {
        titulo: 'Después de una interrupción',
        lineas: [
          { quien: 'A', texto: 'Sorry to interrupt—do you need me to wait?' },
          { quien: 'B', texto: 'No, [[carry on]] with what you were saying.' }
        ]
      },
      {
        titulo: 'Siguiendo pese al cansancio',
        lineas: [
          { quien: 'A', texto: 'Are you stopping here for the night?' },
          { quien: 'B', texto: 'No, let us [[carry on]] for another hour while there is daylight.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Dile a un compañero que siga trabajando normal mientras tú atiendes una llamada.',
        estructura: 'Please carry on with + tarea + while I + acción.',
        modelo: 'Please carry on with the slides while I answer this quick phone call.'
      },
      {
        consigna: 'Cuenta cómo seguiste adelante con un proyecto después de un contratiempo.',
        estructura: 'Even after + contratiempo, + we carried on and + resultado.',
        modelo: 'Even after losing two hours of audio, we carried on and re-recorded the interview.'
      }
    ],
    relacionados: ['go-on', 'carry-out']
  },
  {
    id: 'go-on',
    texto: 'go on',
    significado: 'Continuar / Suceder («¿qué está pasando?»)',
    particula: 'on',
    verbo: 'go',
    tipo: 'intransitivo',
    tema: 'comunicación',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Uno de los verbos más oídos en inglés hablado.',
      situacion: 'Para animar a alguien a seguir hablando («Go on!»), para preguntar qué pasa («What is going on?»), o para decir cuánto dura algo.',
      conQuienSi: 'Con todo el mundo.',
      conQuienNo: 'Si quieres pedirle a un jefe que prosiga en una junta formal, «Please go ahead» suena más cortés que «Go on».'
    },
    porQue: '«Go» es avanzar y «on» es seguir sobre la pista sin frenar. El tiempo, la conversación o el suceso siguen corriendo hacia adelante.',
    contexto: [
      {
        titulo: 'Ruido afuera',
        lineas: [
          { quien: 'A', texto: 'Why are there sirens on the avenue?' },
          { quien: 'B', texto: 'No idea, let me look out the window and see what is [[going on]].' }
        ]
      },
      {
        titulo: 'Escuchando una anécdota',
        lineas: [
          { quien: 'A', texto: 'I was about to tell you, unless you are busy...' },
          { quien: 'B', texto: 'No, [[go on]], I want to hear the rest.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregunta qué está pasando en un lugar donde ves mucho movimiento o gente reunida.',
        estructura: 'Excuse me, do you know what is going on + lugar?',
        modelo: 'Excuse me, do you know what is going on in the main square today?'
      },
      {
        consigna: 'Cuenta una situación molesta que siguió pasando durante varios días.',
        estructura: 'La situación + went on for + tiempo + until + desenlace.',
        modelo: 'The construction noise went on for three weeks until they finished paving the street.'
      }
    ],
    relacionados: ['carry-on', 'hold-on']
  },
  {
    id: 'count-on',
    texto: 'count on',
    significado: 'Contar con (alguien o algo)',
    particula: 'on',
    verbo: 'count',
    tipo: 'inseparable',
    tema: 'relaciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Cálido y directo, igual que «contar con» en español.',
      situacion: 'Cuando confías en que una persona cumplirá o cuando das por seguro un recurso o resultado.',
      conQuienSi: 'Amigos, familia, colegas, clientes.',
      conQuienNo: 'No lo separes nunca: es «count on me», nunca «count me on».'
    },
    porQue: '«Count» es contar números y «on» es apoyarse encima de una base firme. Cuando cuentas con alguien, pones tu peso y tus planes «sobre» esa persona con seguridad.',
    contexto: [
      {
        titulo: 'Pidiendo apoyo',
        lineas: [
          { quien: 'A', texto: 'Are you sure you will be at the station at six?' },
          { quien: 'B', texto: 'You can [[count on]] me, I will be there ten minutes early.' }
        ]
      },
      {
        titulo: 'Planes al aire libre',
        lineas: [
          { quien: 'A', texto: 'Should we rent a tent just in case?' },
          { quien: 'B', texto: 'Yes, you cannot [[count on]] dry weather in July.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Asegúrale a un amigo que puede contar contigo para una mudanza o examen.',
        estructura: 'You can always count on me to + verbo + cuando + situación.',
        modelo: 'You can always count on me to proofread your cover letters before you send them.'
      },
      {
        consigna: 'Di por qué no conviene confiarse de algo impredecible (clima, tráfico, internet).',
        estructura: 'You cannot count on + cosa + during + momento.',
        modelo: 'You cannot count on fast wifi on the bus, so download the slides first.'
      }
    ],
    relacionados: ['rely-on', 'let-down']
  },
  {
    id: 'rely-on',
    texto: 'rely on',
    significado: 'Depender de / Confiar en',
    particula: 'on',
    verbo: 'rely',
    tipo: 'inseparable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a formal. Un poco más serio y analítico que «count on».',
      situacion: 'Para hablar de herramientas, fuentes de energía, hábitos o personas de las que dependes para funcionar.',
      conQuienSi: 'En ensayos, juntas laborales, entrevistas y plática diaria.',
      conQuienNo: 'No digas «rely of»; en inglés siempre va con «on» (o a veces «upon» en tono muy formal).'
    },
    porQue: 'Viene de apoyarse firme sobre algo («on»). Si tu trabajo depende del transporte público o de una sola app, todo tu equilibrio descansa encima de ese soporte.',
    contexto: [
      {
        titulo: 'Movilidad en la ciudad',
        lineas: [
          { quien: 'A', texto: 'Do you drive to campus?' },
          { quien: 'B', texto: 'No, I [[rely on]] the metro and my bike.' }
        ]
      },
      {
        titulo: 'Fuentes de información',
        lineas: [
          { quien: 'A', texto: 'Can we use that blog for our citations?' },
          { quien: 'B', texto: 'I would not [[rely on]] it without checking the original study.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Menciona una herramienta o rutina de la que dependes mucho en tu día a día.',
        estructura: 'I rely heavily on + herramienta/persona + to + objetivo.',
        modelo: 'I rely heavily on my calendar alerts to remember every deadline.'
      },
      {
        consigna: 'Explica por qué no es buena idea depender de una sola fuente de ingresos o energía.',
        estructura: 'It is risky to rely on a single + sustantivo + because + razón.',
        modelo: 'It is risky to rely on a single client because if they leave, your income drops overnight.'
      }
    ],
    relacionados: ['count-on', 'back-up']
  },
  {
    id: 'take-on',
    texto: 'take on',
    significado: 'Asumir (una responsabilidad o reto) / Contratar',
    particula: 'on',
    verbo: 'take',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a profesional. Muy frecuente en entrevistas y gestión de carga laboral.',
      situacion: 'Cuando aceptas un proyecto extra, un rol nuevo o un rival difícil.',
      conQuienSi: 'Jefes, colegas, entrevistas de trabajo, compañeros.',
      conQuienNo: 'Si simplemente aceptas un trabajo nuevo como empleo completo, dices «take the job», no «take on the job» (a menos que enfatices el reto).'
    },
    porQue: '«Take» es agarrar y «on» es cargar sobre los propios hombros. Asumes una carga nueva sobre tu espalda, igual que ponerte una mochila más pesada.',
    contexto: [
      {
        titulo: 'Carga de trabajo',
        lineas: [
          { quien: 'A', texto: 'Did you volunteer to organize the conference too?' },
          { quien: 'B', texto: 'I think I [[took on]] too much this semester.' }
        ]
      },
      {
        titulo: 'Creciendo en el equipo',
        lineas: [
          { quien: 'A', texto: 'Are you ready for the coordinator role?' },
          { quien: 'B', texto: 'Yes, I am excited to [[take]] it [[on]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di que por ahora no puedes aceptar otro proyecto porque ya tienes suficiente carga.',
        estructura: 'I would love to help, but I cannot take on + tarea + right now because + motivo.',
        modelo: 'I would love to help, but I cannot take on another client right now because my week is packed.'
      },
      {
        consigna: 'Menciona un reto reciente que decidiste asumir y qué aprendiste.',
        estructura: 'Last + momento + I decided to take on + reto, + and it taught me + aprendizaje.',
        modelo: 'Last semester I decided to take on leading the study group, and it taught me how to organize people.'
      }
    ],
    relacionados: ['take-over', 'burn-out']
  },
  {
    id: 'hold-on',
    texto: 'hold on',
    significado: 'Esperar un momento / Agarrarse fuerte / Aguantar',
    particula: 'on',
    verbo: 'hold',
    tipo: 'intransitivo',
    tema: 'comunicación',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Súper común al teléfono o cuando alguien va saliendo.',
      situacion: 'Para pedirle a alguien que espere unos segundos, que se sujete en el transporte, o que no suelte una esperanza.',
      conQuienSi: 'Amigos, familia, colegas, llamadas.',
      conQuienNo: 'En un correo formal no pongas «Hold on»; en llamada con un cliente desconocido es más amable «Just a moment, please» o «Please hold».'
    },
    porQue: '«Hold» es sujetar y «on» es mantenerse pegado sin soltarse. En sentido literal te agarras del pasamanos; en conversación le pides al otro que «mantenga la línea» unos segundos sin colgar ni irse.',
    contexto: [
      {
        titulo: 'Buscando las llaves',
        lineas: [
          { quien: 'A', texto: 'Ready to go?' },
          { quien: 'B', texto: '[[Hold on]] a second, I left my umbrella by the sink.' }
        ]
      },
      {
        titulo: 'En el camión',
        lineas: [
          { quien: 'A', texto: 'Whoa, this driver takes turns fast!' },
          { quien: 'B', texto: '[[Hold on]] tight to the rail!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a alguien en llamada que te espere un momento mientras buscas un dato.',
        estructura: 'Hold on just a second while I + acción.',
        modelo: 'Hold on just a second while I open the invoice on my screen.'
      },
      {
        consigna: 'Detén a un amigo que ya iba a cerrar una compra para señalarle un detalle.',
        estructura: 'Hold on, did you check + detalle + before + acción?',
        modelo: 'Hold on, did you check the return policy before paying?'
      }
    ],
    relacionados: ['go-on', 'hold-back']
  },
  {
    id: 'catch-on',
    texto: 'catch on',
    significado: 'Ponerse de moda / Agarrar la onda',
    particula: 'on',
    verbo: 'catch',
    tipo: 'intransitivo',
    tema: 'vida diaria',
    nivel: 'C1',
    uso: {
      registro: 'Informal a neutro. Muy expresivo para tendencias y aprendizaje rápido.',
      situacion: 'Cuando una idea, palabra o producto se vuelve popular, o cuando alguien por fin capta un chiste o regla.',
      conQuienSi: 'Amigos, colegas, pláticas sobre cultura o tecnología.',
      conQuienNo: 'No lleva objeto directo cuando significa «entender»; si quieres mencionar qué entendiste, usa «catch on to» o cambia a «figure out».'
    },
    porQue: '«Catch» es atrapar al vuelo y «on» es prender o engancharse, como una chispa que prende en pasto seco y se extiende rápido, o alguien que atrapa la señal al vuelo.',
    contexto: [
      {
        titulo: 'Tendencia nueva',
        lineas: [
          { quien: 'A', texto: 'Everyone in the office is bringing reusable cups now.' },
          { quien: 'B', texto: 'Yeah, that idea [[caught on]] really fast.' }
        ]
      },
      {
        titulo: 'Aprendiendo un juego',
        lineas: [
          { quien: 'A', texto: 'Sorry, I keep forgetting the rules.' },
          { quien: 'B', texto: 'No worries, you will [[catch on]] after two hands.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Comenta sobre una moda, app o costumbre que pegó rápido entre la gente.',
        estructura: 'Idea/tendencia + caught on quickly because + razón.',
        modelo: 'Voice notes caught on quickly because people prefer talking over typing on the go.'
      },
      {
        consigna: 'Anima a alguien nuevo en un programa o deporte diciéndole que pronto le agarrará el modo.',
        estructura: 'It looks confusing today, but you will catch on + pronto.',
        modelo: 'It looks confusing today, but you will catch on before the end of the week.'
      }
    ],
    relacionados: ['pick-up', 'figure-out']
  },
  {
    id: 'focus-on',
    texto: 'focus on',
    significado: 'Enfocarse en / Concentrarse en',
    particula: 'on',
    verbo: 'focus',
    tipo: 'inseparable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a formal. Funciona igual en una charla casual que en un reporte ejecutivo.',
      situacion: 'Cuando diriges tu atención, tiempo o esfuerzo hacia un objetivo concreto y dejas lo demás a un lado.',
      conQuienSi: 'Con todo el mundo.',
      conQuienNo: 'Error clásico por calco del español: decir «focus in». En inglés siempre es «focus on».'
    },
    porQue: 'Como ajustar la lente de una cámara sobre un punto («on»): toda la luz y la atención caen exactamente encima de ese objeto y el fondo queda borroso.',
    contexto: [
      {
        titulo: 'Priorizando pendientes',
        lineas: [
          { quien: 'A', texto: 'Should we redesign the logo this week too?' },
          { quien: 'B', texto: 'Not yet, let us [[focus on]] finishing the website first.' }
        ]
      },
      {
        titulo: 'Estudiando con ruido',
        lineas: [
          { quien: 'A', texto: 'Why did you move to the quiet floor?' },
          { quien: 'B', texto: 'I could not [[focus on]] my reading with all the chatting downstairs.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di en qué habilidad o meta te estás concentrando este mes.',
        estructura: 'This month I want to focus on + sustantivo / verbo con -ing.',
        modelo: 'This month I want to focus on speaking more smoothly without stopping to translate.'
      },
      {
        consigna: 'Pídele a tu equipo concentrarse en un problema prioritario antes de discutir detalles menores.',
        estructura: 'Let us focus on + prioridad + before we worry about + detalle.',
        modelo: 'Let us focus on fixing the login bug before we worry about the button colors.'
      }
    ],
    relacionados: ['narrow-down', 'stick-with']
  },
  {
    id: 'put-off',
    texto: 'put off',
    significado: 'Posponer / Aplazar / Desanimar',
    particula: 'off',
    verbo: 'put',
    tipo: 'separable',
    tema: 'planes y tiempo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. La forma más natural de hablar de postergar algo.',
      situacion: 'Cuando aplazas una cita, una tarea incómoda o una junta para otro día (si le sigue un verbo, va en «-ing»: «put off going»). También significa quitar las ganas («that smell put me off»).',
      conQuienSi: 'Amigos, colegas, jefes, familia.',
      conQuienNo: 'En un comunicado institucional muy formal sobre un evento suele escribirse «postpone».'
    },
    porQue: '«Put» es poner y «off» es apartar del momento presente, empujarlo fuera del escritorio hacia después. Dejas la tarea fuera de tu agenda de hoy.',
    contexto: [
      {
        titulo: 'Cita pendiente',
        lineas: [
          { quien: 'A', texto: 'Did you finally go to the dentist?' },
          { quien: 'B', texto: 'No, I keep [[putting]] it [[off]], and I know I should not.' }
        ]
      },
      {
        titulo: 'Cambio de junta',
        lineas: [
          { quien: 'A', texto: 'Are we still meeting at three?' },
          { quien: 'B', texto: 'They [[put off]] the review until Thursday morning.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Confiesa una tarea que llevas días posponiendo y di cuándo la vas a hacer.',
        estructura: 'I have been putting off + sustantivo / verbo con -ing, + so I will do it + cuándo.',
        modelo: 'I have been putting off cleaning out my inbox, so I will do it tonight after dinner.'
      },
      {
        consigna: 'Propón mover una reunión para mañana porque falta información.',
        estructura: 'Can we put off + evento + until + día + so we have + motivo?',
        modelo: 'Can we put off the budget review until tomorrow so we have the final numbers?'
      }
    ],
    relacionados: ['call-off', 'speed-up']
  },
  {
    id: 'take-off',
    texto: 'take off',
    significado: 'Quitarse (ropa) / Despegar (avión o proyecto)',
    particula: 'off',
    verbo: 'take',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Indispensable en casa, aeropuertos y negocios.',
      situacion: 'Separable para quitarse ropa, zapatos o lentes; intransitivo cuando un avión despega o un negocio arranca con éxito; también «take a day off» para pedir el día libre.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'No uses «remove» para hablar de quitarte los tenis en casa: suena robótico. Usa «take off».'
    },
    porQue: '«Take» es tomar y «off» es despegar o separar de una superficie. Separar la chamarra de tu cuerpo, o que las llantas del avión se separen de la pista.',
    contexto: [
      {
        titulo: 'Llegando a casa',
        lineas: [
          { quien: 'A', texto: 'Welcome back! Make yourself at home.' },
          { quien: 'B', texto: 'Thanks, let me [[take]] my wet coat [[off]] first.' }
        ]
      },
      {
        titulo: 'En la sala de espera',
        lineas: [
          { quien: 'A', texto: 'Did they announce boarding yet?' },
          { quien: 'B', texto: 'Yes, we [[take off]] in forty minutes.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a tus invitados que pasen y se quiten la chamarra o los zapatos si gustan.',
        estructura: 'Come on in and take off + prenda + if you want.',
        modelo: 'Come on in and take off your shoes by the door if you want to get comfortable.'
      },
      {
        consigna: 'Cuenta a qué hora despega tu vuelo o qué día te vas a tomar libre.',
        estructura: 'My flight takes off at / I am taking + tiempo + off + cuándo.',
        modelo: 'I am taking Friday off so I can travel to visit my parents.'
      }
    ],
    relacionados: ['put-on', 'drop-off']
  },
  {
    id: 'turn-off',
    texto: 'turn off',
    significado: 'Apagar (un aparato o luz) / Cerrar la llave',
    particula: 'off',
    verbo: 'turn',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. El verbo diario para apagar todo tipo de equipo.',
      situacion: 'Al salir de un cuarto, apagar la estufa, cerrar el agua o silenciar notificaciones.',
      conQuienSi: 'Familia, roomies, colegas, en cualquier entorno.',
      conQuienNo: 'No digas «close the light» ni «close the TV» (error común por interferencia): siempre «turn off».'
    },
    porQue: 'Lo opuesto de «turn on»: giras el interruptor hacia la posición de corte («off») para desconectar la corriente o el flujo.',
    contexto: [
      {
        titulo: 'Saliendo del departamento',
        lineas: [
          { quien: 'A', texto: 'Did you [[turn off]] the stove?' },
          { quien: 'B', texto: 'Wait, let me double-check—yes, I [[turned]] it [[off]].' }
        ]
      },
      {
        titulo: 'En el cine',
        lineas: [
          { quien: 'A', texto: 'The previews are starting.' },
          { quien: 'B', texto: 'Right, let me [[turn]] my phone [[off]] before the movie begins.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Recuérdale a alguien apagar la luz o cerrar la llave antes de salir.',
        estructura: 'Do not forget to turn off + objeto + before + acción.',
        modelo: 'Do not forget to turn off the air conditioner before you leave for work.'
      },
      {
        consigna: 'Explica qué notificaciones o distracciones apagas cuando necesitas estudiar.',
        estructura: 'When I need to concentrate, I turn off + distracción.',
        modelo: 'When I need to concentrate, I turn off all group chat notifications on my phone.'
      }
    ],
    relacionados: ['turn-on', 'shut-down']
  },

  {
    id: 'call-off',
    texto: 'call off',
    significado: 'Cancelar (un evento, junta o búsqueda)',
    particula: 'off',
    verbo: 'call',
    tipo: 'separable',
    tema: 'planes y tiempo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado para eventos, partidos, bodas, vuelos o juntas canceladas de plano.',
      situacion: 'Cuando un plan ya no se pospone para después, sino que se cancela por completo.',
      conQuienSi: 'Amigos, colegas, organizadores, noticias.',
      conQuienNo: 'Si solo lo mueves de día usa «put off» o «reschedule»; «call off» es cancelación definitiva.'
    },
    porQue: 'Viene de llamar de regreso a los participantes o perros de caza con un silbato («call») para sacarlos del campo («off») y detener la actividad por completo.',
    contexto: [
      {
        titulo: 'Tormenta de tarde',
        lineas: [
          { quien: 'A', texto: 'Are we still playing soccer at six?' },
          { quien: 'B', texto: 'No, the field is flooded, so they [[called]] the match [[off]].' }
        ]
      },
      {
        titulo: 'Sin quórum',
        lineas: [
          { quien: 'A', texto: 'Why is the conference room empty?' },
          { quien: 'B', texto: 'Half the team is out sick, so Sofia [[called off]] the meeting.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Avisa a tu equipo que se canceló una salida o junta por mal clima o falta de gente.',
        estructura: 'We had to call off + evento + because + motivo.',
        modelo: 'We had to call off the picnic because a heavy storm rolled in.'
      },
      {
        consigna: 'Pregunta si todavía sigue en pie un evento que podría cancelarse.',
        estructura: 'Did they call off + evento, + or is it still happening?',
        modelo: 'Did they call off the outdoor concert, or is it still happening tonight?'
      }
    ],
    relacionados: ['put-off', 'fall-through']
  },
  {
    id: 'drop-off',
    texto: 'drop off',
    significado: 'Pasar a dejar (a alguien o algo) / Quedarse dormido',
    particula: 'off',
    verbo: 'drop',
    tipo: 'separable',
    tema: 'viajes y movimiento',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Súper útil para recados y traslados en coche.',
      situacion: 'Cuando dejas a alguien en su casa, entregas un paquete en recepción, o cuando cae el sueño sentado («drop off» intransitivo).',
      conQuienSi: 'Familia, amigos, mensajería, colegas.',
      conQuienNo: 'Si alguien se bajó del coche por su cuenta sin que lo llevaras de paso, usa «get out».'
    },
    porQue: '«Drop» es soltar y «off» es dejar fuera de tu vehículo o ruta y seguir tu camino. Como un paquete o pasajero que dejas en la banqueta («off» del coche) antes de seguir adelante.',
    contexto: [
      {
        titulo: 'Devolviendo algo prestado',
        lineas: [
          { quien: 'A', texto: 'Do you still need my charger?' },
          { quien: 'B', texto: 'No, thanks! I can [[drop]] it [[off]] at your office on my way home.' }
        ]
      },
      {
        titulo: 'Compartiendo viaje',
        lineas: [
          { quien: 'A', texto: 'Could you [[drop]] me [[off]] by the metro entrance?' },
          { quien: 'B', texto: 'Sure, right after this red light.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ofrécete a pasar a dejar un libro, comida o paquete en casa de un amigo.',
        estructura: 'I am passing by your area later; I can drop off + objeto + around + hora.',
        modelo: 'I am passing by your area later; I can drop off the spare keys around five.'
      },
      {
        consigna: 'Pídele a alguien que te deje cerca de una parada o esquina de camino.',
        estructura: 'Would it be okay if you dropped me off at + lugar?',
        modelo: 'Would it be okay if you dropped me off at the corner of the library?'
      }
    ],
    relacionados: ['pick-up', 'drop-in']
  },
  {
    id: 'pay-off',
    texto: 'pay off',
    significado: 'Valer la pena / Dar frutos / Liquidar una deuda',
    particula: 'off',
    verbo: 'pay',
    tipo: 'intransitivo',
    tema: 'dinero y compras',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado para celebrar que un esfuerzo largo funcionó, o (separable) para terminar de pagar un préstamo.',
      situacion: 'Cuando meses de práctica por fin rinden resultado, o cuando saldas por completo una tarjeta o deuda.',
      conQuienSi: 'Amigos, colegas, mentores, bancos.',
      conQuienNo: 'No es lo mismo que «pay back»: «pay back» es devolverle dinero a una persona; «pay off» es liquidar una deuda completa o cosechar frutos.'
    },
    porQue: '«Pay» es pagar y «off» es quedar en ceros o cerrar la cuenta. Cuando un esfuerzo «pays off», todo el tiempo invertido por fin te devuelve su pago y salda el sacrificio.',
    contexto: [
      {
        titulo: 'Resultado de un examen',
        lineas: [
          { quien: 'A', texto: 'You passed the certification on the first try!' },
          { quien: 'B', texto: 'All those early mornings finally [[paid off]].' }
        ]
      },
      {
        titulo: 'Finanzas personales',
        lineas: [
          { quien: 'A', texto: 'How does it feel to be debt-free?' },
          { quien: 'B', texto: 'Amazing—[[paying]] that loan [[off]] took three years.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta de un esfuerzo largo que al final rindió frutos.',
        estructura: 'Practicing / Working on + actividad + really paid off when + resultado.',
        modelo: 'Practicing my presentation out loud really paid off when the Q&A started.'
      },
      {
        consigna: 'Habla de una meta financiera o deuda que planeas terminar de pagar.',
        estructura: 'My goal this year is to pay off + deuda + before + fecha.',
        modelo: 'My goal this year is to pay off my laptop before December.'
      }
    ],
    relacionados: ['pay-back', 'work-out']
  },
  {
    id: 'show-off',
    texto: 'show off',
    significado: 'Presumir / Lucirse',
    particula: 'off',
    verbo: 'show',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Casi siempre tiene tono crítico si alguien presume, aunque puede ser juguetón.',
      situacion: 'Cuando alguien hace alarde de su coche, conocimientos o habilidades para impresionar (también separable: «show off his new guitar»).',
      conQuienSi: 'Amigos, familia, plática casual.',
      conQuienNo: 'En un currículum o carta laboral no digas «I want to show off my skills»; usa «demonstrate» o «showcase».'
    },
    porQue: '«Show» es mostrar y «off» es exhibir afuera hacia el público, sacando el trofeo de la vitrina para que todos lo miren. Si presumes sin parar, pasas de mostrar algo útil a exhibirte de más.',
    contexto: [
      {
        titulo: 'En la cancha',
        lineas: [
          { quien: 'A', texto: 'Why did he try that fancy kick instead of passing?' },
          { quien: 'B', texto: 'He was just trying to [[show off]] in front of the crowd.' }
        ]
      },
      {
        titulo: 'Estrenando algo',
        lineas: [
          { quien: 'A', texto: 'Nice camera! Ready to [[show]] it [[off]] on the trip?' },
          { quien: 'B', texto: 'Haha, I just hope I take decent photos with it.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Describe a alguien (sin ser grosero) que le gusta lucir una habilidad o posesión.',
        estructura: 'Persona + loves to show off + habilidad/objeto + whenever + situación.',
        modelo: 'My uncle loves to show off his grilling skills whenever the family visits.'
      },
      {
        consigna: 'Comenta sobre un proyecto o platillo del que te sientes orgulloso y quieres presumir.',
        estructura: 'I worked hard on + cosa, + so I am excited to show it off at + lugar/evento.',
        modelo: 'I worked hard on my ceramic mug, so I am excited to show it off at the fair.'
      }
    ],
    relacionados: ['stand-out', 'show-up']
  },
  {
    id: 'cut-off',
    texto: 'cut off',
    significado: 'Cortar (una llamada, el paso o el suministro)',
    particula: 'off',
    verbo: 'cut',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy común al teléfono, en el tráfico y con servicios de luz o internet.',
      situacion: 'Cuando se cae una llamada, alguien te cierra el paso manejando, interrumpes a alguien al hablar, o cortan la luz por falta de pago.',
      conQuienSi: 'Cualquier persona en llamada, tráfico o trabajo.',
      conQuienNo: 'Si hablas de reducir gastos o azúcar, usa «cut down on» o «cut back on», no «cut off» (salvo que cortes algo al 100%).'
    },
    porQue: '«Cut» es cortar y «off» es separar un tramo de otro de tajo. La línea telefónica, el carril del coche o el cable de corriente quedan tajados en seco.',
    contexto: [
      {
        titulo: 'Mala señal',
        lineas: [
          { quien: 'A', texto: 'Sorry, we got [[cut off]] right when you entered the tunnel.' },
          { quien: 'B', texto: 'Yeah, the reception drops there every single time.' }
        ]
      },
      {
        titulo: 'Manejando en avenida',
        lineas: [
          { quien: 'A', texto: 'Whoa, did you see that white van?' },
          { quien: 'B', texto: 'Yeah, it totally [[cut]] us [[off]] without using a blinker.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Devuelve la llamada o manda un mensaje explicando que se cortó la comunicación.',
        estructura: 'Sorry we got cut off! I was saying that + idea.',
        modelo: 'Sorry we got cut off! I was saying that we can meet at four instead of three.'
      },
      {
        consigna: 'Cuenta una situación molesta donde alguien te interrumpió o se te cerró en el tráfico.',
        estructura: 'Persona/vehículo + cut me off while I was + verbo con -ing.',
        modelo: 'A delivery scooter cut me off while I was turning onto the main street.'
      }
    ],
    relacionados: ['call-back', 'cut-down-on']
  },
  {
    id: 'kick-off',
    texto: 'kick off',
    significado: 'Arrancar / Dar inicio a',
    particula: 'off',
    verbo: 'kick',
    tipo: 'separable',
    tema: 'planes y tiempo',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muy popular en juntas, eventos, festivales y deportes.',
      situacion: 'Para marcar el arranque energético de un proyecto, conferencia, gira o partido.',
      conQuienSi: 'Equipos de trabajo, presentadores, amigos organizando eventos.',
      conQuienNo: 'En un documento jurídico solemne usa «commence» o «initiate».'
    },
    porQue: 'Viene del futbol: la patada inicial («kick off») que saca el balón del centro y separa («off») el juego del calentamiento previo. De la cancha saltó a las juntas y proyectos.',
    contexto: [
      {
        titulo: 'Inicio de conferencia',
        lineas: [
          { quien: 'A', texto: 'What time does the workshop [[kick off]]?' },
          { quien: 'B', texto: 'At nine sharp, with coffee outside from eight thirty.' }
        ]
      },
      {
        titulo: 'Arrancando un proyecto',
        lineas: [
          { quien: 'A', texto: "Let us [[kick]] the meeting [[off]] by checking last week's numbers." },
          { quien: 'B', texto: 'Sounds good, pulling up the chart now.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Abre una reunión de equipo proponiendo con qué punto empezar.',
        estructura: 'Let us kick off + reunión/día + by + verbo con -ing.',
        modelo: 'Let us kick off the weekly sync by celebrating the new release.'
      },
      {
        consigna: 'Anuncia cuándo arranca un curso, festival o temporada que esperas.',
        estructura: 'Evento + kicks off on + fecha + at + lugar.',
        modelo: 'The neighborhood film festival kicks off on Friday evening at the cultural center.'
      }
    ],
    relacionados: ['set-up', 'look-forward-to']
  },
  {
    id: 'log-off',
    texto: 'log off',
    significado: 'Cerrar sesión / Desconectarse',
    particula: 'off',
    verbo: 'log',
    tipo: 'intransitivo',
    tema: 'trabajo y estudio',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Cotidiano en trabajo remoto, sistemas y videojuegos.',
      situacion: 'Cuando sales de tu cuenta en una computadora compartida o cuando terminas tu jornada laboral y apagas todo.',
      conQuienSi: 'Colegas, soporte técnico, compañeros de equipo.',
      conQuienNo: 'También se usa «log out» casi igual; «log off» suena mucho a «desconectarse por hoy» al terminar el día.'
    },
    porQue: '«Log» era el libro de registro donde apuntabas tu entrada a bordo; «off» es borrar o salir de esa bitácora digital para quedar fuera del sistema.',
    contexto: [
      {
        titulo: 'Computadora de la biblioteca',
        lineas: [
          { quien: 'A', texto: 'Did you [[log off]] from your email on the lab PC?' },
          { quien: 'B', texto: 'Oh no, thanks for reminding me—let me check remotely.' }
        ]
      },
      {
        titulo: 'Fin de jornada',
        lineas: [
          { quien: 'A', texto: 'Are you still online? It is past seven.' },
          { quien: 'B', texto: 'I am [[logging off]] right now, see you tomorrow!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Avísale a tu equipo en el chat que ya te desconectas por hoy.',
        estructura: 'I am logging off for the day; + qué queda pendiente para mañana.',
        modelo: 'I am logging off for the day; I will review the pull request first thing tomorrow.'
      },
      {
        consigna: 'Recuérdale a alguien cerrar sesión en una computadora pública o prestada.',
        estructura: 'Always log off from + cuenta + when you use + dispositivo.',
        modelo: 'Always log off from your bank account when you use a shared computer.'
      }
    ],
    relacionados: ['shut-down', 'turn-off']
  },
  {
    id: 'rip-off',
    texto: 'rip off',
    significado: 'Estafar / Cobrar de más / Plagiar',
    particula: 'off',
    verbo: 'rip',
    tipo: 'separable',
    tema: 'dinero y compras',
    nivel: 'B2',
    uso: {
      registro: 'Informal. Muy común en reseñas, mercados y quejas entre amigos.',
      situacion: 'Cuando te cobran un precio absurdo por algo malo o cuando alguien copia descaradamente una idea ajena.',
      conQuienSi: 'Amigos, familia, reseñas informales.',
      conQuienNo: 'En una reclamación oficial bancaria o legal usa «overcharge» o «defraud»; «rip off» es coloquial.'
    },
    porQue: '«Rip» es arrancar de un tirón violento y «off» es dejarte sin lo que traías encima. Se siente como si alguien te arrancara la cartera o la etiqueta de precio de un jalón.',
    contexto: [
      {
        titulo: 'Cuenta exagerada',
        lineas: [
          { quien: 'A', texto: 'How much did they charge for two coffees and a pastry?' },
          { quien: 'B', texto: 'Four hundred pesos! They totally [[ripped]] us [[off]].' }
        ]
      },
      {
        titulo: 'En un mercado turístico',
        lineas: [
          { quien: 'A', texto: 'Should I buy sunglasses from that stand near the dock?' },
          { quien: 'B', texto: 'Check prices first so they do not [[rip]] you [[off]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a un amigo sobre un servicio o compra donde sentiste que te cobraron de más.',
        estructura: 'I felt like they ripped me off at + lugar + because + precio/calidad.',
        modelo: 'I felt like they ripped me off at the airport shop because a bottle of water cost six dollars.'
      },
      {
        consigna: 'Advierte a un viajero que compare precios antes de pagar un taxi o tour.',
        estructura: 'Ask for the fare upfront so nobody rips you off + situación.',
        modelo: 'Ask for the fare upfront so nobody rips you off outside the stadium.'
      }
    ],
    relacionados: ['pay-back', 'give-back']
  },
  {
    id: 'wear-off',
    texto: 'wear off',
    significado: 'Pasarse el efecto / Desvanecerse poco a poco',
    particula: 'off',
    verbo: 'wear',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'C1',
    uso: {
      registro: 'Neutro. Preciso y natural para medicamentos, café, emoción o novedad.',
      situacion: 'Cuando un analgésico, la anestesia, la cafeína o el entusiasmo inicial va bajando de intensidad hasta desaparecer.',
      conQuienSi: 'Médicos, dentistas, amigos, colegas.',
      conQuienNo: 'Si hablas de ropa que se desgasta por el uso hasta romperse, eso es «wear out», no «wear off».'
    },
    porQue: '«Wear» es desgastar por roce y «off» es desprenderse capa por capa hasta que no queda nada. Una sensación o sustancia va perdiendo fuerza gradualmente hasta desaparecer.',
    contexto: [
      {
        titulo: 'Saliendo del dentista',
        lineas: [
          { quien: 'A', texto: 'Can you talk okay?' },
          { quien: 'B', texto: 'Barely, waiting for the numbing shot to [[wear off]].' }
        ]
      },
      {
        titulo: 'Después del almuerzo',
        lineas: [
          { quien: 'A', texto: 'Why are you yawning so much?' },
          { quien: 'B', texto: 'My morning coffee just [[wore off]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué pasa cuando se te acaba el efecto del café o de una medicina.',
        estructura: 'Once + sustancia + wears off, + consecuencia.',
        modelo: 'Once the painkiller wears off, my knee starts aching again.'
      },
      {
        consigna: 'Reflexiona sobre cómo la emoción inicial de un gadget o trabajo nuevo cambia con el tiempo.',
        estructura: 'When the novelty of + cosa + wears off, + realidad.',
        modelo: 'When the novelty of a new phone wears off, it feels just like your old one.'
      }
    ],
    relacionados: ['fade-away', 'calm-down']
  },
  {
    id: 'get-over',
    texto: 'get over',
    significado: 'Superar (una enfermedad, ruptura o susto)',
    particula: 'over',
    verbo: 'get',
    tipo: 'inseparable',
    tema: 'salud y ánimo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy usado tanto para gripes como para golpes emocionales.',
      situacion: 'Cuando dejas atrás un resfriado, una decepción, el miedo a hablar en público o una sorpresa grande («I cannot get over how fast...»).',
      conQuienSi: 'Amigos, familia, médicos, compañeros.',
      conQuienNo: 'Nunca lo separes: siempre «get over it», jamás «get it over» (eso cambia a «terminar algo pesado de una vez» si es «get it over with»).'
    },
    porQue: '«Over» dibuja un arco por encima de un obstáculo, como saltar una barda. Estabas atrapado frente a una gripa o una tristeza y logras pasar por encima para dejarla atrás.',
    contexto: [
      {
        titulo: 'Volviendo a clases',
        lineas: [
          { quien: 'A', texto: 'Glad to see you back! Feeling better?' },
          { quien: 'B', texto: 'Mostly, it took me a full week to [[get over]] that flu.' }
        ]
      },
      {
        titulo: 'Miedo escénico',
        lineas: [
          { quien: 'A', texto: 'You looked super calm on stage.' },
          { quien: 'B', texto: 'Thanks, I finally [[got over]] my nervousness after the first slide.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cuánto tiempo te tomó recuperarte de una gripa o resfriado reciente.',
        estructura: 'It took me + tiempo + to get over + enfermedad.',
        modelo: 'It took me almost ten days to get over that winter cold.'
      },
      {
        consigna: 'Expresa asombro por algo increíble usando «cannot get over».',
        estructura: 'I still cannot get over how + adjetivo + sustantivo + verbo.',
        modelo: 'I still cannot get over how cheap the train tickets were.'
      }
    ],
    relacionados: ['pull-through', 'calm-down']
  },
  {
    id: 'go-over',
    texto: 'go over',
    significado: 'Repasar / Revisar con detalle',
    particula: 'over',
    verbo: 'go',
    tipo: 'inseparable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Clásico en aulas, ensayos, juntas y preparación de exámenes.',
      situacion: 'Cuando repasas apuntes, revisas punto por punto un contrato o practicas una presentación antes de darla.',
      conQuienSi: 'Profesores, tutores, colegas, compañeros de equipo.',
      conQuienNo: 'No lo separes: se dice «go over the notes», nunca «go the notes over».'
    },
    porQue: '«Go» es ir y «over» es recorrer toda la superficie de arriba a abajo otra vez. Pasas la vista de principio a fin por encima del texto para no dejar ningún cabo suelto.',
    contexto: [
      {
        titulo: 'Antes de exponer',
        lineas: [
          { quien: 'A', texto: 'Do you have ten minutes to [[go over]] the slides together?' },
          { quien: 'B', texto: 'Sure, let us check the transitions right now.' }
        ]
      },
      {
        titulo: 'Tutoría escolar',
        lineas: [
          { quien: 'A', texto: 'I keep getting question four wrong.' },
          { quien: 'B', texto: 'Bring your notebook and we will [[go over]] it step by step.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a un compañero o profesor repasar juntos un tema difícil.',
        estructura: 'Could we go over + tema/documento + before + evento?',
        modelo: 'Could we go over the irregular verbs once more before the quiz?'
      },
      {
        consigna: 'Cuenta qué acostumbras revisar antes de enviar un correo o tarea importante.',
        estructura: 'Before I submit anything, I always go over + objeto + to check for + detalle.',
        modelo: 'Before I submit anything, I always go over the numbers twice to check for typos.'
      }
    ],
    relacionados: ['look-over', 'look-through']
  },
  {
    id: 'look-over',
    texto: 'look over',
    significado: 'Darle una revisada rápida a algo',
    particula: 'over',
    verbo: 'look',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Más ligero y visual que «go over».',
      situacion: 'Cuando le pides a alguien que le eche un ojo rápido a tu texto, currículum o propuesta antes de mandarlo.',
      conQuienSi: 'Amigos, colegas, profesores, asesores.',
      conQuienNo: 'Cuidado con «overlook» (junto y al revés): significa pasar por alto un error sin verlo, justo lo contrario de «look over».'
    },
    porQue: '«Look» es mirar y «over» es barrer con la vista de lado a lado de la hoja. Es una lectura rápida por encima para detectar si algo brinca a la vista.',
    contexto: [
      {
        titulo: 'Pidendo un favor',
        lineas: [
          { quien: 'A', texto: 'Could you [[look]] my cover letter [[over]] before I apply?' },
          { quien: 'B', texto: 'Of course, email it to me and I will read it after lunch.' }
        ]
      },
      {
        titulo: 'Firmando contrato',
        lineas: [
          { quien: 'A', texto: 'Here are the lease pages.' },
          { quien: 'B', texto: 'Thanks, let me [[look over]] the deposit clause first.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a un amigo que le dé una revisada a tu texto en inglés antes de enviarlo.',
        estructura: 'Do you have a minute to look over + texto + and tell me if + duda?',
        modelo: 'Do you have a minute to look over this email and tell me if the tone sounds polite?'
      },
      {
        consigna: 'Di qué documento revisaste con calma antes de aceptar un compromiso.',
        estructura: 'I looked over + documento + carefully before + decisión.',
        modelo: 'I looked over the gym contract carefully before signing up for the annual plan.'
      }
    ],
    relacionados: ['go-over', 'check-out']
  },
  {
    id: 'take-over',
    texto: 'take over',
    significado: 'Tomar el control / Relevar a alguien',
    particula: 'over',
    verbo: 'take',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Común en turnos de trabajo, conducción, empresas y proyectos.',
      situacion: 'Cuando sustituyes a alguien al volante o en un puesto, o cuando una empresa compra a otra.',
      conQuienSi: 'Colegas, jefes, amigos en carretera.',
      conQuienNo: 'Si solo cubres a alguien un día por enfermedad sin asumir el mando permanente, suele quedar mejor «fill in for».'
    },
    porQue: '«Take» es agarrar y «over» es pasar la batuta por encima de quien estaba antes para quedar tú encima del timón o la operación.',
    contexto: [
      {
        titulo: 'Viaje largo en carretera',
        lineas: [
          { quien: 'A', texto: 'You have been driving for four hours straight.' },
          { quien: 'B', texto: 'Yeah, my eyes are tired—want to [[take over]] at the next gas station?' }
        ]
      },
      {
        titulo: 'Cambio de gerencia',
        lineas: [
          { quien: 'A', texto: 'Who is running the bakery now?' },
          { quien: 'B', texto: 'His daughter [[took]] it [[over]] when he retired in May.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ofrécete a relevar a un compañero que lleva rato haciendo una tarea pesada o manejando.',
        estructura: 'You look tired; let me take over + tarea + for a bit.',
        modelo: 'You look tired; let me take over the grill for a bit while you grab a drink.'
      },
      {
        consigna: 'Cuenta quién se quedó a cargo de un proyecto cuando el líder anterior salió.',
        estructura: 'When + persona + left, + otra persona + took over + responsabilidad.',
        modelo: 'When our team lead moved abroad, Elena took over the weekly client calls.'
      }
    ],
    relacionados: ['hand-over', 'step-in']
  },
  {
    id: 'talk-over',
    texto: 'talk over',
    significado: 'Platicar algo a fondo antes de decidir',
    particula: 'over',
    verbo: 'talk',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Cálido y colaborativo para parejas, familias o socios.',
      situacion: 'Cuando un asunto importante necesita conversación tranquila entre dos o más personas antes de tomar una decisión.',
      conQuienSi: 'Pareja, familia, amigos, socios.',
      conQuienNo: 'Cuidado con «talk over someone» (inseparable): significa hablar encima de la voz de alguien interrumpiéndolo. «Talk something over» es dialogarlo.'
    },
    porQue: '«Talk» es hablar y «over» es dar vueltas al tema por todos lados sobre la mesa hasta haberlo cubierto por completo entre todos.',
    contexto: [
      {
        titulo: 'Oferta en otra ciudad',
        lineas: [
          { quien: 'A', texto: 'Are you taking the job in León?' },
          { quien: 'B', texto: 'I want to [[talk]] it [[over]] with my family tonight first.' }
        ]
      },
      {
        titulo: 'Planeando gastos',
        lineas: [
          { quien: 'A', texto: 'Should we book the flights right now?' },
          { quien: 'B', texto: 'Let us [[talk over]] the budget at lunch and decide together.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Dile a alguien que necesitas platicar una decisión importante con tu familia o equipo antes de responder.',
        estructura: 'Thanks for the offer; let me talk it over with + persona + and get back to you.',
        modelo: 'Thanks for the offer; let me talk it over with my business partner and get back to you tomorrow.'
      },
      {
        consigna: 'Propón sentarse a platicar un desacuerdo con calma.',
        estructura: 'Instead of texting about this, let us meet and talk over + tema.',
        modelo: 'Instead of texting about this, let us meet for coffee and talk over the schedule.'
      }
    ],
    relacionados: ['think-over', 'make-up']
  },
  {
    id: 'think-over',
    texto: 'think over',
    significado: 'Pensar bien algo / Darle vueltas',
    particula: 'over',
    verbo: 'think',
    tipo: 'separable',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy útil para ganar tiempo sin decir que no de inmediato.',
      situacion: 'Cuando te ofrecen algo (un cambio, una compra cara, un trato) y pides tiempo para evaluarlo con calma.',
      conQuienSi: 'Jefes, vendedores, amigos, familia.',
      conQuienNo: 'En un contrato legal no pongas «I will think it over»; ahí se dice «consider the terms».'
    },
    porQue: '«Think» es pensar y «over» es darle la vuelta mental al asunto como quien examina una piedra por todas sus caras antes de decidir.',
    contexto: [
      {
        titulo: 'Pidiendo tiempo',
        lineas: [
          { quien: 'A', texto: 'So, do you want to join the weekend course?' },
          { quien: 'B', texto: 'It sounds great, let me [[think]] it [[over]] tonight and text you tomorrow.' }
        ]
      },
      {
        titulo: 'Compra grande',
        lineas: [
          { quien: 'A', texto: 'Why did you walk out without the jacket?' },
          { quien: 'B', texto: 'It was pricey, so I wanted to [[think]] it [[over]] instead of impulse-buying.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pide uno o dos días para pensar bien una propuesta antes de dar el sí.',
        estructura: 'I appreciate the invitation; can I think it over until + momento?',
        modelo: 'I appreciate the opportunity; can I think it over until Monday morning?'
      },
      {
        consigna: 'Cuenta una decisión que pensaste con calma y por qué valió la pena esperar.',
        estructura: 'After thinking over + decisión + for + tiempo, + I realized + conclusión.',
        modelo: 'After thinking over the apartment lease for two days, I realized the commute was too long.'
      }
    ],
    relacionados: ['talk-over', 'turn-down']
  },
  {
    id: 'hand-over',
    texto: 'hand over',
    significado: 'Entregar / Ceder el mando o un objeto',
    particula: 'over',
    verbo: 'hand',
    tipo: 'separable',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Puede ser amigable (pasar el control de un proyecto) o firme (entregar documentos, llaves o dinero).',
      situacion: 'Cuando traspasas físicamente algo de tu mano a la de otro, o cuando entregas la responsabilidad de un proyecto al salir.',
      conQuienSi: 'Colegas, guardias, aduanas, amigos.',
      conQuienNo: 'Para entregar tarea al maestro sigue siendo más natural «hand in».'
    },
    porQue: '«Hand» es dar con la mano y «over» dibuja el traspaso de un lado a otro, cruzando de tus manos a las de otra persona.',
    contexto: [
      {
        titulo: 'Antes de vacaciones',
        lineas: [
          { quien: 'A', texto: 'Are you ready for your trip?' },
          { quien: 'B', texto: 'Almost, I just need to [[hand over]] the client files to Mateo.' }
        ]
      },
      {
        titulo: 'En recepción',
        lineas: [
          { quien: 'A', texto: 'Please [[hand]] your visitor badge [[over]] before exiting.' },
          { quien: 'B', texto: 'Here you go, thanks.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué archivos o llaves tienes que entregar antes de irte de vacaciones o cambiar de puesto.',
        estructura: 'Before I leave on + día, + I need to hand over + objeto/proyecto + to + persona.',
        modelo: 'Before I leave on Friday, I need to hand over the lab keys and password sheet to Carla.'
      },
      {
        consigna: 'Pide amablemente que te pasen el control de una pantalla o documento.',
        estructura: 'Whenever you are ready, hand over + cosa + so I can + acción.',
        modelo: 'Whenever you are ready, hand over the host role so I can share my screen.'
      }
    ],
    relacionados: ['take-over', 'hand-in']
  },
  {
    id: 'sleep-over',
    texto: 'sleep over',
    significado: 'Quedarse a dormir en casa de alguien',
    particula: 'over',
    verbo: 'sleep',
    tipo: 'intransitivo',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Común entre amigos, familia y niños («a sleepover» es una pijamada).',
      situacion: 'Cuando alguien se queda a pasar la noche en tu casa porque ya es tarde o porque organizaron plan.',
      conQuienSi: 'Amigos, primos, pareja, padres de amigos.',
      conQuienNo: 'En un hotel se dice «stay overnight» o simplemente «stay»; «sleep over» es en casa de alguien.'
    },
    porQue: '«Sleep» es dormir y «over» indica pasar toda la noche de un día al siguiente («overnight») bajo otro techo.',
    contexto: [
      {
        titulo: 'Terminando tarde',
        lineas: [
          { quien: 'A', texto: 'It is one a.m. and there are no buses running.' },
          { quien: 'B', texto: 'You can [[sleep over]] on the sofa bed if you want.' }
        ]
      },
      {
        titulo: 'Plan de fin de semana',
        lineas: [
          { quien: 'A', texto: 'Is Lucía coming to the birthday dinner?' },
          { quien: 'B', texto: 'Yes, and she is [[sleeping over]] so we can make pancakes tomorrow.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Invita a un amigo a quedarse a dormir en tu casa porque la fiesta o película acabó tarde.',
        estructura: 'It is too late to drive back; why do you not sleep over + detalle?',
        modelo: 'It is too late to take the bus back; why do you not sleep over in the guest room?'
      },
      {
        consigna: 'Cuenta una vez que te quedaste a dormir en casa de un familiar o amigo.',
        estructura: 'Last + momento + I slept over at + casa de alguien + because + razón.',
        modelo: "Last Saturday I slept over at my cousin's house because we stayed up playing cards."
      }
    ],
    relacionados: ['wake-up', 'drop-in']
  },
  {
    id: 'come-back',
    texto: 'come back',
    significado: 'Regresar / Volver (hacia acá)',
    particula: 'back',
    verbo: 'come',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Fundamental para distinguir dirección en inglés.',
      situacion: 'Cuando alguien vuelve hacia el lugar donde está el hablante (o donde estaban ambos), o cuando regresa una moda o síntoma.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'Ojo con la dirección: «come back» es volver hacia acá; «go back» es volver hacia allá (donde ya no estás).'
    },
    porQue: '«Come» siempre apunta hacia donde estás tú o tu interlocutor, y «back» marca el camino de regreso al punto de origen.',
    contexto: [
      {
        titulo: 'Saliendo por comida',
        lineas: [
          { quien: 'A', texto: 'What time will you [[come back]]?' },
          { quien: 'B', texto: 'Around eight, I will bring dinner.' }
        ]
      },
      {
        titulo: 'Regreso de vacaciones',
        lineas: [
          { quien: 'A', texto: 'Did you miss home while you were in Canada?' },
          { quien: 'B', texto: 'A little, honestly I was happy to [[come back]] to warm weather.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregunta a un compañero cuándo vuelve de su viaje o descanso.',
        estructura: 'When do you come back from + lugar/evento?',
        modelo: 'When do you come back from your trip to Oaxaca?'
      },
      {
        consigna: 'Dile a alguien que ahorita regresas mientras vas rápido por algo.',
        estructura: 'Wait here, I will come right back with + objeto.',
        modelo: 'Wait here at the table, I will come right back with two glasses of water.'
      }
    ],
    relacionados: ['get-back', 'give-back']
  },
  {
    id: 'get-back',
    texto: 'get back',
    significado: 'Regresar / Llegar de vuelta',
    particula: 'back',
    verbo: 'get',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'A2',
    uso: {
      registro: 'Informal a neutro. Súper frecuente en mensajes y plática diaria.',
      situacion: 'Para preguntar o contar a qué hora llegaste de regreso a tu casa o ciudad (si añades «to someone», significa responderle un mensaje o llamada después).',
      conQuienSi: 'Familia, amigos, colegas.',
      conQuienNo: 'Si devuelves un objeto prestado y pones el objeto en medio («get my book back»), significa recuperar algo que prestaste, no regresar.'
    },
    porQue: '«Get» aquí expresa llegar o alcanzar un punto, y «back» indica el punto de partida (tu casa, tu escritorio). Es llegar de vuelta tras haber salido.',
    contexto: [
      {
        titulo: 'Después de un concierto',
        lineas: [
          { quien: 'A', texto: 'What time did you [[get back]] last night?' },
          { quien: 'B', texto: 'Past one in the morning, traffic outside the venue was wild.' }
        ]
      },
      {
        titulo: 'Mensaje pendiente',
        lineas: [
          { quien: 'A', texto: 'Did HR reply yet?' },
          { quien: 'B', texto: 'Not yet, they said they would [[get back]] to me by Friday.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a alguien a qué hora regresaste ayer de un viaje o salida.',
        estructura: 'We got back home around + hora + and + qué hiciste.',
        modelo: 'We got back home around ten and heated up some soup.'
      },
      {
        consigna: 'Promete responder un correo o duda en cuanto tengas el dato.',
        estructura: 'Let me check with + persona + and I will get back to you + cuándo.',
        modelo: 'Let me check with my team and I will get back to you this afternoon.'
      }
    ],
    relacionados: ['come-back', 'call-back']
  },
  {
    id: 'give-back',
    texto: 'give back',
    significado: 'Devolver (algo prestado o perdido)',
    particula: 'back',
    verbo: 'give',
    tipo: 'separable',
    tema: 'dinero y compras',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. La forma directa y común de hablar de regresar cosas prestadas.',
      situacion: 'Cuando devuelves un libro, una chamarra, herramientas o dinero que te prestaron.',
      conQuienSi: 'Amigos, biblioteca, compañeros, tiendas.',
      conQuienNo: 'No digas «return back» (es redundante); di «return» o «give back».'
    },
    porQue: '«Give» es dar y «back» es en sentido contrario, de regreso a su dueño original. Lo que vino hacia ti vuelve a las manos de quien salió.',
    contexto: [
      {
        titulo: 'Devolviendo un libro',
        lineas: [
          { quien: 'A', texto: 'Thanks for lending me your grammar book.' },
          { quien: 'B', texto: 'No rush, just [[give]] it [[back]] whenever you finish chapter five.' }
        ]
      },
      {
        titulo: 'Chamarra olvidada',
        lineas: [
          { quien: 'A', texto: 'Hey, I found your hoodie in my trunk!' },
          { quien: 'B', texto: 'Oh! I thought I lost it. Can you [[give]] it [[back]] on Monday?' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a un amigo que te devuelva algo que le prestaste hace tiempo.',
        estructura: 'Hey, when you get a chance, could you give back + objeto?',
        modelo: 'Hey, when you get a chance, could you give back my camping lantern?'
      },
      {
        consigna: 'Promete devolver una herramienta o libro esta semana.',
        estructura: 'I will give + objeto + back to you + cuándo.',
        modelo: 'I will give the drill back to you on Sunday morning.'
      }
    ],
    relacionados: ['pay-back', 'come-back']
  },
  {
    id: 'call-back',
    texto: 'call back',
    significado: 'Devolver la llamada',
    particula: 'back',
    verbo: 'call',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Indispensable en llamadas de trabajo, bancos y familia.',
      situacion: 'Cuando no pudiste contestar o estás ocupado y llamas después, o cuando pides que alguien te marque de vuelta.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'Con pronombre siempre va en medio: «call me back», nunca «call back me».'
    },
    porQue: '«Call» es llamar y «back» es responder en sentido inverso hacia la persona que intentó comunicarse primero.',
    contexto: [
      {
        titulo: 'En medio de una junta',
        lineas: [
          { quien: 'A', texto: 'Hey, I am walking into a meeting—can I [[call]] you [[back]] in twenty minutes?' },
          { quien: 'B', texto: 'Sure, no problem.' }
        ]
      },
      {
        titulo: 'Llamada perdida',
        lineas: [
          { quien: 'A', texto: 'Did the clinic [[call back]] yet?' },
          { quien: 'B', texto: 'Not yet, I will try them again after two.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Manda un mensaje rápido diciendo que no puedes contestar ahorita pero marcas después.',
        estructura: 'In class / driving right now; I will call you back + cuándo.',
        modelo: 'In a meeting right now; I will call you back around four.'
      },
      {
        consigna: 'Deja un recado pidiendo que el técnico o asesor te devuelva la llamada.',
        estructura: 'Could you ask + persona + to call me back at + número/hora?',
        modelo: 'Could you ask the technician to call me back before noon?'
      }
    ],
    relacionados: ['cut-off', 'get-back']
  },
  {
    id: 'hold-back',
    texto: 'hold back',
    significado: 'Contener / Frenar (emociones, datos o avance)',
    particula: 'back',
    verbo: 'hold',
    tipo: 'separable',
    tema: 'salud y ánimo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Expresivo en relatos personales, críticas constructivas y análisis.',
      situacion: 'Cuando aguantas las lágrimas o la risa, cuando te reservas una opinión para no herir a alguien, o cuando un miedo te frena de avanzar.',
      conQuienSi: 'Amigos, mentores, entrevistas, textos personales.',
      conQuienNo: 'Si simplemente pides a alguien que espere un segundo al teléfono usa «hold on», no «hold back».'
    },
    porQue: '«Hold» es sujetar y «back» es jalar hacia atrás para que no salga o no avance. Contienes las palabras o a ti mismo antes de cruzar la línea.',
    contexto: [
      {
        titulo: 'Pidiendo opinión honesta',
        lineas: [
          { quien: 'A', texto: 'Be honest—what did you think of my draft?' },
          { quien: 'B', texto: 'Do not worry, I will not [[hold back]] anything.' }
        ]
      },
      {
        titulo: 'Superando un miedo',
        lineas: [
          { quien: 'A', texto: 'Why did you wait so long to apply?' },
          { quien: 'B', texto: 'Honestly, fear of rejection [[held]] me [[back]] for months.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta algo que te frenó en el pasado y cómo decidiste intentarlo de todos modos.',
        estructura: 'Fear of / Doubts about + tema + used to hold me back, until + cambio.',
        modelo: 'Fear of making mistakes used to hold me back from speaking English, until I joined a conversation club.'
      },
      {
        consigna: 'Describe una escena graciosa o emotiva donde te costó contener la risa o el llanto.',
        estructura: 'I had to hold back + laughter/tears + when + momento.',
        modelo: 'I could barely hold back my laughter when the dog stole the mic during the rehearsal.'
      }
    ],
    relacionados: ['hold-on', 'calm-down']
  },
  {
    id: 'look-back',
    texto: 'look back',
    significado: 'Mirar atrás / Recordar el pasado',
    particula: 'back',
    verbo: 'look',
    tipo: 'intransitivo',
    tema: 'planes y tiempo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a reflexivo. Muy común al cerrar etapas, aniversarios o entrevistas.',
      situacion: 'Cuando repasas años o decisiones pasadas con perspectiva (si mencionas el recuerdo, lleva «on» o «at»: «look back on college»).',
      conQuienSi: 'Amigos, familia, entrevistas, redacciones.',
      conQuienNo: 'Si volteas físicamente hacia atrás en la calle mientras caminas se usa más «look behind you» o «turn around».'
    },
    porQue: '«Look» es mirar y «back» es hacia atrás en la línea del tiempo. Te detienes en el camino de la vida y volteas la vista hacia el tramo que ya recorriste.',
    contexto: [
      {
        titulo: 'Aniversario de graduación',
        lineas: [
          { quien: 'A', texto: 'Can you believe it has been five years since graduation?' },
          { quien: 'B', texto: 'Crazy! When I [[look back]], everything feels like a blur.' }
        ]
      },
      {
        titulo: 'Decisión acertada',
        lineas: [
          { quien: 'A', texto: 'Do you ever regret leaving your old job?' },
          { quien: 'B', texto: 'Not once—I made the jump and never [[looked back]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Reflexiona sobre algo que antes te estresaba y que hoy ves con humor.',
        estructura: 'When I look back on + etapa/evento, + I realize + reflexión.',
        modelo: 'When I look back on my first week at university, I realize everyone was just as lost as I was.'
      },
      {
        consigna: 'Expresa una decisión firme de la que nunca te arrepentiste usando «never looked back».',
        estructura: 'I decided to + decisión + and never looked back.',
        modelo: 'I switched from desktop to a lightweight laptop for commuting and never looked back.'
      }
    ],
    relacionados: ['look-forward-to', 'grow-up']
  },
  {
    id: 'pay-back',
    texto: 'pay back',
    significado: 'Devolver dinero / Pagar lo que se debe',
    particula: 'back',
    verbo: 'pay',
    tipo: 'separable',
    tema: 'dinero y compras',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Indispensable cuando alguien te presta dinero o divide una cuenta contigo.',
      situacion: 'Cuando le transfieres a un amigo lo de la cena o devuelves un préstamo personal (también puede significar «vengarse» en tono informal: «pay someone back»).',
      conQuienSi: 'Amigos, familia, colegas.',
      conQuienNo: 'Con pronombre personal («pay you back») siempre va separado; nunca digas «pay back you».'
    },
    porQue: '«Pay» es pagar y «back» devuelve el dinero a la cartera de quien te lo prestó, cerrando el ciclo de ida y vuelta.',
    contexto: [
      {
        titulo: 'Dividiendo la cuenta',
        lineas: [
          { quien: 'A', texto: 'Let me cover the whole bill since I have cash.' },
          { quien: 'B', texto: 'Thanks! I will [[pay]] you [[back]] via transfer right now.' }
        ]
      },
      {
        titulo: 'Préstamo de fin de quincena',
        lineas: [
          { quien: 'A', texto: 'Could you spot me two hundred pesos for the parking?' },
          { quien: 'B', texto: 'Sure, just [[pay]] me [[back]] on Friday.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Agradece a un amigo que pagó por ti y dile cuándo le transfieres su parte.',
        estructura: 'Thanks for covering + gasto; + I will pay you back + cuándo/cómo.',
        modelo: 'Thanks for covering my concert ticket; I will pay you back as soon as I get paid on Friday.'
      },
      {
        consigna: 'Recuérdale con buena onda a alguien un dinero que te debe de una salida.',
        estructura: 'Hey, whenever you can, could you pay me back for + cosa?',
        modelo: 'Hey, whenever you have a minute, could you pay me back for the pizza from Saturday?'
      }
    ],
    relacionados: ['pay-off', 'give-back']
  },
  {
    id: 'set-back',
    texto: 'set back',
    significado: 'Retrasar / Costar caro (dinero)',
    particula: 'back',
    verbo: 'set',
    tipo: 'separable',
    tema: 'planes y tiempo',
    nivel: 'C1',
    uso: {
      registro: 'Neutro a informal (para dinero). Muy útil para explicar retrasos en obra o gastos fuertes.',
      situacion: 'Cuando un imprevisto atrasa un cronograma, o cuando algo te costó cierta cantidad de dinero («That repair set me back five thousand pesos»).',
      conQuienSi: 'Colegas, gerentes, amigos, familia.',
      conQuienNo: 'Como sustantivo va junto («a setback» = un revés). Como verbo separable lleva objeto en medio o después.'
    },
    porQue: '«Set» es colocar y «back» es empujar hacia atrás en el calendario o en tu saldo bancario. Un problema te regresa dos casillas atrás en tu avance.',
    contexto: [
      {
        titulo: 'Obra retrasada',
        lineas: [
          { quien: 'A', texto: 'Is the new lab opening this month?' },
          { quien: 'B', texto: 'No, the missing permits [[set]] us [[back]] at least three weeks.' }
        ]
      },
      {
        titulo: 'Gasto imprevisto',
        lineas: [
          { quien: 'A', texto: 'How much was fixing the laptop screen?' },
          { quien: 'B', texto: 'It [[set]] me [[back]] almost four thousand pesos.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué imprevisto retrasó un proyecto o entrega en la que trabajabas.',
        estructura: 'Imprevisto + set us back by + tiempo, + so we had to + ajuste.',
        modelo: 'The power outage set us back by two days, so we had to work on Saturday.'
      },
      {
        consigna: 'Cuenta cuánto te costó una reparación o compra inesperada usando «set me back».',
        estructura: 'Reparación/compra + set me back + cantidad.',
        modelo: 'Replacing all four tires on my car set me back more than I expected.'
      }
    ],
    relacionados: ['put-off', 'rip-off']
  },
  {
    id: 'fight-back',
    texto: 'fight back',
    significado: 'Defenderse / Responder al ataque / Contener',
    particula: 'back',
    verbo: 'fight',
    tipo: 'intransitivo',
    tema: 'problemas y soluciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Común en deportes, noticias, defensa personal y control emocional («fight back tears»).',
      situacion: 'Cuando alguien no se deja intimidar y responde, o cuando un equipo remonta en el marcador.',
      conQuienSi: 'Amigos, noticias, charlas sobre deportes o justicia.',
      conQuienNo: 'Si solo discutes un punto técnico en junta sin conflicto personal, usa «push back» o «disagree».'
    },
    porQue: '«Fight» es pelear y «back» es devolver el golpe en sentido contrario en lugar de agachar la cabeza. También se usa cuando luchas contra lágrimas o sueño para impedir que salgan.',
    contexto: [
      {
        titulo: 'Partido remontado',
        lineas: [
          { quien: 'A', texto: 'Were they losing by two goals at halftime?' },
          { quien: 'B', texto: 'Yes, but they [[fought back]] and tied it in the final minute.' }
        ]
      },
      {
        titulo: 'Despedida en el aeropuerto',
        lineas: [
          { quien: 'A', texto: 'Did your mom cry when you boarded?' },
          { quien: 'B', texto: 'She tried to [[fight back]] tears, which made me tear up too.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Describe una remontada deportiva o una situación donde alguien se defendió de una injusticia.',
        estructura: 'Even though + desventaja, + persona/equipo + fought back and + resultado.',
        modelo: 'Even though the team started ten points behind, they fought back and won the match.'
      },
      {
        consigna: 'Cuenta cómo aguantaste el sueño o las ganas de reír en un momento serio.',
        estructura: 'I had to fight back + yawns / laughter + during + evento.',
        modelo: 'I had to fight back yawns during the two-hour afternoon lecture.'
      }
    ],
    relacionados: ['stand-up-for', 'hold-back']
  },
  {
    id: 'put-away',
    texto: 'put away',
    significado: 'Guardar en su lugar / Ahorrar',
    particula: 'away',
    verbo: 'put',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Súper cotidiano en casa, cocina y escuela.',
      situacion: 'Cuando guardas los trastes, la ropa limpia, los juguetes o el celular en la mochila, o cuando apartas dinero para ahorrar.',
      conQuienSi: 'Familia, roomies, maestros, niños.',
      conQuienNo: 'No es «save» en la computadora (guardar un archivo es «save»); «put away» es guardar cosas físicas en su cajón o sitio.'
    },
    porQue: '«Put» es colocar y «away» es retirar de la vista o del paso hacia el sitio donde pertenece. Despejas la mesa llevando cada objeto a su rincón.',
    contexto: [
      {
        titulo: 'Después de hacer el súper',
        lineas: [
          { quien: 'A', texto: 'Where do the extra paper towels go?' },
          { quien: 'B', texto: 'Just [[put]] them [[away]] in the hallway closet.' }
        ]
      },
      {
        titulo: 'Antes del examen',
        lineas: [
          { quien: 'A', texto: 'Everyone, please [[put away]] your phones and notes.' },
          { quien: 'B', texto: 'All set, only pencils on the desk.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pídele a alguien que guarde sus cosas de la mesa para poder cenar o trabajar.',
        estructura: 'Could you put away + objetos + so we have room to + acción?',
        modelo: 'Could you put away your art supplies so we have room to set the table?'
      },
      {
        consigna: 'Di cuánto dinero intentas apartar cada quincena o mes.',
        estructura: 'I try to put away + cantidad/porcentaje + every month for + meta.',
        modelo: 'I try to put away a little money every month for an emergency fund.'
      }
    ],
    relacionados: ['clean-up', 'throw-away']
  },
  {
    id: 'throw-away',
    texto: 'throw away',
    significado: 'Tirar a la basura / Desperdiciar',
    particula: 'away',
    verbo: 'throw',
    tipo: 'separable',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. El verbo estándar para desechar algo o desaprovechar una oportunidad.',
      situacion: 'Cuando tiras comida echada a perder, recibos viejos o empaques, o cuando desperdicias dinero o tiempo.',
      conQuienSi: 'Con todo el mundo.',
      conQuienNo: 'También se oye «throw out» casi igual; ten cuidado de no tirar algo sin querer diciendo solo «throw» (lanzar).'
    },
    porQue: '«Throw» es aventar y «away» es mandar lejos de ti para no volver a verlo. Sacas lo inservible fuera de tu espacio.',
    contexto: [
      {
        titulo: 'Limpiando el refri',
        lineas: [
          { quien: 'A', texto: 'Is this yogurt still good?' },
          { quien: 'B', texto: 'It expired two weeks ago—[[throw]] it [[away]].' }
        ]
      },
      {
        titulo: 'Cuidando papeles',
        lineas: [
          { quien: 'A', texto: 'Wait, did you [[throw away]] the warranty receipt?' },
          { quien: 'B', texto: 'No, I put it in the blue folder on your desk.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregunta antes de tirar algo viejo de tu casa si alguien todavía lo necesita.',
        estructura: 'Do you still need + objeto, + or can I throw it away?',
        modelo: 'Do you still need these empty cardboard boxes, or can I throw them away?'
      },
      {
        consigna: 'Comenta sobre algo que es mejor reparar o donar en vez de tirarlo a la basura.',
        estructura: 'Instead of throwing away + objeto, + you can + alternativa.',
        modelo: 'Instead of throwing away glass jars, you can reuse them to store rice and beans.'
      }
    ],
    relacionados: ['put-away', 'give-away']
  },
  {
    id: 'give-away',
    texto: 'give away',
    significado: 'Regalar / Revelar (un secreto o final)',
    particula: 'away',
    verbo: 'give',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy usado tanto para donar cosas como para evitar spoilers.',
      situacion: 'Cuando regalas algo que ya no usas, cuando una tienda obsequia muestras, o cuando alguien delata un secreto o arruina el final de una película.',
      conQuienSi: 'Amigos, familia, redes sociales.',
      conQuienNo: 'Si compras un regalo de cumpleaños especial para alguien usa solo «give» («I gave her a watch»), no «give away» (que suena a deshacerte de algo o regalarlo gratis al público).'
    },
    porQue: '«Give» es dar y «away» es entregarlo lejos de ti sin pedir nada a cambio, ya sea un sillón viejo que ya no quieres o un secreto que se te escapa de la boca.',
    contexto: [
      {
        titulo: 'Antes de mudarse',
        lineas: [
          { quien: 'A', texto: 'Are you selling your old desk?' },
          { quien: 'B', texto: 'Honestly, I just want to [[give]] it [[away]] to whoever picks it up.' }
        ]
      },
      {
        titulo: 'Sin spoilers',
        lineas: [
          { quien: 'A', texto: 'Wait till you see what happens to the detective!' },
          { quien: 'B', texto: 'Shh! Do not [[give]] the ending [[away]], I am only on episode three.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ofrece regalar algo que ya no usas en buen estado.',
        estructura: 'I am giving away + objeto + because + motivo.',
        modelo: 'I am giving away my winter boots because they are half a size too small for me.'
      },
      {
        consigna: 'Pídele a un amigo que no te cuente el final de una serie o partido.',
        estructura: 'Please do not give away + spoiler + before I + acción.',
        modelo: 'Please do not give away the match score before I watch the replay tonight.'
      }
    ],
    relacionados: ['throw-away', 'give-back']
  },
  {
    id: 'run-away',
    texto: 'run away',
    significado: 'Huir / Escaparse',
    particula: 'away',
    verbo: 'run',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Se usa para mascotas que se escapan, niños que se van de casa o personas que evaden un problema («run away from»).',
      situacion: 'Cuando alguien huye corriendo de un peligro o responsabilidad.',
      conQuienSi: 'Cualquiera.',
      conQuienNo: 'Si planeas una escapada corta de fin de semana a la playa se usa más «get away», no «run away» (que suena a fuga).'
    },
    porQue: '«Run» es correr y «away» es alejarse rápido del punto de origen hasta quedar fuera de alcance.',
    contexto: [
      {
        titulo: 'Mascota traviesa',
        lineas: [
          { quien: 'A', texto: 'Keep the front gate latched!' },
          { quien: 'B', texto: 'Right, the puppy tried to [[run away]] twice yesterday.' }
        ]
      },
      {
        titulo: 'Afrontando problemas',
        lineas: [
          { quien: 'A', texto: 'Are you ignoring the landlord emails?' },
          { quien: 'B', texto: 'You cannot [[run away]] from the leak forever, call him today.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una anécdota de una mascota o animal que se escapó o intentó escapar.',
        estructura: 'Once, + animal + ran away when + situación, + but + desenlace.',
        modelo: "Once, our neighbor's cat ran away when the gate was left open, but we found it in a tree."
      },
      {
        consigna: 'Di por qué es mejor enfrentar una conversación difícil que evadirla.',
        estructura: 'You cannot run away from + problema + forever; it is better to + solución.',
        modelo: 'You cannot run away from tough conversations forever; it is better to talk things through.'
      }
    ],
    relacionados: ['get-away', 'stay-away']
  },

  {
    id: 'get-away',
    texto: 'get away',
    significado: 'Escaparse / Tomarse unos días fuera',
    particula: 'away',
    verbo: 'get',
    tipo: 'intransitivo',
    tema: 'viajes y movimiento',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Muy común al hablar de vacaciones cortas o salir de apuros.',
      situacion: 'Cuando te vas unos días de descanso fuera de la ciudad, o cuando logras zafarte de una junta o peligro.',
      conQuienSi: 'Amigos, familia, colegas.',
      conQuienNo: 'Si alguien comete una falta sin castigo, se necesita «get away with» (de tres palabras), no solo «get away».'
    },
    porQue: '«Get» es lograr llegar y «away» es lejos de la rutina, la oficina o el peligro. Es salir del lugar que te atrapa hacia un respiro afuera.',
    contexto: [
      {
        titulo: 'Puente largo',
        lineas: [
          { quien: 'A', texto: 'Are you staying in town for the long weekend?' },
          { quien: 'B', texto: 'I hope to [[get away]] to Valle de Bravo for a couple of days.' }
        ]
      },
      {
        titulo: 'Saliendo del trabajo',
        lineas: [
          { quien: 'A', texto: 'I thought we were meeting at five.' },
          { quien: 'B', texto: 'Sorry, my boss kept talking and I could not [[get away]] until five thirty.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta adónde te gustaría escaparte un fin de semana para despejarte.',
        estructura: 'I would love to get away to + lugar + for + duración + just to + actividad.',
        modelo: 'I would love to get away to the coast for three days just to read and swim.'
      },
      {
        consigna: 'Explica por qué no pudiste salir a tiempo de una clase, junta o visita.',
        estructura: 'I tried to leave early, but I could not get away until + hora + because + motivo.',
        modelo: 'I tried to leave early, but I could not get away until six because a client called.'
      }
    ],
    relacionados: ['run-away', 'get-away-with']
  },
  {
    id: 'stay-away',
    texto: 'stay away',
    significado: 'Mantenerse alejado',
    particula: 'away',
    verbo: 'stay',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Puede ser consejo práctico (evitar el tráfico o comida) o advertencia seria.',
      situacion: 'Cuando evitas un lugar concurrido, una enfermedad, una tentación o a una persona conflictiva («stay away from»).',
      conQuienSi: 'Amigos, familia, médicos, avisos de seguridad.',
      conQuienNo: 'En una señal oficial suele verse «Keep out» o «Keep away» más que «Stay away».'
    },
    porQue: '«Stay» es permanecer y «away» es a distancia. Te quedas quieto fuera del radio del problema para no meterte en él.',
    contexto: [
      {
        titulo: 'Evitando la multitud',
        lineas: [
          { quien: 'A', texto: 'Are you going to the mall during the holiday sale?' },
          { quien: 'B', texto: 'No way, I [[stay away]] from malls on weekends like this.' }
        ]
      },
      {
        titulo: 'Cuidando el estómago',
        lineas: [
          { quien: 'A', texto: 'Have you tried the extra spicy salsa?' },
          { quien: 'B', texto: 'My doctor told me to [[stay away]] from spicy food for a month.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di qué lugar, comida o hábito evitas a propósito y por qué.',
        estructura: 'I try to stay away from + cosa/lugar + because + razón.',
        modelo: 'I try to stay away from downtown on Friday evenings because traffic barely moves.'
      },
      {
        consigna: 'Aconséjale a un amigo alejarse de cierto tema o tienda por su propio bien.',
        estructura: 'If I were you, I would stay away from + cosa + until + condición.',
        modelo: 'If I were you, I would stay away from online shopping until your credit card bill drops.'
      }
    ],
    relacionados: ['cut-down-on', 'run-away']
  },
  {
    id: 'pass-away',
    texto: 'pass away',
    significado: 'Fallecer',
    particula: 'away',
    verbo: 'pass',
    tipo: 'intransitivo',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a delicado. Es el eufemismo estándar, respetuoso y compasivo para decir que alguien murió.',
      situacion: 'Cuando hablas con respeto de la muerte de un familiar, amigo o figura admirada.',
      conQuienSi: 'Con cualquier persona; es mucho más suave que «die» al hablar de seres queridos.',
      conQuienNo: 'Nunca lo uses para objetos ni animales en broma («mi celular falleció» no es «passed away», usa «died»); tampoco lo confundas con «pass out» (desmayarse).'
    },
    porQue: '«Pass» es cruzar de un lado a otro y «away» es alejarse suavemente de este mundo. Evita la crudeza directa de «die» pintando una partida tranquila.',
    contexto: [
      {
        titulo: 'Dando el pésame',
        lineas: [
          { quien: 'A', texto: 'I heard your grandfather [[passed away]] last week. I am so sorry.' },
          { quien: 'B', texto: 'Thank you, he lived a long, peaceful life.' }
        ]
      },
      {
        titulo: 'Recordando a un maestro',
        lineas: [
          { quien: 'A', texto: 'Does Mr. Torres still teach chemistry here?' },
          { quien: 'B', texto: 'Sadly, he [[passed away]] two years ago, though everyone still remembers his demos.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Escribe una frase breve y respetuosa para recordar a un familiar o figura pública.',
        estructura: 'Persona + passed away + cuándo/edad, + and people remember them for + cualidad.',
        modelo: 'My grandmother passed away peacefully at eighty-nine, and we still cook her mole recipe.'
      },
      {
        consigna: 'Expresa tus condolencias de manera natural y cercana a un amigo.',
        estructura: 'I am so sorry to hear that + persona + passed away; + frase de apoyo.',
        modelo: 'I am so sorry to hear that your uncle passed away; please let me know if you need anything.'
      }
    ],
    relacionados: ['pass-out', 'fade-away']
  },
  {
    id: 'fade-away',
    texto: 'fade away',
    significado: 'Irse apagando / Desvanecerse',
    particula: 'away',
    verbo: 'fade',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a poético. Útil para sonidos, colores, recuerdos, dolores o costumbres.',
      situacion: 'Cuando algo va perdiendo fuerza, brillo o presencia poco a poco hasta desaparecer a lo lejos.',
      conQuienSi: 'Conversación cotidiana, descripciones, historias, análisis.',
      conQuienNo: 'Si una medicina deja de hacer efecto en tu cuerpo se usa más «wear off» que «fade away».'
    },
    porQue: '«Fade» es desteñirse o perder volumen y «away» es alejarse hasta volverse invisible o inaudible, como la música de un desfile que se aleja por la calle.',
    contexto: [
      {
        titulo: 'Después de una semana difícil',
        lineas: [
          { quien: 'A', texto: 'Does your shoulder still hurt?' },
          { quien: 'B', texto: 'Hardly at all, the soreness finally [[faded away]].' }
        ]
      },
      {
        titulo: 'Recuerdos de infancia',
        lineas: [
          { quien: 'A', texto: 'Do you still remember all your childhood songs?' },
          { quien: 'B', texto: 'Some of the lyrics [[faded away]], though the melodies stuck.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Describe cómo una preocupación o molestia fue disminuyendo con el paso de los días.',
        estructura: 'Over time, + molestia/miedo + gradually faded away.',
        modelo: 'Over time, my nervousness about speaking in meetings gradually faded away.'
      },
      {
        consigna: 'Cuenta una costumbre o sonido que se va apagando poco a poco en tu barrio o ciudad.',
        estructura: 'As + cambio, + costumbre/sonido + began to fade away.',
        modelo: 'As smartphones took over, the sound of evening street games began to fade away.'
      }
    ],
    relacionados: ['wear-off', 'pass-away']
  },
  {
    id: 'run-into',
    texto: 'run into',
    significado: 'Toparse con alguien / Chocar con un problema',
    particula: 'into',
    verbo: 'run',
    tipo: 'inseparable',
    tema: 'relaciones',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Súper común para encuentros casuales en la calle o fallos inesperados en un proyecto.',
      situacion: 'Cuando te encuentras a un conocido sin haber quedado, o cuando aparece un obstáculo en medio de una tarea.',
      conQuienSi: 'Amigos, colegas, familia.',
      conQuienNo: 'No lo separes nunca («run him into» es incorrecto); siempre «run into him». Si quedaron de verse, usa «meet», no «run into».'
    },
    porQue: '«Run» es avanzar rápido y «into» es chocar de frente contra algo que aparece en tu camino sin previo aviso.',
    contexto: [
      {
        titulo: 'En el supermercado',
        lineas: [
          { quien: 'A', texto: 'Guess who I [[ran into]] at the bakery this morning!' },
          { quien: 'B', texto: 'No way—was it Diego?' }
        ]
      },
      {
        titulo: 'Avance del proyecto',
        lineas: [
          { quien: 'A', texto: 'Did you finish uploading the database?' },
          { quien: 'B', texto: 'Not yet, we [[ran into]] a permissions error on the server.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a un amigo a quién te encontraste por casualidad hace poco.',
        estructura: 'You will not believe who I ran into at + lugar + momento!',
        modelo: 'You will not believe who I ran into at the bookshop yesterday—my high school math teacher!'
      },
      {
        consigna: 'Explica un problema inesperado con el que te topaste en el trabajo o en la escuela.',
        estructura: 'Everything was going smoothly until we ran into + problema.',
        modelo: 'Everything was going smoothly until we ran into a formatting issue with the charts.'
      }
    ],
    relacionados: ['bump-into', 'break-down']
  },
  {
    id: 'look-into',
    texto: 'look into',
    significado: 'Investigar / Indagar',
    particula: 'into',
    verbo: 'look',
    tipo: 'inseparable',
    tema: 'problemas y soluciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a profesional. Muy elegante y útil en servicio al cliente, soporte y trabajo.',
      situacion: 'Cuando prometes revisar un error, estudiar una opción nueva o investigar qué pasó en un incidente.',
      conQuienSi: 'Jefes, clientes, compañeros, amigos.',
      conQuienNo: 'No lo separes ni lo confundas con mirar dentro de una caja físicamente (para eso es más común «look inside»).'
    },
    porQue: '«Look» es mirar y «into» es meter la vista hacia el interior de una caja cerrada o un expediente para descubrir qué hay adentro.',
    contexto: [
      {
        titulo: 'Falla reportada',
        lineas: [
          { quien: 'A', texto: 'Several users say the checkout button freezes on Safari.' },
          { quien: 'B', texto: 'Got it, I will [[look into]] it right after lunch.' }
        ]
      },
      {
        titulo: 'Buscando opciones',
        lineas: [
          { quien: 'A', texto: 'Are you thinking about getting solar panels?' },
          { quien: 'B', texto: 'Yeah, we are [[looking into]] the installation costs this month.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Respóndele a un cliente o compañero que vas a revisar qué causó un error y le avisas.',
        estructura: 'Thanks for flagging that; I will look into + problema + and update you + cuándo.',
        modelo: 'Thanks for flagging that; I will look into the missing invoice and update you this afternoon.'
      },
      {
        consigna: 'Menciona un tema, curso o compra que estás investigando últimamente.',
        estructura: 'Lately I have been looking into + tema/opción + because + motivo.',
        modelo: 'Lately I have been looking into part-time master programs because I want to keep working.'
      }
    ],
    relacionados: ['track-down', 'follow-up']
  },
  {
    id: 'get-into',
    texto: 'get into',
    significado: 'Meterse en (un tema, afición o lío) / Entrar a',
    particula: 'into',
    verbo: 'get',
    tipo: 'inseparable',
    tema: 'vida diaria',
    nivel: 'B1',
    uso: {
      registro: 'Informal a neutro. Súper versátil para hobbies, admisiones universitarias y problemas.',
      situacion: 'Cuando te empieza a gustar mucho algo (fotografía, cocinar), cuando logras entrar a una escuela o cuando te metes en un problema.',
      conQuienSi: 'Amigos, compañeros, entrevistas.',
      conQuienNo: 'Para subirte a un autobús o tren se dice «get on»; «get into» es para un coche o taxi.'
    },
    porQue: '«Get» es lograr pasar y «into» es cruzar de afuera hacia adentro de un espacio, un club, una carrera o un gusto nuevo que te absorbe.',
    contexto: [
      {
        titulo: 'Nuevo pasatiempo',
        lineas: [
          { quien: 'A', texto: 'Since when do you bake sourdough bread?' },
          { quien: 'B', texto: 'I [[got into]] it during the winter and got hooked.' }
        ]
      },
      {
        titulo: 'Buena noticia escolar',
        lineas: [
          { quien: 'A', texto: 'Did you hear back from the architecture program?' },
          { quien: 'B', texto: 'Yes! I [[got into]] my first-choice university!' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta cómo empezaste a aficionarte a un deporte, música o pasatiempo.',
        estructura: 'I got into + afición + cuando + momento + thanks to + persona/evento.',
        modelo: 'I got into trail running two years ago thanks to a friend who invited me to the woods.'
      },
      {
        consigna: 'Di por qué te cuesta entrar en un libro o serie que empieza lento.',
        estructura: 'It took me + tiempo + to get into + serie/libro, + but + opinión.',
        modelo: 'It took me three chapters to get into that novel, but now I cannot put it down.'
      }
    ],
    relacionados: ['try-out', 'fit-in']
  },
  {
    id: 'break-into',
    texto: 'break into',
    significado: 'Entrar a robar / Irrumpir / Arrancar en (una industria o llanto)',
    particula: 'into',
    verbo: 'break',
    tipo: 'inseparable',
    tema: 'problemas y soluciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado en noticias de robos o cuentas hackeadas, y también para lograr entrar a una industria competitiva.',
      situacion: 'Cuando alguien fuerza una cerradura o sistema para entrar, o cuando un artista logra abrirse paso en un sector difícil.',
      conQuienSi: 'Noticias, policías, colegas, amigos.',
      conQuienNo: 'Si solo olvidaste tus llaves y un cerrajero abre tu puerta con permiso, no digas «break into» salvo en broma.'
    },
    porQue: '«Break» es romper una barrera (ventana, candado, mercado cerrado) y «into» es entrar a la fuerza a través de esa abertura.',
    contexto: [
      {
        titulo: 'Cuidando el coche',
        lineas: [
          { quien: 'A', texto: 'Do not leave your backpack on the front seat.' },
          { quien: 'B', texto: 'Right, someone [[broke into]] two cars on this street last month.' }
        ]
      },
      {
        titulo: 'Carrera profesional',
        lineas: [
          { quien: 'A', texto: 'Is it hard to [[break into]] game design?' },
          { quien: 'B', texto: 'Pretty tough at first, having small indie projects helps a lot.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Da un consejo práctico para evitar que entren a robar a una casa o coche.',
        estructura: 'To keep people from breaking into + lugar/coche, + never + consejo.',
        modelo: 'To keep people from breaking into your car, never leave bags visible inside.'
      },
      {
        consigna: 'Habla de un sector profesional difícil en el que alguien logró abrirse paso.',
        estructura: 'It takes + esfuerzo + to break into + industria + nowadays.',
        modelo: 'It takes a strong portfolio to break into film editing nowadays.'
      }
    ],
    relacionados: ['get-into', 'step-in']
  },
  {
    id: 'turn-into',
    texto: 'turn into',
    significado: 'Convertirse en / Transformar en',
    particula: 'into',
    verbo: 'turn',
    tipo: 'inseparable',
    tema: 'decisiones y cambios',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. La forma cotidiana más natural para hablar de transformaciones.',
      situacion: 'Cuando un evento chico se vuelve algo enorme, cuando el clima empeora, o cuando conviertes un cuarto en oficina («turn A into B»).',
      conQuienSi: 'Con cualquier persona.',
      conQuienNo: 'Si el sujeto cambia solo («it turned into chaos») va junto; si tú lo transformas, el objeto va entre «turn» e «into» («turned the garage into a studio»).'
    },
    porQue: '«Turn» es girar de estado o dirección y «into» marca la entrada a una forma nueva y distinta.',
    contexto: [
      {
        titulo: 'Reunión improvisada',
        lineas: [
          { quien: 'A', texto: 'I thought we were just grabbing a quick taco.' },
          { quien: 'B', texto: 'Yeah, it somehow [[turned into]] a four-hour dinner with ten people.' }
        ]
      },
      {
        titulo: 'Remodelando en casa',
        lineas: [
          { quien: 'A', texto: 'What are you doing with the spare bedroom?' },
          { quien: 'B', texto: 'We are [[turning]] it [[into]] a quiet home office.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta un plan sencillo que terminó convirtiéndose en una aventura o reunión larga.',
        estructura: 'What started as + plan corto + quickly turned into + resultado.',
        modelo: 'What started as a twenty-minute coffee quickly turned into a three-hour catch-up.'
      },
      {
        consigna: 'Describe cómo transformarías un espacio de tu casa si pudieras renovarlo.',
        estructura: 'If I could, I would turn + espacio + into + uso nuevo.',
        modelo: 'If I could, I would turn the sunny balcony into a small herb garden.'
      }
    ],
    relacionados: ['end-up', 'make-up']
  },
  {
    id: 'bump-into',
    texto: 'bump into',
    significado: 'Encontrarse por casualidad / Chocar suavemente',
    particula: 'into',
    verbo: 'bump',
    tipo: 'inseparable',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Hermano cercano de «run into», con un toque ligero y casual.',
      situacion: 'Cuando te encuentras a alguien sin esperarlo en el metro, la tienda o una fiesta, o cuando chocas sin querer con una silla o persona.',
      conQuienSi: 'Amigos, conocidos, colegas.',
      conQuienNo: 'A diferencia de «run into», casi no se usa para «chocar con un error de software»; con problemas técnicos quédate con «run into».'
    },
    porQue: '«Bump» es un golpecito leve (como topar hombro con hombro en el pasillo) e «into» es hacia alguien que venía de frente sin haberlo planeado.',
    contexto: [
      {
        titulo: 'Pasillo del súper',
        lineas: [
          { quien: 'A', texto: 'Sorry! Oh—wait, Javier?' },
          { quien: 'B', texto: 'No way! Funny [[bumping into]] you here!' }
        ]
      },
      {
        titulo: 'Ayer en el centro',
        lineas: [
          { quien: 'A', texto: 'Did you see anyone from the old office?' },
          { quien: 'B', texto: 'Actually, I [[bumped into]] Karla outside the bookstore.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Saluda con sorpresa a un conocido con el que te acabas de topar en la calle.',
        estructura: 'Hey! What a nice surprise bumping into you + lugar!',
        modelo: 'Hey! What a nice surprise bumping into you at the Saturday farmers market!'
      },
      {
        consigna: 'Cuéntale a alguien que te encontraste a un viejo amigo de la escuela.',
        estructura: 'I bumped into + persona + while I was + verbo con -ing.',
        modelo: 'I bumped into my former roommate while I was waiting in line at the post office.'
      }
    ],
    relacionados: ['run-into', 'catch-up']
  },
  {
    id: 'talk-into',
    texto: 'talk into',
    significado: 'Convencer a alguien de hacer algo',
    particula: 'into',
    verbo: 'talk',
    tipo: 'separable',
    tema: 'comunicación',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Siempre lleva a la persona en medio: «talk [someone] into [doing something]».',
      situacion: 'Cuando persuades a un amigo que dudaba para que vaya a un viaje, pruebe comida rara o adopte un perro.',
      conQuienSi: 'Amigos, pareja, familia, compañeros.',
      conQuienNo: 'Su opuesto exacto es «talk [someone] out of» (disuadir). Nunca dejes el verbo sin persona en medio.'
    },
    porQue: '«Talk» es hablar e «into» es meter a la persona dentro del plan a punta de argumentos y charla hasta que acepta.',
    contexto: [
      {
        titulo: 'Inscripción a carrera',
        lineas: [
          { quien: 'A', texto: 'I thought you hated running!' },
          { quien: 'B', texto: 'I do, my cousin [[talked]] me [[into]] signing up for the 5K with her.' }
        ]
      },
      {
        titulo: 'Convenciendo a un amigo',
        lineas: [
          { quien: 'A', texto: 'Do you think Leo will come camping?' },
          { quien: 'B', texto: 'Give me ten minutes, I bet I can [[talk]] him [[into]] it.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta algo divertido o arriesgado a lo que un amigo logró convencerte de ir o hacer.',
        estructura: 'Persona + talked me into + verbo con -ing, + and I am glad / I regretted it.',
        modelo: 'My sister talked me into trying karaoke, and I am actually glad I went.'
      },
      {
        consigna: 'Di cómo convenciste a alguien de tomar una buena decisión.',
        estructura: 'It took some convincing, but I talked + persona + into + verbo con -ing.',
        modelo: 'It took some convincing, but I talked my dad into backing up his phone photos.'
      }
    ],
    relacionados: ['give-in', 'talk-over']
  },
  {
    id: 'deal-with',
    texto: 'deal with',
    significado: 'Lidiar con / Encargarse de',
    particula: 'with',
    verbo: 'deal',
    tipo: 'inseparable',
    tema: 'problemas y soluciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Indispensable en oficina, servicio al cliente y manejo de estrés.',
      situacion: 'Cuando manejas un problema difícil, atiendes a un cliente molesto o haces frente a una situación incómoda.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'Si el tono es de resignación brusca («Deal with it!» = aguántate), úsalo solo en broma con amigos.'
    },
    porQue: '«Deal» viene de repartir cartas o manejar un trato, y «with» te pone cara a cara frente al asunto o persona para manejarlo directamente.',
    contexto: [
      {
        titulo: 'Reparto de tareas',
        lineas: [
          { quien: 'A', texto: 'The supplier sent the wrong boxes again.' },
          { quien: 'B', texto: 'Do not worry, I will [[deal with]] them this afternoon.' }
        ]
      },
      {
        titulo: 'Manejo del estrés',
        lineas: [
          { quien: 'A', texto: 'How do you [[deal with]] noisy neighbors?' },
          { quien: 'B', texto: 'Honestly, good earplugs and a polite talk when it gets too late.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué estrategia usas para lidiar con el estrés antes de un examen o entrega.',
        estructura: 'When I have to deal with + presión, + I usually + acción.',
        modelo: 'When I have to deal with tight deadlines, I break the work into two-hour blocks.'
      },
      {
        consigna: 'Ofrécete a encargarte de una queja o trámite molesto por tu equipo.',
        estructura: 'Leave that to me; I can deal with + asunto + right after + momento.',
        modelo: 'Leave the refund email to me; I can deal with customer support right after lunch.'
      }
    ],
    relacionados: ['sort-out', 'put-up-with']
  },
  {
    id: 'stick-with',
    texto: 'stick with',
    significado: 'Seguir con algo / No abandonar',
    particula: 'with',
    verbo: 'stick',
    tipo: 'inseparable',
    tema: 'decisiones y cambios',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Motivador y práctico para hábitos, planes, dietas o carreras.',
      situacion: 'Cuando mantienes la constancia en un plan a pesar de que cueste trabajo, o cuando decides no cambiar de marca o método.',
      conQuienSi: 'Amigos, entrenadores, colegas, maestros.',
      conQuienNo: 'Si alguien se queda «atorado» sin poder avanzar en un lugar o tarea, eso es «be stuck with», no «stick with».'
    },
    porQue: '«Stick» es pegar como pegamento y «with» es junto a algo. Te quedas pegado al plan o a la práctica sin soltarlo ni brincar a otra cosa.',
    contexto: [
      {
        titulo: 'Aprendiendo guitarra',
        lineas: [
          { quien: 'A', texto: 'My fingers still hurt when I play barre chords.' },
          { quien: 'B', texto: 'It gets easier in two weeks—just [[stick with]] it!' }
        ]
      },
      {
        titulo: 'Eligiendo en el menú',
        lineas: [
          { quien: 'A', texto: 'Are you trying the new spicy ramen?' },
          { quien: 'B', texto: 'No, I think I will [[stick with]] the classic chicken broth.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Anima a alguien que está por rendirse con un hábito saludable o idioma nuevo.',
        estructura: 'The first month is the hardest, but if you stick with + hábito, + resultado.',
        modelo: 'The first month is the hardest, but if you stick with daily listening, everything clicks.'
      },
      {
        consigna: 'Explica por qué prefieres quedarte con tu rutina o herramienta actual en vez de cambiar.',
        estructura: 'I tried alternatives, yet I decided to stick with + cosa + because + razón.',
        modelo: 'I tried fancy planners, yet I decided to stick with a plain notebook because it is faster.'
      }
    ],
    relacionados: ['give-up', 'focus-on']
  },
  {
    id: 'go-with',
    texto: 'go with',
    significado: 'Combinar con / Acompañar bien / Elegir una opción',
    particula: 'with',
    verbo: 'go',
    tipo: 'inseparable',
    tema: 'dinero y compras',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Súper útil en tiendas de ropa, decoración, comida y decisiones.',
      situacion: 'Cuando una camisa combina con un pantalón, un vino acompaña un platillo, o eliges la opción A sobre la B («I will go with the blue one»).',
      conQuienSi: 'Amigos, vendedores, meseros, diseñadores.',
      conQuienNo: 'Si hablas de salir con alguien en plan romántico, «go out with» lleva «out»; «go with» solo es combinar o elegir.'
    },
    porQue: '«Go» es marchar y «with» es al lado de otro. Dos colores o sabores caminan juntos en armonía sin chocar.',
    contexto: [
      {
        titulo: 'Eligiendo ropa',
        lineas: [
          { quien: 'A', texto: 'Should I wear the brown boots or the black sneakers?' },
          { quien: 'B', texto: 'The brown boots [[go with]] that jacket much better.' }
        ]
      },
      {
        titulo: 'Pidiendo en el café',
        lineas: [
          { quien: 'A', texto: 'Would you like regular or oat milk?' },
          { quien: 'B', texto: 'I will [[go with]] oat milk today, thanks.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ayuda a un amigo a decidir si dos prendas o colores combinan bien.',
        estructura: 'Prenda A + goes really well with + prenda B + because + razón.',
        modelo: 'That olive shirt goes really well with dark jeans for a casual dinner.'
      },
      {
        consigna: 'Elige una opción entre varias propuestas en un restaurante o junta.',
        estructura: 'Everything looks good, so I think I will go with + opción.',
        modelo: 'Both designs look solid, so I think I will go with the cleaner layout.'
      }
    ],
    relacionados: ['put-on', 'fit-in']
  },
  {
    id: 'agree-with',
    texto: 'agree with',
    significado: 'Estar de acuerdo con / Caerle bien (la comida)',
    particula: 'with',
    verbo: 'agree',
    tipo: 'inseparable',
    tema: 'comunicación',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Imprescindible; ten cuidado de nunca decir «I am agree».',
      situacion: 'Para coincidir con la opinión o idea de alguien, o para decir que cierto alimento no te cayó pesado («Dairy does not agree with me»).',
      conQuienSi: 'Con todo mundo en debates, clases, juntas y amigos.',
      conQuienNo: 'Error clásico en español-inglés: decir «I am agree with you». «Agree» es verbo, así que va directo: «I agree with you» (o «I do not agree»).'
    },
    porQue: '«Agree» es sintonizar y «with» te alinea hombro con hombro junto a la otra persona o junto a ese alimento en tu estómago.',
    contexto: [
      {
        titulo: 'En una junta',
        lineas: [
          { quien: 'A', texto: 'I think we should test this with ten users before launching.' },
          { quien: 'B', texto: 'I completely [[agree with]] you, it saves time later.' }
        ]
      },
      {
        titulo: 'Después de comer',
        lineas: [
          { quien: 'A', texto: 'Want another slice of pepperoni pizza?' },
          { quien: 'B', texto: 'Better not, greasy food late at night does not [[agree with]] me.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Expresa hasta qué punto coincides con la opinión de un compañero.',
        estructura: 'I mostly agree with + persona/punto, + though I think + matiz.',
        modelo: 'I mostly agree with your plan, though I think we need one more day for testing.'
      },
      {
        consigna: 'Menciona alguna comida o bebida que no te cae bien si la tomas tarde.',
        estructura: 'Comida/bebida + does not agree with me when + situación.',
        modelo: 'Strong coffee after five p.m. does not agree with me because it keeps me awake.'
      }
    ],
    relacionados: ['talk-over', 'point-out']
  },
  {
    id: 'go-through',
    texto: 'go through',
    significado: 'Pasar por (una etapa difícil) / Revisar / Consumir',
    particula: 'through',
    verbo: 'go',
    tipo: 'inseparable',
    tema: 'problemas y soluciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy usado para experiencias duras, trámites y revisiones de cajas o correos.',
      situacion: 'Cuando atraviesas una racha complicada, cuando revisas una pila de papeles, o cuando un pago se procesa («The payment went through»).',
      conQuienSi: 'Amigos, familia, colegas, bancos.',
      conQuienNo: 'No lo separes: se dice «go through the receipts», nunca «go the receipts through».'
    },
    porQue: '«Through» es cruzar un túnel de punta a punta. No rodeas la etapa difícil ni la miras desde afuera: entras por un lado y la atraviesas completa hasta salir.',
    contexto: [
      {
        titulo: 'Apoyando a un amigo',
        lineas: [
          { quien: 'A', texto: 'How is Bruno doing after his move?' },
          { quien: 'B', texto: 'He is [[going through]] a rough patch, so let us invite him over.' }
        ]
      },
      {
        titulo: 'Buscando un recibo',
        lineas: [
          { quien: 'A', texto: 'Did you find the hospital invoice?' },
          { quien: 'B', texto: 'Still [[going through]] the email folders from January.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una etapa exigente por la que pasaste y qué te ayudó a cruzarla.',
        estructura: 'Last year I went through + etapa difícil, + and what helped me was + apoyo.',
        modelo: 'Last year I went through a tough job search, and what helped me was keeping a daily routine.'
      },
      {
        consigna: 'Dile a un compañero que estás revisando una lista de archivos o correos pendientes.',
        estructura: 'I am going through + lista/archivos + right now to find + qué buscas.',
        modelo: 'I am going through the feedback forms right now to list the most common requests.'
      }
    ],
    relacionados: ['get-through', 'look-through']
  },
  {
    id: 'get-through',
    texto: 'get through',
    significado: 'Superar (algo difícil) / Lograr comunicarse por teléfono',
    particula: 'through',
    verbo: 'get',
    tipo: 'inseparable',
    tema: 'problemas y soluciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Acento en lograr cruzar la meta o conseguir línea telefónica.',
      situacion: 'Cuando sobrevives una semana pesada, logras terminar una lectura larga, o por fin te contestan en una línea ocupada («get through to»).',
      conQuienSi: 'Amigos, colegas, atención telefónica.',
      conQuienNo: 'Diferencia clave: «go through» describe vivir la experiencia en proceso; «get through» enfatiza lograr cruzarla hasta el otro lado.'
    },
    porQue: '«Get» marca logro o resultado y «through» es salir por el otro extremo del túnel. No solo caminas dentro del problema, sino que consigues atravesarlo.',
    contexto: [
      {
        titulo: 'Semana de exámenes',
        lineas: [
          { quien: 'A', texto: 'Only two more exams left!' },
          { quien: 'B', texto: 'I just need to [[get through]] Friday and then I am sleeping all weekend.' }
        ]
      },
      {
        titulo: 'Llamando al banco',
        lineas: [
          { quien: 'A', texto: 'Did you manage to talk to an agent?' },
          { quien: 'B', texto: 'After twenty minutes on hold, I finally [[got through]] to someone.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di qué te ayuda a sobrellevar una semana muy pesada de trabajo o estudio.',
        estructura: 'Cosa/hábito + helps me get through + semana/momento.',
        modelo: 'Taking a short walk after lunch helps me get through long days at the desk.'
      },
      {
        consigna: 'Cuenta lo difícil que fue comunicarte con soporte o una oficina por teléfono.',
        estructura: 'I called + cantidad + times before I finally got through to + lugar/persona.',
        modelo: 'I called three times before I finally got through to the airline desk.'
      }
    ],
    relacionados: ['go-through', 'pull-through']
  },
  {
    id: 'look-through',
    texto: 'look through',
    significado: 'Hojear / Revisar por encima una colección',
    particula: 'through',
    verbo: 'look',
    tipo: 'inseparable',
    tema: 'trabajo y estudio',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Muy común con revistas, carpetas, fotos o menús.',
      situacion: 'Cuando pasas las páginas de un catálogo o revisas varios mensajes uno tras otro para buscar algo.',
      conQuienSi: 'Amigos, colegas, librerías, tiendas.',
      conQuienNo: 'Si lees un solo documento de trabajo para corregir errores es más preciso «look over» o «go over».'
    },
    porQue: '«Look» es mirar y «through» es recorrer de principio a fin entre páginas, fotos o cajones pasando la vista de un extremo al otro.',
    contexto: [
      {
        titulo: 'Álbum viejo',
        lineas: [
          { quien: 'A', texto: 'What are you smiling at?' },
          { quien: 'B', texto: 'I was [[looking through]] old photos from our beach trip.' }
        ]
      },
      {
        titulo: 'Buscando un apunte',
        lineas: [
          { quien: 'A', texto: 'Do you have the formula from Tuesday?' },
          { quien: 'B', texto: 'Let me [[look through]] my binder and snap a picture for you.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta qué estabas revisando cuando encontraste un recuerdo o dato olvidado.',
        estructura: 'While I was looking through + colección/carpeta, + I found + hallazgo.',
        modelo: 'While I was looking through old boxes in the closet, I found my high school yearbook.'
      },
      {
        consigna: 'Pídele un momento a alguien mientras hojeas el menú o una carpeta de opciones.',
        estructura: 'Give me a minute to look through + documento/menú + before I + acción.',
        modelo: 'Give me a minute to look through the catalog before I place the order.'
      }
    ],
    relacionados: ['look-over', 'go-through']
  },
  {
    id: 'fall-through',
    texto: 'fall through',
    significado: 'Caerse un plan o trato a última hora',
    particula: 'through',
    verbo: 'fall',
    tipo: 'intransitivo',
    tema: 'planes y tiempo',
    nivel: 'C1',
    uso: {
      registro: 'Neutro a profesional. Excelente para tratos inmobiliarios, ventas, viajes o acuerdos que fracasan.',
      situacion: 'Cuando un acuerdo que parecía cerrado se desploma antes de firmarse o realizarse.',
      conQuienSi: 'Colegas, clientes, amigos, familia.',
      conQuienNo: 'Solo se aplica a planes, acuerdos, ventas o proyectos (no a personas cayéndose físicamente).'
    },
    porQue: 'Imagina un puente o una red hecha de hilos: el plan parecía sostenerse arriba, pero se abre un hueco y la idea «cae a través» («fall through») hacia el vacío sin concretarse.',
    contexto: [
      {
        titulo: 'Renta de departamento',
        lineas: [
          { quien: 'A', texto: 'Did you sign the lease for the place near the park?' },
          { quien: 'B', texto: 'No, the deal [[fell through]] because the owner decided to sell instead.' }
        ]
      },
      {
        titulo: 'Viaje cancelado',
        lineas: [
          { quien: 'A', texto: 'Are you still going to Chiapas next month?' },
          { quien: 'B', texto: 'Our plans [[fell through]] when two friends could not get time off.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica un plan o trato que se vino abajo y qué hicieron como plan B.',
        estructura: 'Our original plan to + verbo + fell through, so we + alternativa.',
        modelo: 'Our original plan to rent a cabin fell through, so we booked a small hotel downtown.'
      },
      {
        consigna: 'Cuenta por qué casi se cae un proyecto escolar o laboral y cómo lo salvaron.',
        estructura: 'The project almost fell through because + motivo, + until + solución.',
        modelo: 'The workshop almost fell through because the venue double-booked, until the library offered a room.'
      }
    ],
    relacionados: ['call-off', 'work-out']
  },
  {
    id: 'pull-through',
    texto: 'pull through',
    significado: 'Salir adelante (de una enfermedad o crisis grave)',
    particula: 'through',
    verbo: 'pull',
    tipo: 'intransitivo',
    tema: 'salud y ánimo',
    nivel: 'C1',
    uso: {
      registro: 'Neutro a emotivo. Frecuente en contextos médicos y crisis serias.',
      situacion: 'Cuando una persona enferma o una empresa en quiebra logra sobrevivir y recuperarse contra pronóstico.',
      conQuienSi: 'Familia, médicos, amigos, equipos en crisis.',
      conQuienNo: 'No lo uses para pasar un examen fácil o un lunes aburrido; suena exagerado porque «pull through» implica peligro o crisis real.'
    },
    porQue: '«Pull» es jalar con fuerza y «through» es atravesar un paso estrecho y peligroso. Te jalas a ti mismo (o el médico te jala) hasta cruzar al otro lado a salvo.',
    contexto: [
      {
        titulo: 'En el hospital',
        lineas: [
          { quien: 'A', texto: 'How is your uncle doing after the surgery?' },
          { quien: 'B', texto: 'The first night was scary, but the doctors say he will [[pull through]].' }
        ]
      },
      {
        titulo: 'Negocio familiar',
        lineas: [
          { quien: 'A', texto: 'I was worried the bookstore would not survive the pandemic.' },
          { quien: 'B', texto: 'Thanks to local regulars, they [[pulled through]].' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Envía un mensaje de ánimo a un amigo cuyo familiar o mascota está enfermo.',
        estructura: 'Sending you strength; + persona/mascota + is tough and will pull through.',
        modelo: 'Sending you lots of strength; your dog is tough and with the vet care he will pull through.'
      },
      {
        consigna: 'Cuenta cómo un negocio local o comunidad salió adelante tras una temporada crítica.',
        estructura: 'Despite + crisis, + comunidad/negocio + managed to pull through by + acción.',
        modelo: 'Despite months of road construction outside, the small café managed to pull through by offering local delivery.'
      }
    ],
    relacionados: ['get-over', 'get-through']
  },
  {
    id: 'put-up-with',
    texto: 'put up with',
    significado: 'Aguantar / Tolerar',
    particula: 'up with',
    verbo: 'put',
    tipo: 'de tres palabras',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Informal a neutro. Muy natural para quejas cotidianas sobre ruido, actitudes o incomodidades.',
      situacion: 'Cuando soportas una molestia que no te gusta pero decides tolerarla (o ya te hartaste de aguantarla).',
      conQuienSi: 'Amigos, familia, colegas en confianza.',
      conQuienNo: 'En un documento jurídico o carta formal suele decirse «tolerate» o «endure». Nunca se separa: es inseparable al llevar tres palabras.'
    },
    porQue: 'Originalmente «put up» era levantar algo en alto o dar alojamiento, y «with» es convivir con ello. Es aceptar tener esa molestia instalada bajo tu mismo techo sin echarla.',
    contexto: [
      {
        titulo: 'Vecinos ruidosos',
        lineas: [
          { quien: 'A', texto: 'How do you sleep with construction right across the street?' },
          { quien: 'B', texto: 'I do not know how much longer I can [[put up with]] the drilling at seven a.m.' }
        ]
      },
      {
        titulo: 'Compañero difícil',
        lineas: [
          { quien: 'A', texto: 'Why are you switching shifts?' },
          { quien: 'B', texto: 'I got tired of [[putting up with]] his constant complaining.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta una molestia diaria que ya no estás dispuesto a aguantar.',
        estructura: 'I cannot put up with + molestia + anymore because + razón.',
        modelo: 'I cannot put up with this slow internet anymore because my video calls keep dropping.'
      },
      {
        consigna: 'Reconoce la paciencia de alguien que toleró una situación incómoda sin quejarse.',
        estructura: 'I admire how calmly you put up with + situación.',
        modelo: 'I admire how calmly you put up with the three-hour delay at the airport.'
      }
    ],
    relacionados: ['deal-with', 'stand-up-for']
  },
  {
    id: 'come-up-with',
    texto: 'come up with',
    significado: 'Ocurrírsele (una idea, solución o excusa)',
    particula: 'up with',
    verbo: 'come',
    tipo: 'de tres palabras',
    tema: 'problemas y soluciones',
    nivel: 'B1',
    uso: {
      registro: 'Neutro. Indispensable en lluvias de ideas, trabajo en equipo y conversaciones.',
      situacion: 'Cuando inventas o produces una solución, un nombre, un plan o una cantidad de dinero necesaria.',
      conQuienSi: 'Colegas, profesores, amigos, familia.',
      conQuienNo: 'Evita traducirlo como «venir arriba con»: siempre va seguido directamente de la idea o cosa que produjiste.'
    },
    porQue: '«Come up» es subir a la superficie desde tu mente (donde estaba oculto) y «with» es llegar trayendo la idea en la mano para ponerla sobre la mesa.',
    contexto: [
      {
        titulo: 'Resolviendo un imprevisto',
        lineas: [
          { quien: 'A', texto: 'The bakery lost our cake order for tonight.' },
          { quien: 'B', texto: 'Give us ten minutes, we will [[come up with]] a backup plan.' }
        ]
      },
      {
        titulo: 'Proyecto escolar',
        lineas: [
          { quien: 'A', texto: 'Who [[came up with]] the idea for the solar oven?' },
          { quien: 'B', texto: 'Valeria thought of it after watching a science video.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Propón hacer una lluvia de ideas rápida para resolver un problema.',
        estructura: 'Let us brainstorm for ten minutes and come up with + objetivo.',
        modelo: 'Let us brainstorm for ten minutes and come up with three catchy names for the podcast.'
      },
      {
        consigna: 'Reconoce a alguien que tuvo una gran idea o solución creativa.',
        estructura: 'Persona + came up with a clever way to + acción.',
        modelo: 'My brother came up with a clever way to organize all the tangled cables behind the TV.'
      }
    ],
    relacionados: ['figure-out', 'make-up']
  },
  {
    id: 'keep-up-with',
    texto: 'keep up with',
    significado: 'Seguirle el ritmo a / Mantenerse al tanto de',
    particula: 'up with',
    verbo: 'keep',
    tipo: 'de tres palabras',
    tema: 'trabajo y estudio',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy común para estudios, noticias, gastos y caminatas.',
      situacion: 'Cuando intentas no quedarte atrás frente a alguien que camina rápido, un curso intenso o los cambios en tu profesión.',
      conQuienSi: 'Compañeros, profesores, amigos, colegas.',
      conQuienNo: 'Si simplemente quieres ponerte al día con un amigo que no ves hace tiempo, usa «catch up with».'
    },
    porQue: '«Keep up» es mantenerte a la misma altura sin caer abajo y «with» te mantiene emparejado al paso de quien o lo que va avanzando.',
    contexto: [
      {
        titulo: 'Caminando rápido',
        lineas: [
          { quien: 'A', texto: 'Wait up! I cannot [[keep up with]] you in these sandals.' },
          { quien: 'B', texto: 'Sorry, let me slow down a bit.' }
        ]
      },
      {
        titulo: 'Semestre pesado',
        lineas: [
          { quien: 'A', texto: 'How is the calculus class going?' },
          { quien: 'B', texto: 'Hard—I spend two hours every night just to [[keep up with]] the homework.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Explica qué haces para mantenerte al día en tu área de estudio, idioma o noticias.',
        estructura: 'I read / listen to + fuente + to keep up with + tema.',
        modelo: 'I listen to a ten-minute news podcast every morning to keep up with current events.'
      },
      {
        consigna: 'Di qué te costó trabajo seguirle el paso recientemente.',
        estructura: 'It has been hard to keep up with + cosa + lately because + razón.',
        modelo: 'It has been hard to keep up with all the group chat messages lately because work is busy.'
      }
    ],
    relacionados: ['catch-up', 'slow-down']
  },
  {
    id: 'look-forward-to',
    texto: 'look forward to',
    significado: 'Esperar con ilusión / Tener muchas ganas de',
    particula: 'forward to',
    verbo: 'look',
    tipo: 'de tres palabras',
    tema: 'planes y tiempo',
    nivel: 'B1',
    uso: {
      registro: 'Neutro a formal. Sirve igual con un amigo que como cierre clásico de un correo profesional.',
      situacion: 'Cuando esperas con entusiasmo unas vacaciones, una visita o una respuesta. Ojo gramatical: después de «to» va sustantivo o verbo en «-ing» («looking forward to seeing you»).',
      conQuienSi: 'Amigos, familia, reclutadores, clientes, profesores.',
      conQuienNo: 'Error muy común: escribir «I look forward to see you». Aquí «to» es preposición, así que exige «seeing», no infinitivo.'
    },
    porQue: '«Look» es mirar y «forward» es hacia adelante en el calendario, apuntando con gusto hacia ese día futuro que ya quieres que llegue.',
    contexto: [
      {
        titulo: 'Antes de las vacaciones',
        lineas: [
          { quien: 'A', texto: 'Only two days left until your trip to Mérida!' },
          { quien: 'B', texto: 'I know, I am really [[looking forward to]] eating cochinita and resting.' }
        ]
      },
      {
        titulo: 'Cierre de correo',
        lineas: [
          { quien: 'A', texto: 'How should I end this email to the interviewer?' },
          { quien: 'B', texto: 'Write: I [[look forward to]] hearing from you soon.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuéntale a un amigo qué plan próximo esperas con más ganas.',
        estructura: 'I am really looking forward to + sustantivo / verbo con -ing + cuándo.',
        modelo: 'I am really looking forward to seeing my cousins at the family barbecue this Sunday.'
      },
      {
        consigna: 'Escribe una línea formal para cerrar un correo esperando la respuesta o reunión.',
        estructura: 'I look forward to + verbo con -ing + detalle.',
        modelo: 'I look forward to meeting the design team next Tuesday morning.'
      }
    ],
    relacionados: ['look-back', 'kick-off']
  },
  {
    id: 'run-out-of',
    texto: 'run out of',
    significado: 'Quedarse sin algo / Agotarse',
    particula: 'out of',
    verbo: 'run',
    tipo: 'de tres palabras',
    tema: 'vida diaria',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. Indispensable para compras, cocina, batería y tiempo.',
      situacion: 'Cuando se acaba la leche, la gasolina, la pila del teléfono, el dinero o la paciencia.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'El sujeto eres tú o nosotros («We ran out of coffee»), o bien la cosa se acaba sola sin «of» («Coffee ran out»).'
    },
    porQue: '«Run» es fluir o gastar y «out of» es salir por el fondo del recipiente hasta dejarlo vacío. Tu reserva se escurrió por completo.',
    contexto: [
      {
        titulo: 'Haciendo el desayuno',
        lineas: [
          { quien: 'A', texto: 'Did we [[run out of]] eggs?' },
          { quien: 'B', texto: 'Yes, I used the last two yesterday. I will grab a carton later.' }
        ]
      },
      {
        titulo: 'En examen',
        lineas: [
          { quien: 'A', texto: 'How did the essay go?' },
          { quien: 'B', texto: 'Good, though I almost [[ran out of]] time on the final question.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Avisa en tu casa o equipo qué insumo se acaba y hay que comprar hoy.',
        estructura: 'We ran out of + sustantivo, + so we need to pick up + cantidad.',
        modelo: 'We ran out of coffee filters this morning, so we need to pick up a pack on the way home.'
      },
      {
        consigna: 'Cuenta una ocasión en la que te quedaste sin batería o tiempo en mal momento.',
        estructura: 'I ran out of + tiempo/batería/datos + right when + situación.',
        modelo: 'My phone ran out of battery right when I needed to show the QR ticket at the gate.'
      }
    ],
    relacionados: ['pick-up', 'put-away']
  },
  {
    id: 'get-along-with',
    texto: 'get along with',
    significado: 'Llevarse bien con',
    particula: 'along with',
    verbo: 'get',
    tipo: 'de tres palabras',
    tema: 'relaciones',
    nivel: 'A2',
    uso: {
      registro: 'Neutro. La expresión natural para relaciones entre compañeros, vecinos, roomies y familia.',
      situacion: 'Cuando tienes buena relación con alguien y conviven sin roces (en Reino Unido también se oye «get on with»).',
      conQuienSi: 'Amigos, familia, entrevistas de trabajo, vecinos.',
      conQuienNo: 'Si no mencionas a la persona, quita «with» («We get along really well»). Nunca digas «carry well with».'
    },
    porQue: '«Get along» es caminar juntos por el mismo sendero sin estorbarse ni empujarse, y «with» señala con quién compartes ese camino.',
    contexto: [
      {
        titulo: 'Nuevo compañero de cuarto',
        lineas: [
          { quien: 'A', texto: 'Do you [[get along with]] your new roommate?' },
          { quien: 'B', texto: 'Yes, he is super clean and we both like cooking.' }
        ]
      },
      {
        titulo: 'Ambiente laboral',
        lineas: [
          { quien: 'A', texto: 'What is the best part of your internship?' },
          { quien: 'B', texto: 'Everyone [[gets along with]] each other, so asking questions is easy.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Cuenta con quién te llevas mejor en tu familia, trabajo o escuela y por qué.',
        estructura: 'I get along really well with + persona + because we both + punto en común.',
        modelo: 'I get along really well with my lab partner because we both prefer working calmly without drama.'
      },
      {
        consigna: 'Pregunta cómo se llevan dos personas o qué tal el ambiente en un equipo nuevo.',
        estructura: 'How do you get along with + persona/grupo?',
        modelo: 'How do you get along with your new neighbors upstairs?'
      }
    ],
    relacionados: ['fit-in', 'hang-out']
  },
  {
    id: 'cut-down-on',
    texto: 'cut down on',
    significado: 'Bajarle a / Reducir el consumo de',
    particula: 'down on',
    verbo: 'cut',
    tipo: 'de tres palabras',
    tema: 'salud y ánimo',
    nivel: 'B2',
    uso: {
      registro: 'Neutro. Muy usado para metas de salud, ahorro y tiempo de pantalla.',
      situacion: 'Cuando NO dejas algo al 100%, sino que reduces la cantidad: menos azúcar, menos café, menos gastos hormiga.',
      conQuienSi: 'Médicos, amigos, familia, asesores financieros.',
      conQuienNo: 'Si dejas algo por completo es «give up»; si solo le bajas a la dosis, «cut down on».'
    },
    porQue: '«Cut» es recortar y «down» es rebajar la pila de altura hasta una porción más chica sobre («on») ese gasto o consumo.',
    contexto: [
      {
        titulo: 'Metas de salud',
        lineas: [
          { quien: 'A', texto: 'Just water today? No soda?' },
          { quien: 'B', texto: 'I am trying to [[cut down on]] sugar this month.' }
        ]
      },
      {
        titulo: 'Cuidando el presupuesto',
        lineas: [
          { quien: 'A', texto: 'How did you save enough for the trip?' },
          { quien: 'B', texto: 'I [[cut down on]] food delivery and started cooking on weekdays.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Di qué hábito te gustaría reducir (pantallas, café, gastos) y cómo planeas lograrlo.',
        estructura: 'I am trying to cut down on + sustantivo + by + acción.',
        modelo: 'I am trying to cut down on late-night scrolling by charging my phone in the living room.'
      },
      {
        consigna: 'Sugiere una forma sencilla de reducir gastos en la semana.',
        estructura: 'If we cut down on + gasto, + we could save + meta.',
        modelo: 'If we cut down on eating out twice a week, we could easily pay for the concert tickets.'
      }
    ],
    relacionados: ['give-up', 'stay-away']
  },
  {
    id: 'look-up-to',
    texto: 'look up to',
    significado: 'Admirar / Respetar a alguien',
    particula: 'up to',
    verbo: 'look',
    tipo: 'de tres palabras',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro y afectuoso. Muy útil en entrevistas, ensayos y pláticas personales.',
      situacion: 'Cuando ves a una persona (un maestro, hermano mayor, colega) como ejemplo a seguir por su carácter o trabajo.',
      conQuienSi: 'Con todo mundo.',
      conQuienNo: 'Su opuesto exacto es «look down on» (menospreciar). No lo confundas con «look up» de dos palabras (buscar una palabra en el diccionario).'
    },
    porQue: 'Es una metáfora visual física: miras hacia arriba («up») hacia alguien que está en un pedestal moral o de experiencia para ti, como un niño mirando a su hermano mayor.',
    contexto: [
      {
        titulo: 'Pregunta de entrevista',
        lineas: [
          { quien: 'A', texto: 'Who was someone you [[looked up to]] when starting your career?' },
          { quien: 'B', texto: 'My first supervisor—she was calm under pressure and generous with feedback.' }
        ]
      },
      {
        titulo: 'Ejemplo en casa',
        lineas: [
          { quien: 'A', texto: 'Your little brother copies everything you do.' },
          { quien: 'B', texto: 'Yeah, he really [[looks up to]] me, so I try to set a good example.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Habla de una persona que admiras y qué cualidad suya te inspira.',
        estructura: 'Someone I really look up to is + persona + because + cualidad.',
        modelo: 'Someone I really look up to is my high school biology teacher because she made hard topics feel exciting.'
      },
      {
        consigna: 'Cuenta a quién admirabas cuando eras niño.',
        estructura: 'Growing up, I looked up to + persona + for + motivo.',
        modelo: 'Growing up, I looked up to my aunt for starting her own bakery from scratch.'
      }
    ],
    relacionados: ['stand-up-for', 'get-along-with']
  },
  {
    id: 'get-away-with',
    texto: 'get away with',
    significado: 'Salirse con la suya sin castigo',
    particula: 'away with',
    verbo: 'get',
    tipo: 'de tres palabras',
    tema: 'problemas y soluciones',
    nivel: 'C1',
    uso: {
      registro: 'Informal a neutro. Muy expresivo para trampas, descuidos sin consecuencia o soluciones atrevidas.',
      situacion: 'Cuando alguien rompe una regla o hace el mínimo esfuerzo y nadie lo nota ni lo sanciona.',
      conQuienSi: 'Amigos, colegas, historias, comentarios críticos.',
      conQuienNo: 'En un acta legal o acusación formal usa «escape consequences» o «go unpunished».'
    },
    porQue: 'Imagina a un ladrón que corre lejos («get away») cargando el botín consigo («with»): escapa intacto llevando lo que tomó sin que lo atrapen.',
    contexto: [
      {
        titulo: 'Código de vestimenta',
        lineas: [
          { quien: 'A', texto: 'Wait, the invite said business casual. Can I [[get away with]] dark jeans?' },
          { quien: 'B', texto: 'With a nice shirt and clean shoes, totally.' }
        ]
      },
      {
        titulo: 'Exposición improvisada',
        lineas: [
          { quien: 'A', texto: 'He did not even read the article and still got an A!' },
          { quien: 'B', texto: 'I have no idea how he [[gets away with]] that every semester.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregunta si puedes librarla usando algo más sencillo o informal de lo pedido.',
        estructura: 'Do you think I can get away with + cosa / verbo con -ing + for + ocasión?',
        modelo: 'Do you think I can get away with bringing only a carry-on for a five-day trip?'
      },
      {
        consigna: 'Cuenta algo travieso o flojo que alguien hizo sin que lo regañaran.',
        estructura: 'Persona + got away with + verbo con -ing + because nobody + razón.',
        modelo: 'My friend got away with arriving twenty minutes late because the professor was stuck in traffic too.'
      }
    ],
    relacionados: ['get-away', 'stand-up-for']
  },
  {
    id: 'stand-up-for',
    texto: 'stand up for',
    significado: 'Defender a alguien o una idea',
    particula: 'up for',
    verbo: 'stand',
    tipo: 'de tres palabras',
    tema: 'relaciones',
    nivel: 'B2',
    uso: {
      registro: 'Neutro a firme. Respetuoso y valiente en temas de derechos, amistad y principios.',
      situacion: 'Cuando alzas la voz para defender a un compañero, a ti mismo («stand up for yourself») o a una causa justa.',
      conQuienSi: 'Amigos, familia, colegas, debates.',
      conQuienNo: 'Si solo te pones de pie físicamente de una silla es «stand up» a secas, sin «for».'
    },
    porQue: '«Stand up» es ponerse de pie firme frente a todos en vez de quedarse agachado en silencio, y «for» señala a la persona o causa a favor de la cual te plantas.',
    contexto: [
      {
        titulo: 'En el trabajo',
        lineas: [
          { quien: 'A', texto: 'Thank you for telling the client that the schedule was unfair.' },
          { quien: 'B', texto: 'Of course, someone had to [[stand up for]] the design team.' }
        ]
      },
      {
        titulo: 'Aprendiendo a poner límites',
        lineas: [
          { quien: 'A', texto: 'I feel like people keep dumping extra tasks on me.' },
          { quien: 'B', texto: 'You need to [[stand up for]] yourself and say no politely.' }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Agradece a alguien por haberte defendido cuando no estabas o no podías hablar.',
        estructura: 'Thank you for standing up for + persona/idea + during + situación.',
        modelo: 'Thank you for standing up for our proposal when everyone wanted to rush the testing phase.'
      },
      {
        consigna: 'Aconseja a un amigo defender su tiempo o derechos con respeto.',
        estructura: 'It is important to stand up for + yourself / tus derechos + when + situación.',
        modelo: 'It is important to stand up for yourself when someone keeps scheduling meetings during your lunch hour.'
      }
    ],
    relacionados: ['back-up', 'fight-back']
  }
]);