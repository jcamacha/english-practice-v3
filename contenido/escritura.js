/*
 * Contenido · Escritura (actividad "escritura").
 * 60 tareas reales: 6 temas x 10 tareas (5 B1, 3 B2, 2 C1 por tema).
 * Formato campo por campo: ARQUITECTURA.md §5.1.
 */
App.contenido('escritura', [
  /* ==================== 1 · CONDITIONALS ==================== */
  {
    id: 'conditionals-01',
    tema: 'conditionals',
    nivel: 'B1',
    consigna: 'Exige tu reembolso en mostrador con el primer condicional. El presente simple después de «if» plantea una condición real inmediata y evita el error de poner «will» en ambas cláusulas.',
    situacion: 'Compraste una licuadora en una tienda departamental, olió a quemado en el primer uso y en atención a clientes solo quieren darte un monedero electrónico.',
    molde: 'If the store ___ my money today, I will ___ with ___.',
    modelos: [
      'If the store does not refund my money today, I will file a formal complaint with consumer protection.',
      'If the store refuses to return my money today, I will ask to speak directly with the district manager.'
    ]
  },
  {
    id: 'conditionals-02',
    tema: 'conditionals',
    nivel: 'B1',
    consigna: 'Adviértele a tu casero qué harás antes de pagar la renta usando primer condicional negativo. El auxiliar «don\'t» fija un plazo real y evita traducir el subjuntivo español con pasado o «would».',
    situacion: 'Llevas diez días reportándole al casero una gotera justo encima del tablero eléctrico de tu departamento y mañana vence la renta del mes.',
    molde: "If you don't ___ before Friday, I will ___ and deduct it from ___.",
    modelos: [
      "If you don't send an electrician before Friday, I will hire one myself and deduct it from next month's rent.",
      "If you don't fix that ceiling leak before Friday, I will call a certified technician and deduct it from the rent."
    ]
  },
  {
    id: 'conditionals-03',
    tema: 'conditionals',
    nivel: 'B1',
    consigna: 'Negocia días de trabajo remoto en la entrevista usando segundo condicional. El pasado simple tras «if» propone un escenario hipotético con cortesía y evita meter «would» en la cláusula condicional.',
    situacion: 'Te ofrecen una vacante con buen sueldo, pero la oficina queda a casi dos horas de tu casa en hora pico y el puesto exige ir de lunes a viernes.',
    molde: 'If the company ___ two remote days a week, I would ___ because ___.',
    modelos: [
      'If the company offered two remote days a week, I would accept right away because the daily commute is exhausting.',
      'If the company allowed two remote days a week, I would sign the contract today because I focus better without traffic.'
    ]
  },
  {
    id: 'conditionals-04',
    tema: 'conditionals',
    nivel: 'B1',
    consigna: 'Aconséjale a tu primo no endeudarse usando «If I were you». El subjuntivo «were» es la fórmula estándar para dar consejo hipotético y evita los calcos «If I was» formal o «If I would be you».',
    situacion: 'En la cena familiar del domingo tu primo cuenta que piensa sacar un crédito carísimo a cinco años para comprarse un auto deportivo usado que gasta mucha gasolina.',
    molde: "If I were you, I wouldn't ___ because ___.",
    modelos: [
      "If I were you, I wouldn't sign that car loan because the monthly interest will eat half your paycheck.",
      "If I were you, I wouldn't buy an old sports car because spare parts and premium gas cost way too much."
    ]
  },
  {
    id: 'conditionals-05',
    tema: 'conditionals',
    nivel: 'B1',
    consigna: 'Pide cambio de horario a control escolar combinando «if» en presente con «could». Esta combinación mantiene real la posibilidad de cupo con tono respetuoso y evita inventar la forma imposible «will can».',
    situacion: 'Al inscribir tus materias en la universidad se llenó el laboratorio matutino y el único grupo abierto se empalma con tu horario de servicio social.',
    molde: 'If a spot ___ in the morning lab, could you ___ so I can ___?',
    modelos: [
      'If a spot opens up in the morning lab, could you move my registration so I can finish my social service?',
      'If a spot becomes available in the morning lab, could you switch my enrollment so I can keep my afternoon shift?'
    ]
  },
  {
    id: 'conditionals-06',
    tema: 'conditionals',
    nivel: 'B2',
    consigna: 'Reclama la falta de aviso con el tercer condicional. El pasado perfecto tras «if» junto con «would have» señala un contratiempo pasado ya irreversible y evita duplicar «would have» en las dos cláusulas.',
    situacion: 'Llegaste a las siete de la mañana con el camión de mudanza a tu edificio nuevo, pero administración no te deja subir muebles porque nadie apartó el elevador de carga.',
    molde: 'If the office had ___ about the freight elevator, we would have ___ instead of ___.',
    modelos: [
      'If the office had told us about the freight elevator, we would have booked a Tuesday slot instead of coming today.',
      'If the office had warned me about the freight elevator, we would have reserved it last week instead of blocking the driveway.'
    ]
  },
  {
    id: 'conditionals-07',
    tema: 'conditionals',
    nivel: 'B2',
    consigna: 'Pon tus condiciones para prestar tu equipo usando «as long as». Con presente simple impone un requisito indispensable para el futuro y evita usar «will» después del conector condicional.',
    situacion: 'Un compañero del taller de fotografía te pide prestada tu cámara profesional para cubrir una boda el sábado, y la última vez que prestaste un tripié te lo entregaron roto.',
    molde: 'I will lend you my camera as long as you ___ and ___ on Monday morning.',
    modelos: [
      'I will lend you my camera as long as you keep it in the padded case and return it on Monday morning.',
      'I will lend you my camera as long as you cover any repair costs and bring it back on Monday morning.'
    ]
  },
  {
    id: 'conditionals-08',
    tema: 'conditionals',
    nivel: 'B2',
    consigna: 'Justifica tu cambio de cita médica usando «unless» con verbo afirmativo. «Unless» ya concentra el sentido de «a menos que» y evita caer en una doble negación incorrecta como «unless I wasn\'t».',
    situacion: 'Amaneciste con fiebre alta el día de tu limpieza dental y la recepcionista del consultorio quiere cobrarte penalización por no cancelar con veinticuatro horas de anticipación.',
    molde: "I wouldn't ask to reschedule today unless I ___, so could you ___?",
    modelos: [
      "I wouldn't ask to reschedule today unless I had a high fever, so could you waive the cancellation fee this once?",
      "I wouldn't ask to reschedule today unless I were genuinely contagious, so could you move my appointment to next Thursday?"
    ]
  },
  {
    id: 'conditionals-09',
    tema: 'conditionals',
    nivel: 'C1',
    consigna: 'Reclama en el mostrador de la aerolínea usando un condicional mixto de pasado a presente. Enlaza una demora ya ocurrida («hadn\'t») con tu situación actual («wouldn\'t be») y evita usar «wouldn\'t have been» cuando sigues varado ahora.',
    situacion: 'Son las once de la noche y estás atorado en un aeropuerto de escala sin ropa limpia porque tu primer avión despegó con hora y media de retraso y perdiste la conexión.',
    molde: "If the first flight hadn't ___, I wouldn't be ___ right now without ___.",
    modelos: [
      "If the first flight hadn't left ninety minutes late, I wouldn't be standing at this counter right now without clean clothes.",
      "If the first flight hadn't sat on the runway so long, I wouldn't be stuck here right now without my checked bag."
    ]
  },
  {
    id: 'conditionals-10',
    tema: 'conditionals',
    nivel: 'C1',
    consigna: 'Redacta la conclusión de una auditoría usando tercer condicional invertido con «Had we». La inversión aporta registro ejecutivo formal al sustituir «if» y evita el error grave de conservar «Had if we».',
    situacion: 'En la junta trimestral de compras descubres que una cláusula de renovación automática duplicó las tarifas de soporte técnico y dejas una nota preventiva en el reporte.',
    molde: 'Had we ___ before signing, we could have ___ and saved ___.',
    modelos: [
      'Had we reviewed the maintenance annex before signing, we could have capped the support fees and saved half our quarterly budget.',
      'Had we spotted that renewal clause before signing, we could have negotiated a fixed rate and saved thousands in extra charges.'
    ]
  },

  /* ==================== 2 · USED TO ==================== */
  {
    id: 'used-to-01',
    tema: 'used-to',
    nivel: 'B1',
    consigna: 'Cuéntale a un vecino nuevo cómo era tu cuadra antes usando «used to». Esta forma expresa un estado pasado que ya desapareció y evita confundirlo con el falso amigo «usually», que solo sirve en presente.',
    situacion: 'Platicas en la banqueta con alguien que acaba de mudarse a tu edificio y le describes cómo lucía esa misma calle hace diez años, antes de que abrieran tantos cafés.',
    molde: 'This street used to ___, back before ___ moved into the neighborhood.',
    modelos: [
      'This street used to have a family bakery on the corner, back before all these trendy cafes moved into the neighborhood.',
      'This street used to be completely quiet on Sundays, back before the new apartment towers moved into the neighborhood.'
    ]
  },
  {
    id: 'used-to-02',
    tema: 'used-to',
    nivel: 'B1',
    consigna: 'Explícale al médico qué rutina nocturna dejaste contrastando «used to» con «but now». El contraste deja claro que el hábito terminó por completo y evita escribir «use to» sin «-d» en afirmaciones.',
    situacion: 'Acudes a consulta por problemas de insomnio y el doctor te pregunta qué costumbres tenías en las noches durante el semestre pasado.',
    molde: 'I used to ___ every night, but now I ___ after six.',
    modelos: [
      'I used to drink three cups of black coffee every night, but now I switch to chamomile tea after six.',
      'I used to answer work messages in bed every night, but now I leave my phone charging outside after six.'
    ]
  },
  {
    id: 'used-to-03',
    tema: 'used-to',
    nivel: 'B1',
    consigna: 'Comenta qué servicio no existía antes en el taller usando «didn\'t use to». Con el auxiliar «didn\'t» el verbo regresa a su forma base sin «-d» y evita el error ortográfico clásico «didn\'t used to».',
    situacion: 'Llevas tu coche a afinación al taller mecánico de tu colonia y te sorprende ver una terminal bancaria porque durante años solo aceptaron efectivo.',
    molde: "This repair shop didn't use to ___, so I always had to ___ beforehand.",
    modelos: [
      "This repair shop didn't use to take credit cards, so I always had to stop by an ATM beforehand.",
      "This repair shop didn't use to issue digital tax receipts, so I always had to request a stamped note beforehand."
    ]
  },
  {
    id: 'used-to-04',
    tema: 'used-to',
    nivel: 'B1',
    consigna: 'Pregúntale a una excompañera por una actividad de la preparatoria usando «Did you use to...?». El auxiliar «did» absorbe la marca de pasado y evita tanto «Did you used to» como la inversión arcaica «Used you to».',
    situacion: 'En el vagón del metro reconoces a una chava que iba en tu misma prepa y quieres confirmar si ella participaba en los talleres culturales de los viernes.',
    molde: 'Excuse me, did you use to ___ when we ___ back in high school?',
    modelos: [
      'Excuse me, did you use to run the stage lights when we were in drama club back in high school?',
      'Excuse me, did you use to play acoustic guitar when we had music workshops on Fridays back in high school?'
    ]
  },
  {
    id: 'used-to-05',
    tema: 'used-to',
    nivel: 'B1',
    consigna: 'Muéstrale al nuevo practicante cómo se hacía antes el inventario usando «We used to». Describe una práctica laboral reemplazada con verbo en forma base y evita mezclarla con «were used to», que significa estar acostumbrado.',
    situacion: 'Estás capacitando a un becario en el almacén con el nuevo lector óptico y le cuentas cuánto tardaban antes registrando las cajas a mano.',
    molde: 'We used to ___ by hand every Friday, and it always ___ until dark.',
    modelos: [
      'We used to count every spare box by hand every Friday, and it always kept the whole crew here until dark.',
      'We used to copy serial numbers into notebooks by hand every Friday, and it always delayed our closing shift until dark.'
    ]
  },
  {
    id: 'used-to-06',
    tema: 'used-to',
    nivel: 'B2',
    consigna: 'Explica cómo va tu adaptación al horario nocturno con «getting used to» más gerundio. Aquí «to» es preposición y exige un verbo en «-ing», lo que evita el error frecuente de poner infinitivo («getting used to work»).',
    situacion: 'Cumples tres semanas cubriendo soporte técnico de madrugada para clientes en Asia y tu supervisora te pregunta cómo te sientes con el cambio de rutina.',
    molde: "I'm slowly getting used to ___, although ___ still feels strange.",
    modelos: [
      "I'm slowly getting used to answering urgent tickets at midnight, although eating lunch at three in the morning still feels strange.",
      "I'm slowly getting used to sleeping behind blackout curtains at noon, although missing weekday dinners at home still feels strange."
    ]
  },
  {
    id: 'used-to-07',
    tema: 'used-to',
    nivel: 'B2',
    consigna: 'Tranquiliza a tu colega extranjera usando «aren\'t used to» seguido de «-ing». «Be used to» describe falta de costumbre en el presente y evita usar «didn\'t use to», que hablaría de un hábito pasado.',
    situacion: 'Llevaste a comer a una compañera canadiense a una fonda en Coyoacán; le puso mucha salsa verde a su taco pensando que era aguacate y se enchiló.',
    molde: "Don't feel bad; most visitors aren't used to ___ because ___ looks harmless.",
    modelos: [
      "Don't feel bad; most visitors aren't used to eating raw serrano salsa because the pale green color looks harmless.",
      "Don't feel bad; most visitors aren't used to trying spicy table sauces here because that creamy texture looks harmless."
    ]
  },
  {
    id: 'used-to-08',
    tema: 'used-to',
    nivel: 'B2',
    consigna: 'Contrasta tu vida familiar previa con tu independencia actual uniendo «used to» y «get used to». Combinar verbo base en la primera mitad y gerundio en la segunda fija la diferencia entre pasado y adaptación sin confundir sus estructuras.',
    situacion: 'Te mudaste por primera vez a un departamento compartido con dos compañeros y le escribes a tu hermana sobre lo que más trabajo te costó aprender a organizar.',
    molde: 'At home I used to ___, so it took me weeks to get used to ___.',
    modelos: [
      'At home I used to find groceries in the fridge, so it took me weeks to get used to splitting every receipt.',
      'At home I used to have my own bathroom, so it took me weeks to get used to coordinating morning shower times.'
    ]
  },
  {
    id: 'used-to-09',
    tema: 'used-to',
    nivel: 'C1',
    consigna: 'Escribe una línea de homenaje combinando «used to» para un estado estable y «would» para una acción repetida. Esta distinción suena natural en narración formal y evita el error avanzado de usar «would» con verbos de estado como «live» o «have».',
    situacion: 'Te pidieron leer una breve semblanza en la comida de jubilación de una profesora de química que tenía su cubículo junto al jardín norte y cada viernes les invitaba café.',
    molde: 'She used to ___ near the north garden, and every Friday she would ___ for students who stayed late.',
    modelos: [
      'She used to have a sunny office near the north garden, and every Friday she would brew cinnamon coffee for students who stayed late.',
      'She used to live two blocks near the north garden, and every Friday she would bring warm pastries for students who stayed late.'
    ]
  },
  {
    id: 'used-to-10',
    tema: 'used-to',
    nivel: 'C1',
    consigna: 'Reflexiona sobre tu crecimiento profesional usando «never used to». Al negar con «never» sin el auxiliar «did», el verbo conserva la «-d» final en registro culto y evita la ultracorrección errónea «never use to».',
    situacion: 'En tu evaluación anual de desempeño para subir a líder técnico explicas qué te costaba delegar antes de coordinar tu primer lanzamiento importante.',
    molde: 'I never used to ___ until leading that launch showed me how much ___.',
    modelos: [
      'I never used to hand off client calls early until leading that launch showed me how much autonomy speeds up delivery.',
      'I never used to push back on vague deadlines until leading that launch showed me how much hidden scope drains a team.'
    ]
  },

  /* ==================== 3 · COMPARATIVES ==================== */
  {
    id: 'comparatives-01',
    tema: 'comparatives',
    nivel: 'B1',
    consigna: 'Compara dos paquetes de internet residencial para pedir un descuento telefónico. Aplica «-er» en adjetivos cortos o «more» en largos seguidos de «than», evitando calcos del español como «more fast than» o «cheaper that».',
    situacion: 'Llamas al área de retención de tu proveedor de internet porque otra compañía acaba de instalar fibra óptica en tu calle a mejor precio.',
    molde: 'Their fiber plan is ___ than yours, and the upload speed is ___ too.',
    modelos: [
      'Their fiber plan is twenty percent cheaper than yours, and the upload speed is much faster for video calls too.',
      'Their fiber plan is far more reliable than yours, and the upload speed is noticeably steadier during evening storms too.'
    ]
  },
  {
    id: 'comparatives-02',
    tema: 'comparatives',
    nivel: 'B1',
    consigna: 'Explica por qué eliges una mochila sobre otra combinando «isn\'t as... as» y «more». Entre «as... as» el adjetivo va siempre en forma simple, evitando el error común de insertar un comparativo dentro («as bigger as»).',
    situacion: 'Estás en una tienda de campismo probándote dos mochilas para irte una semana en camión a Oaxaca y le dices a tu amiga por qué prefieres la gris.',
    molde: "The gray backpack isn't as ___ as the black one, but the straps feel much more ___.",
    modelos: [
      "The gray backpack isn't as roomy as the black one, but the straps feel much more comfortable on my shoulders.",
      "The gray backpack isn't as light as the black one, but the straps feel much more solid when it is full."
    ]
  },
  {
    id: 'comparatives-03',
    tema: 'comparatives',
    nivel: 'B1',
    consigna: 'Escribe una reseña comparando dos lavanderías con los intensificadores «much» y «a lot». Ambos refuerzan de manera idiomática cualquier comparativo y evitan el error típico de hispanohablantes de escribir «very quicker» o «very more clean».',
    situacion: 'Fuiste a lavar edredones a una lavandería de autoservicio recién abierta y dejas un comentario útil en el mapa comparándola con el local viejo de la calle Morelos.',
    molde: 'These dryers are much ___ than the ones on Morelos Street, and waiting here is a lot ___ too.',
    modelos: [
      'These dryers are much quicker than the ones on Morelos Street, and waiting here is a lot safer at night too.',
      'These dryers are much quieter than the ones on Morelos Street, and waiting here is a lot more pleasant with fans too.'
    ]
  },
  {
    id: 'comparatives-04',
    tema: 'comparatives',
    nivel: 'B1',
    consigna: 'Reporta la mejoría de tu mascota usando el comparativo irregular «better» y «less» con un sustantivo incontable. «Better» sustituye al inexistente «more good» y «less» acompaña sustantivos no contables sin confundirse con «fewer».',
    situacion: 'Hace quince días el veterinario le cambió el alimento a tu perro adulto y le mandas un mensaje de seguimiento contando cómo reaccionó.',
    molde: 'His digestion looks much better than last week, and he seems to have less ___ after ___.',
    modelos: [
      'His digestion looks much better than last week, and he seems to have less joint stiffness after our morning walks.',
      'His digestion looks much better than last week, and he seems to have less stomach discomfort after eating his evening portion.'
    ]
  },
  {
    id: 'comparatives-05',
    tema: 'comparatives',
    nivel: 'B1',
    consigna: 'Recomienda una sede de examen usando «fewer» con sustantivo plural contable. En inglés cuidado «fewer» cuenta elementos individuales («takers», «delays») y evita el uso impreciso de «less» ante plurales contables.',
    situacion: 'En tu grupo de estudio deciden si presentar el examen de certificación en la sede del centro el sábado temprano o en la sede del periférico entre semana.',
    molde: 'The downtown center usually has fewer ___ than the south venue, and it is easier to ___ by subway.',
    modelos: [
      'The downtown center usually has fewer test takers than the south venue, and it is easier to reach early by subway.',
      'The downtown center usually has fewer noise distractions than the south venue, and it is easier to find on Saturday by subway.'
    ]
  },
  {
    id: 'comparatives-06',
    tema: 'comparatives',
    nivel: 'B2',
    consigna: 'Explícale al cliente el riesgo de seguir cambiando datos mediante «The more..., the...». La doble cláusula encabezada por «the» expresa proporción directa y evita calcar del español «While more changes, more difficult».',
    situacion: 'Diseñas como independiente el menú impreso de una cafetería; el dueño exige mandar a imprenta mañana, pero sigue corrigiendo precios por mensaje cada dos horas.',
    molde: 'The more ___ we add at the last minute, the ___ it becomes to send clean files to print.',
    modelos: [
      'The more price updates we add at the last minute, the harder it becomes to send clean files to print.',
      'The more seasonal items we add at the last minute, the riskier it becomes to send clean files to print.'
    ]
  },
  {
    id: 'comparatives-07',
    tema: 'comparatives',
    nivel: 'B2',
    consigna: 'Compara el deducible de dos seguros médicos con la proporción «twice as... as». Los multiplicadores en inglés envuelven un adjetivo en grado base y evitan mezclar estructuras en «twice higher than» o «two times more expensive that».',
    situacion: 'Revisas en la mesa con tu pareja dos cotizaciones de seguro de gastos médicos mayores y le explicas la trampa oculta en la póliza más barata.',
    molde: 'The basic policy looks tempting, yet its deductible is almost twice as ___ as the mid-tier plan if ___.',
    modelos: [
      'The basic policy looks tempting, yet its deductible is almost twice as high as the mid-tier plan if you need surgery.',
      'The basic policy looks tempting, yet its deductible is almost twice as costly as the mid-tier plan if an emergency happens.'
    ]
  },
  {
    id: 'comparatives-08',
    tema: 'comparatives',
    nivel: 'B2',
    consigna: 'Evalúa el nuevo diseño móvil matizando con «slightly» frente a «far». Estos adverbios gradúan con exactitud una mejora pequeña frente a una brecha grande y evitan redundancias como «more faster» o adjetivos ambiguos.',
    situacion: 'En la revisión semanal de producto probaste la nueva pantalla de pago en un celular pequeño y das retroalimentación honesta frente a la aplicación líder.',
    molde: 'Our new checkout screen is slightly ___ than before, but it is still far ___ than what competitors offer.',
    modelos: [
      'Our new checkout screen is slightly clearer than before, but it is still far slower than what competitors offer.',
      'Our new checkout screen is slightly cleaner than before, but it is still far clunkier on budget phones than what competitors offer.'
    ]
  },
  {
    id: 'comparatives-09',
    tema: 'comparatives',
    nivel: 'C1',
    consigna: 'Desinfla la publicidad engañosa de un curso usando «nowhere near as... as». Esta locución enfatiza que algo queda lejísimos de lo prometido con naturalidad avanzada y evita frases torpes como «not by far so good how».',
    situacion: 'Un compañero del trabajo quiere endeudarse para pagar un diplomado en línea de análisis de datos que tú cursaste el año pasado y que dejó mucho que desear.',
    molde: 'Honestly, the live mentoring is nowhere near as ___ as their ads claim, and the job board is ___ than public forums.',
    modelos: [
      'Honestly, the live mentoring is nowhere near as personalized as their ads claim, and the job board is no better than public forums.',
      'Honestly, the live mentoring is nowhere near as thorough as their ads claim, and the job board is less active than public forums.'
    ]
  },
  {
    id: 'comparatives-10',
    tema: 'comparatives',
    nivel: 'C1',
    consigna: 'Destaca el mérito académico en una carta formal usando «all the more» más adjetivo y «given that». Subraya por qué una circunstancia adversa engrandece un logro («tanto más notable») y evita calcar «even more admirable why».',
    situacion: 'Redactas en inglés una carta de recomendación para posgrado sobre una tesista que mantuvo excelencia académica mientras sostenía un empleo de tiempo completo.',
    molde: 'Her thesis research is all the more ___ given that she ___ throughout her senior year.',
    modelos: [
      'Her thesis research is all the more impressive given that she worked full-time night shifts at a clinic throughout her senior year.',
      'Her thesis research is all the more remarkable given that she supported her younger siblings on a full-time salary throughout her senior year.'
    ]
  },

  /* ==================== 4 · PASSIVE ==================== */
  {
    id: 'passive-01',
    tema: 'passive',
    nivel: 'B1',
    consigna: 'Describe cómo llegó tu pedido dañado usando voz pasiva en pasado simple («was» + participio). Pone el foco en el paquete cuando desconoces al responsable y evita omitir «was» («the tape torn») o conjugar mal el participio.',
    situacion: 'Recoges en portería un monitor que compraste en línea, pero la cinta de seguridad viene abierta y una esquina del cartón está empapada.',
    molde: 'The security tape was ___ before delivery, and one corner of the box was ___ during transit.',
    modelos: [
      'The security tape was torn open before delivery, and one corner of the box was soaked with rainwater during transit.',
      'The security tape was sliced cleanly before delivery, and one corner of the box was crushed completely flat during transit.'
    ]
  },
  {
    id: 'passive-02',
    tema: 'passive',
    nivel: 'B1',
    consigna: 'Avisa del corte programado de agua usando pasiva con «will be» y presente pasivo tras «while». Destaca el servicio afectado en tono institucional y evita usar voz activa sin agente o meter «will» dentro de la cláusula temporal con «while».',
    situacion: 'Eres tesorero de tu edificio y redactas un aviso en el chat vecinal para dos inquilinos extranjeros porque mañana lavarán la cisterna.',
    molde: 'The main water supply will be ___ at eight tomorrow while the underground tank is ___ by maintenance.',
    modelos: [
      'The main water supply will be shut off at eight tomorrow while the underground tank is scrubbed by maintenance.',
      'The main water supply will be suspended at eight tomorrow while the underground tank is disinfected by maintenance.'
    ]
  },
  {
    id: 'passive-03',
    tema: 'passive',
    nivel: 'B1',
    consigna: 'Reclama al banco un cobro doble usando pasiva en presente perfecto («has been» + participio). Conecta el cargo reciente con tu saldo retenido hoy y evita olvidar «been» («my card has charged»), que volvería activa la frase.',
    situacion: 'Revisas la aplicación del banco tras pagar la despensa del supermercado y notas que la terminal descontó exactamente la misma cantidad dos veces.',
    molde: "My debit card has been ___ twice for the same grocery receipt, and the duplicate hold hasn't been ___ yet.",
    modelos: [
      "My debit card has been charged twice for the same grocery receipt, and the duplicate hold hasn't been released yet.",
      "My debit card has been billed twice for the same grocery receipt, and the duplicate hold hasn't been reversed yet."
    ]
  },
  {
    id: 'passive-04',
    tema: 'passive',
    nivel: 'B1',
    consigna: 'Indica las reglas de seguridad de la planta con pasiva en presente y con «must be». Comunica normas generales sin sonar brusco («you must wear») y evita insertar «to» después del modal («must to be worn»).',
    situacion: 'Recibes a dos auditores extranjeros en la caseta de entrada de una fábrica de autopartes en Querétaro antes de pasarlos a la línea de ensamble.',
    molde: 'Visitor badges are ___ at the guardhouse, and safety goggles must be ___ inside all production bays.',
    modelos: [
      'Visitor badges are issued at the guardhouse, and safety goggles must be worn inside all production bays.',
      'Visitor badges are scanned at the guardhouse, and safety goggles must be kept on inside all production bays.'
    ]
  },
  {
    id: 'passive-05',
    tema: 'passive',
    nivel: 'B1',
    consigna: 'Aclara la entrega de un libro en biblioteca usando pasiva en pasado simple con fecha cerrada. Coloca el ejemplar y el cargo al centro del reclamo sin acusar al bibliotecario, evitando mezclar presente perfecto con «last Wednesday».',
    situacion: 'El sistema de tu universidad te bloqueó la reinscripción por un supuesto adeudo de un libro que depositaste en el buzón nocturno el miércoles pasado.',
    molde: 'That thermodynamics book was ___ in the drop box last Wednesday, yet a late fine was still ___ to my record.',
    modelos: [
      'That thermodynamics book was placed in the drop box last Wednesday, yet a late fine was still added to my record.',
      'That thermodynamics book was returned in the drop box last Wednesday, yet a late fine was still charged to my record.'
    ]
  },
  {
    id: 'passive-06',
    tema: 'passive',
    nivel: 'B2',
    consigna: 'Explícale al huésped qué ocurre ahora mismo usando pasiva continua («are being» / «is being»). «Being» más participio subraya que la reparación está en curso y es pasajera, evitando omitir «being», lo cual sonaría a rutina fija.',
    situacion: 'Atiendes la recepción de un hotel pequeño y un huésped baja molesto porque llevan veinte minutos reparando tuberías justo arriba de su cuarto.',
    molde: 'Two copper pipes on the fourth floor are being ___ this morning, so your reservation is being ___ to a garden suite.',
    modelos: [
      'Two copper pipes on the fourth floor are being replaced this morning, so your reservation is being upgraded to a garden suite.',
      'Two copper pipes on the fourth floor are being sealed this morning, so your reservation is being moved to a garden suite.'
    ]
  },
  {
    id: 'passive-07',
    tema: 'passive',
    nivel: 'B2',
    consigna: 'Reclama una notificación omitida con pasiva modal perfecta («should have been» + participio). Señala una obligación pasada incumplida por la empresa y evita errores de auxiliar como «should had been» o «should been».',
    situacion: 'Le robaron el espejo lateral a tu auto en una pensión y la aseguradora rechaza el siniestro diciendo que tu póliza venció ayer sin haberte avisado.',
    molde: "I should have been ___ thirty days before expiration, and auto-renewal shouldn't have been ___ without my approval.",
    modelos: [
      "I should have been notified by email thirty days before expiration, and auto-renewal shouldn't have been canceled without my approval.",
      "I should have been warned in writing thirty days before expiration, and auto-renewal shouldn't have been turned off without my approval."
    ]
  },
  {
    id: 'passive-08',
    tema: 'passive',
    nivel: 'B2',
    consigna: 'Pide salir temprano usando la pasiva causativa «get + objeto + participio». Esta construcción indica que encargarás el arreglo a un oficio especializado y evita decir «shorten my sleeves», que implicaría coserlas tú mismo.',
    situacion: 'Mañana firmas como testigo en la boda civil de tu mejor amigo, las mangas de tu saco te quedan larguísimas y avisas en la oficina que irás al sastre antes de que cierre.',
    molde: "I need to leave thirty minutes early today to get my ___ before tomorrow's civil ceremony.",
    modelos: [
      "I need to leave thirty minutes early today to get my suit sleeves shortened downtown before tomorrow's civil ceremony.",
      "I need to leave thirty minutes early today to get my jacket pressed and fitted before tomorrow's civil ceremony."
    ]
  },
  {
    id: 'passive-09',
    tema: 'passive',
    nivel: 'C1',
    consigna: 'Redacta un aviso prudente de ciberseguridad con pasiva impersonal de reporte e infinitivo perfecto («is believed to have been»). Mantiene rigor cauteloso ante un incidente pasado aún bajo peritaje y evita calcar «it says that was hacked».',
    situacion: 'Trabajas en tecnología y envías una nota ejecutiva sobre una intrusión ocurrida el fin de semana en un proveedor externo de nómina que todavía se está auditando.',
    molde: 'An external payroll server is believed to have been ___ over the weekend, though no tax files appear to have been ___.',
    modelos: [
      'An external payroll server is believed to have been breached over the weekend, though no tax files appear to have been leaked.',
      'An external payroll server is believed to have been compromised over the weekend, though no tax files appear to have been copied.'
    ]
  },
  {
    id: 'passive-10',
    tema: 'passive',
    nivel: 'C1',
    consigna: 'Impugna el aumento de cuota empleando gerundio pasivo tras preposición («without being» y «on being» + participio). En inglés toda preposición exige «-ing» y la voz pasiva requiere «being», evitando el calco «without to be notified».',
    situacion: 'El gimnasio donde pagas membresía anual subió tu cargo domiciliado sin previo aviso y mandas un correo formal a gerencia exigiendo la tarifa contratada.',
    molde: 'No member should face a fee hike without being ___ in writing, so I insist on being ___ at my signed rate.',
    modelos: [
      'No member should face a fee hike without being notified in writing, so I insist on being billed at my signed rate.',
      'No member should face a fee hike without being consulted in writing, so I insist on being kept at my signed rate.'
    ]
  },

  /* ==================== 5 · REPORTED SPEECH ==================== */
  {
    id: 'reported-speech-01',
    tema: 'reported-speech',
    nivel: 'B1',
    consigna: 'Cuéntale a tu pareja el diagnóstico del técnico usando «told me that» con verbos en pasado. «Tell» lleva pronombre objeto directo sin preposición y con retroceso temporal, evitando los errores clásicos «said me» y «told to me».',
    situacion: 'Tu pareja estaba con audífonos en una videollamada cuando vino el plomero a revisar el boiler del departamento y al colgar te pregunta qué dijo.',
    molde: 'The plumber told me that the water heater ___ a new valve and that the spare part ___ still available.',
    modelos: [
      'The plumber told me that the water heater needed a new valve and that the spare part was still available.',
      'The plumber told me that the water heater had a worn valve and that the spare part remained still available.'
    ]
  },
  {
    id: 'reported-speech-02',
    tema: 'reported-speech',
    nivel: 'B1',
    consigna: 'Resume las preguntas cerradas de recursos humanos con «asked me whether / if» y orden sujeto-verbo. En estilo indirecto desaparece la inversión de pregunta y el signo final, evitando escribir «asked me if could I start?».',
    situacion: 'Un amigo te recomendó en su empresa; acabas de terminar la llamada filtro con la reclutadora y le mandas mensaje contando qué te preguntó.',
    molde: 'The recruiter asked me whether I could ___ in two weeks and if I ___ open to occasional travel.',
    modelos: [
      'The recruiter asked me whether I could start in two weeks and if I was open to occasional travel.',
      'The recruiter asked me whether I could relocate in two weeks and if I felt open to occasional travel.'
    ]
  },
  {
    id: 'reported-speech-03',
    tema: 'reported-speech',
    nivel: 'B1',
    consigna: 'Transmite las indicaciones médicas reportando imperativos con «told her to» y «not to». El inglés convierte órdenes y prohibiciones en infinitivos limpios, evitando calcar el subjuntivo español «told her that she didn\'t eat».',
    situacion: 'Llamaste al laboratorio clínico para pedir los requisitos de los análisis de sangre de tu mamá y se los resumes en inglés a tu hermano que estudia medicina en el extranjero.',
    molde: 'The lab assistant told her to ___ only plain water and not to ___ for twelve hours.',
    modelos: [
      'The lab assistant told her to drink only plain water and not to eat solid food for twelve hours.',
      'The lab assistant told her to sip only plain water and not to take morning supplements for twelve hours.'
    ]
  },
  {
    id: 'reported-speech-04',
    tema: 'reported-speech',
    nivel: 'B1',
    consigna: 'Repite preguntas abiertas en estilo indirecto conservando «how long» y «where» con orden afirmativo en pasado. Al reportar se elimina el auxiliar interrogativo «did» y se retrocede un tiempo verbal, evitando «asked me where did I stay».',
    situacion: 'Durante tu cita de visa te pasan a una segunda ventanilla y el supervisor te pide decirle exactamente qué te acababa de preguntar el primer oficial consular.',
    molde: 'The first officer asked me how long I had ___ at my company and where I ___ during my trip.',
    modelos: [
      'The first officer asked me how long I had worked at my company and where I planned to stay during my trip.',
      'The first officer asked me how long I had been at my company and where I would lodge during my trip.'
    ]
  },
  {
    id: 'reported-speech-05',
    tema: 'reported-speech',
    nivel: 'B1',
    consigna: 'Reclama la promesa incumplida cambiando el «will» original por «would» tras «said that». El retroceso a «would» marca que hablas de un compromiso hecho días atrás y evita dejar «will» cuando el plazo ya venció.',
    situacion: 'El lunes pagaste unos lentes graduados porque el vendedor aseguró tenerlos listos hoy jueves antes de tu viaje en carretera, pero en mostrador dicen que aún siguen en taller.',
    molde: 'On Monday the clerk said that my glasses would ___ by Thursday afternoon, so I ___ before driving out.',
    modelos: [
      'On Monday the clerk said that my glasses would be ready by Thursday afternoon, so I stopped by before driving out.',
      'On Monday the clerk said that my glasses would arrive here by Thursday afternoon, so I came straight before driving out.'
    ]
  },
  {
    id: 'reported-speech-06',
    tema: 'reported-speech',
    nivel: 'B2',
    consigna: 'Resume la propuesta técnica en la minuta usando «suggested» seguido de gerundio («-ing»). «Suggest» nunca acepta pronombre objeto más infinitivo, por lo que esta estructura evita el error muy común «suggested us to hire».',
    situacion: 'Redactas el resumen de la asamblea vecinal para una propietaria estadounidense sobre lo que recomendó el arquitecto para impermeabilizar la azotea antes de junio.',
    molde: 'At the meeting, the architect suggested ___ before the rainy season and splitting the bill ___ over three months.',
    modelos: [
      'At the meeting, the architect suggested sealing the roof cracks before the rainy season and splitting the bill equally over three months.',
      'At the meeting, the architect suggested hiring a certified crew before the rainy season and splitting the bill per unit over three months.'
    ]
  },
  {
    id: 'reported-speech-07',
    tema: 'reported-speech',
    nivel: 'B2',
    consigna: 'Defiende tu equipaje en sala de abordaje con «assured me that» y pasado perfecto («had already»). «Assure» exige mencionar a quién se aseguró («me») y el pasado perfecto ordena qué ocurrió primero, evitando «assured that» sin objeto.',
    situacion: 'En la puerta del avión quieren cobrarte equipaje documentado por tu mochila, aunque abajo en mostrador un agente ya la había medido y autorizado gratis.',
    molde: 'The desk agent downstairs assured me that my backpack ___ under the seat and that he had already ___ on my pass.',
    modelos: [
      'The desk agent downstairs assured me that my backpack fit under the seat and that he had already cleared it on my pass.',
      'The desk agent downstairs assured me that my backpack met the size rule and that he had already marked it on my pass.'
    ]
  },
  {
    id: 'reported-speech-08',
    tema: 'reported-speech',
    nivel: 'B2',
    consigna: 'Transmite la alerta de montaña usando «warned us not to» con verbo base y pasado continuo en la causa. Sintetiza una advertencia de riesgo con objeto directo («warned us») y evita construcciones rotas como «warned to us» o «warned that don\'t».',
    situacion: 'Estás en las faldas del Nevado de Toluca con amigos extranjeros; acabas de hablar con el guardabosques en la caseta y les traduces su aviso sobre la neblina.',
    molde: 'The ranger warned us not to ___ after noon because thick fog ___ across the upper ridge.',
    modelos: [
      'The ranger warned us not to hike the northern ridge after noon because thick fog was rolling rapidly across the upper ridge.',
      'The ranger warned us not to climb toward the crater after noon because thick fog was settling fast across the upper ridge.'
    ]
  },
  {
    id: 'reported-speech-09',
    tema: 'reported-speech',
    nivel: 'C1',
    consigna: 'Deja constancia escrita de tu respuesta usando «denied having» más participio pasado. El gerundio perfecto tras «deny» rechaza formalmente una acción previa y evita el error avanzado «denied to delete», pues «deny» no admite infinitivo.',
    situacion: 'En la revisión de un proyecto de software un compañero insinuó que tú borraste la rama compartida y mandas un correo formal al coordinador resumiendo la junta.',
    molde: 'During the review, I firmly denied having ___ and offered to share ___ from Tuesday evening.',
    modelos: [
      'During the review, I firmly denied having deleted the shared branch and offered to share the server logs from Tuesday evening.',
      'During the review, I firmly denied having overwritten any team files and offered to share my commit history from Tuesday evening.'
    ]
  },
  {
    id: 'reported-speech-10',
    tema: 'reported-speech',
    nivel: 'C1',
    consigna: 'Reporta la exigencia oficial usando «insisted that» con subjuntivo mandativo en forma base («remain», «be»). En inglés formal esta forma invariable expresa una orden obligatoria y evita conjugar «remained», que describiría un hecho ya ocurrido.',
    situacion: 'Ayudas a tu tía con los trámites de su cafetería y le escribes al socio inversionista qué ordenó el inspector de protección civil sobre la puerta trasera.',
    molde: 'The fire inspector insisted that the rear exit ___ unlocked during service hours and that an emergency sign be ___ immediately.',
    modelos: [
      'The fire inspector insisted that the rear exit remain unlocked during service hours and that an emergency sign be mounted immediately.',
      'The fire inspector insisted that the rear exit stay clear of crates during service hours and that an emergency sign be wired immediately.'
    ]
  },

  /* ==================== 6 · RELATIVE CLAUSES ==================== */
  {
    id: 'relative-clauses-01',
    tema: 'relative-clauses',
    nivel: 'B1',
    consigna: 'Identifica a la persona exacta en recepción usando una cláusula especificativa con «who» sin comas. Delimita de qué instructor hablas entre varios y evita usar «which» para personas o repetir el sujeto («who he teaches»).',
    situacion: 'Olvidaste tu credencial en los vestidores del deportivo y explicas en recepción cuál de los entrenadores del turno matutino te avisó que la guardaría.',
    molde: "I'm looking for the trainer who ___ at seven and ___ behind the reception desk.",
    modelos: [
      "I'm looking for the trainer who teaches indoor cycling at seven and left my badge behind the reception desk.",
      "I'm looking for the trainer who supervises the weight room at seven and stored my ID behind the reception desk."
    ]
  },
  {
    id: 'relative-clauses-02',
    tema: 'relative-clauses',
    nivel: 'B1',
    consigna: 'Recomienda un local nocturno usando «where» seguido de sujeto y verbo. «Where» funciona como «en donde» solo cuando ocurre una acción dentro del lugar y evita el error de omitir el sujeto tras «where» («where prints posters»).',
    situacion: 'Un compañero de intercambio de arquitectura necesita imprimir láminas a color a medianoche y le indicas qué centro de copiado frente a la facultad sigue abierto.',
    molde: "Across the main avenue there's a copy shop where you can ___ even after midnight without ___.",
    modelos: [
      "Across the main avenue there's a copy shop where you can plot large blueprints even after midnight without paying extra.",
      "Across the main avenue there's a copy shop where you can bind thick portfolios even after midnight without a reservation."
    ]
  },
  {
    id: 'relative-clauses-03',
    tema: 'relative-clauses',
    nivel: 'B1',
    consigna: 'Describe el accesorio defectuoso usando «that» como objeto directo de la cláusula relativa. El relativo ya sustituye al objeto dentro de la subordinada y evita el calco muy frecuente de repetir «it» («that we bought it»).',
    situacion: 'Escribes al soporte de garantías porque el adaptador de video que compraron la semana pasada para la sala de juntas apaga la pantalla apenas se entibia.',
    molde: 'The video adapter that we ___ last Tuesday cuts the signal whenever ___ gets warm.',
    modelos: [
      'The video adapter that we ordered for the boardroom last Tuesday cuts the signal whenever the metal casing gets warm.',
      'The video adapter that we connected to the main projector last Tuesday cuts the signal whenever the cable port gets warm.'
    ]
  },
  {
    id: 'relative-clauses-04',
    tema: 'relative-clauses',
    nivel: 'B1',
    consigna: 'Aclara la fecha exacta del descuento en nómina usando «when» después del día («the Friday when»). Enlaza con naturalidad un momento específico con lo ocurrido ese día y evita usar «where» para referencias de tiempo.',
    situacion: 'En tu recibo quincenal apareció un descuento por falta injustificada, pero ese viernes fuiste a renovar tu pasaporte con permiso firmado por tu jefe.',
    molde: 'That payroll deduction matches the Friday when I ___ and had already ___ to my manager.',
    modelos: [
      'That payroll deduction matches the Friday when I renewed my passport and had already handed the signed slip to my manager.',
      'That payroll deduction matches the Friday when I attended my consulate appointment and had already sent written notice to my manager.'
    ]
  },
  {
    id: 'relative-clauses-05',
    tema: 'relative-clauses',
    nivel: 'B1',
    consigna: 'Pide una herramienta cuyo nombre técnico no sabes describiendo su función con «that can». Esta estrategia resuelve vacíos de vocabulario con precisión natural y evita trabarte buscando un término especializado o omitir el relativo sujeto.',
    situacion: 'Estás en una ferretería en Texas buscando una llave delgada para apretar una tuerca oxidada en el hueco estrecho detrás de la tarja de la cocina.',
    molde: 'Do you sell a narrow wrench that can ___ in tight corners behind ___?',
    modelos: [
      'Do you sell a narrow wrench that can grip rusted metal nuts in tight corners behind a kitchen sink?',
      'Do you sell a narrow wrench that can reach loose water fittings in tight corners behind a deep cabinet?'
    ]
  },
  {
    id: 'relative-clauses-06',
    tema: 'relative-clauses',
    nivel: 'B2',
    consigna: 'Refiérete a la vecina afectada usando el relativo posesivo «whose» seguido directo del sustantivo poseído. «Whose» enlaza al dueño con el objeto dañado sin artículo intermedio y evita calcos imposibles como «who her table» o «that her awning».',
    situacion: 'La tormenta de anoche tiró una maceta pesada desde tu balcón hacia la terraza del primer piso y le cuentas a tu casero a quién le dejaste tus datos para pagar el daño.',
    molde: 'I left my phone number for the downstairs neighbor whose ___ was damaged by ___ last night.',
    modelos: [
      'I left my phone number for the downstairs neighbor whose glass patio table was damaged by my fallen flowerpot last night.',
      'I left my phone number for the downstairs neighbor whose canvas awning frame was damaged by my balcony planter last night.'
    ]
  },
  {
    id: 'relative-clauses-07',
    tema: 'relative-clauses',
    nivel: 'B2',
    consigna: 'Añade un dato relevante sobre tu proyecto con una cláusula explicativa entre comas introducida por «which». Cuando el antecedente ya está identificado y va entre comas, «which» es obligatorio y evita el error gramatical de usar «, that».',
    situacion: 'Aceptaron tu cartel técnico en un congreso estudiantil internacional y redactas una frase de resumen sobre el filtro de agua pluvial que instalaron en escuelas públicas.',
    molde: 'Our rainwater filter, which was ___ in three public schools, lowers maintenance costs by ___ a year.',
    modelos: [
      'Our rainwater filter, which was tested for six months in three public schools, lowers maintenance costs by forty percent a year.',
      'Our rainwater filter, which was built from recycled plastic in three public schools, lowers maintenance costs by half within a year.'
    ]
  },
  {
    id: 'relative-clauses-08',
    tema: 'relative-clauses',
    nivel: 'B2',
    consigna: 'Reclama el acceso a tus archivos usando preposición más «which» («to which we...»). Anteposicionar la preposición da tono formal a reclamos contractuales y evita dos errores: escribir «to that» o duplicar la preposición al final.',
    situacion: 'La plataforma donde emites tus facturas electrónicas actualizó sus planes y ocultó tus comprobantes XML de años anteriores pese a tener contrato anual vigente.',
    molde: 'Under the annual plan to which we ___ in January, five years of tax files ___ available without extra fees.',
    modelos: [
      'Under the annual plan to which we subscribed in January, five years of tax files should remain available without extra fees.',
      'Under the annual plan to which we committed in January, five years of tax files were guaranteed available without extra fees.'
    ]
  },
  {
    id: 'relative-clauses-09',
    tema: 'relative-clauses',
    nivel: 'C1',
    consigna: 'Sintetiza el resultado del reclutamiento usando cuantificador más «of whom» tras una coma. Esta estructura subordina con elegancia ejecutiva y evita el error de puntuación («comma splice») de pegar «, none of them had» sin conjunción.',
    situacion: 'Terminaste de entrevistar a seis aspirantes para analista de control de calidad en el laboratorio y mandas tu dictamen al director pidiendo reabrir la vacante.',
    molde: 'This week we interviewed six candidates, ___ of whom had hands-on experience with ___.',
    modelos: [
      'This week we interviewed six candidates, none of whom had hands-on experience with high-pressure liquid chromatography instruments.',
      'This week we interviewed six candidates, only one of whom had hands-on experience with sterile pharmaceutical sampling protocols.'
    ]
  },
  {
    id: 'relative-clauses-10',
    tema: 'relative-clauses',
    nivel: 'C1',
    consigna: 'Explica el mecanismo del préstamo usando el relativo formal «whereby» («mediante el cual»). Define con precisión cómo funciona una regla o convenio y evita traducciones literales incorrectas como «by the which» o un «where» ambiguo.',
    situacion: 'Coordinas un club de lectura bilingüe en una librería independiente y redactas la norma nueva de depósito reembolsable para que ningún ejemplar prestado se pierda.',
    molde: 'We set up a deposit rule whereby each member ___ and gets it back once ___.',
    modelos: [
      'We set up a deposit rule whereby each member leaves two hundred pesos and gets it back once the borrowed novel returns undamaged.',
      'We set up a deposit rule whereby each member registers one hardcover book and gets it back once the monthly swap cycle closes.'
    ]
  }
]);
