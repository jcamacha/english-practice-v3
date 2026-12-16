/* Gramática china · ampliación 1 (9 temas). Formato: ARQUITECTURA.md §5.4. */
App.contenido('gramatica-zh', [
  /* ==================== 1 · 结果补语 ==================== */
  {
    id: 'jieguo-buyu',
    tema: 'V + 懂/完/好/清楚/见/住',
    titulo: '补语 de resultado (entender, terminar, quedar bien)',
    regla: 'El complemento de resultado (结果补语) se pega directo al verbo (V + 懂/完/好/清楚/见/住) para indicar qué logró o en qué terminó la acción. En chino el verbo solo marca el intento («看» mirar, «找» buscar), mientras el complemento confirma el logro («看见» ver, «找到» encontrar). Error típico de hispanohablante: meter «了» entre el verbo y el complemento o negar el pasado con «不»; el orden correcto es «V + resultado + 了» y en pasado negativo «没 + V + resultado».',
    nota: 'Para decir que no lograste ver, oír o entender algo en un momento puntual, di «没看见», «没听见» o «没听懂». Con «完» y «好», el objeto va después de todo el bloque («写完作业了»).',
    fallos: [
      'Metí 了 o 没 entre el verbo y el complemento de resultado',
      'Usé 不 en lugar de 没 para negar un resultado en pasado',
      'Dejé el verbo solo (看, 听, 找) sin resultado cuando ya se concretó',
      'Elegí el complemento equivocado (por ej. 见 en vez de 懂 o 完 en vez de 好)',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Aclara qué parte no alcanzaste a captar y qué sí percibiste o entendiste usando «没 + V + 懂/见» frente a «V + 清楚/见 + 了». Coloca «没» antes del bloque completo y «了» después del complemento.',
        situacion: 'En una videollamada con mala señal, tu maestro explicó rápido una indicación y escribió algo en el pizarrón.',
        molde: '刚才那句话我没___，不过黑板上的字我___了。',
        vocabulario: [
          { hanzi: '刚才', pinyin: 'gāngcái', significado: 'hace un momento' },
          { hanzi: '听懂', pinyin: 'tīngdǒng', significado: 'entender (al escuchar)' },
          { hanzi: '听见', pinyin: 'tīngjiàn', significado: 'alcanzar a oír' },
          { hanzi: '看清楚', pinyin: 'kànqīngchu', significado: 'ver con claridad' },
          { hanzi: '看见', pinyin: 'kànjiàn', significado: 'lograr ver' },
          { hanzi: '黑板', pinyin: 'hēibǎn', significado: 'pizarrón' }
        ],
        modelos: [
          {
            hanzi: '刚才那句话我没听懂，不过黑板上的字我看清楚了。',
            pinyin: 'Gāngcái nà jù huà wǒ méi tīngdǒng, búguò hēibǎn shàng de zì wǒ kànqīngchu le.',
            significado: 'Hace rato no entendí esa frase, pero las letras del pizarrón sí las vi claras.'
          },
          {
            hanzi: '刚才那句话我没听见，不过黑板上的字我都看见了。',
            pinyin: 'Gāngcái nà jù huà wǒ méi tīngjiàn, búguò hēibǎn shàng de zì wǒ dōu kànjiàn le.',
            significado: 'Hace rato no alcancé a oír esa frase, pero todas las letras del pizarrón sí las vi.'
          }
        ]
      },
      {
        consigna: 'Distingue entre concluir una tarea («V + 完») y dejar algo listo y en buen estado («V + 好»). Pon «了» después del complemento de resultado y antes o después del objeto según corresponda.',
        situacion: 'Invitaste a unos amigos a cenar a tu depa y le reportas a tu compañero qué ya acabaste y qué ya quedó listo.',
        molde: '我已经___完了，___也___好了，一会儿就能吃饭了。',
        vocabulario: [
          { hanzi: '买完', pinyin: 'mǎiwán', significado: 'terminar de comprar' },
          { hanzi: '洗完', pinyin: 'xǐwán', significado: 'terminar de lavar' },
          { hanzi: '做好', pinyin: 'zuòhǎo', significado: 'dejar preparado / hecho' },
          { hanzi: '摆好', pinyin: 'bǎihǎo', significado: 'dejar acomodado' },
          { hanzi: '碗筷', pinyin: 'wǎnkuài', significado: 'tazones y palillos' },
          { hanzi: '菜', pinyin: 'cài', significado: 'platillos / comida' }
        ],
        modelos: [
          {
            hanzi: '我已经买完菜了，饭也做好了，一会儿就能吃饭了。',
            pinyin: 'Wǒ yǐjīng mǎiwán cài le, fàn yě zuòhǎo le, yíhuìr jiù néng chīfàn le.',
            significado: 'Ya terminé de comprar el mandado y la comida también ya quedó hecha; en un rato ya podemos comer.'
          },
          {
            hanzi: '我已经洗完菜了，碗筷也摆好了，一会儿就能吃饭了。',
            pinyin: 'Wǒ yǐjīng xǐwán cài le, wǎnkuài yě bǎihǎo le, yíhuìr jiù néng chīfàn le.',
            significado: 'Ya terminé de lavar las verduras y los platos y palillos también quedaron acomodados; ahorita ya podemos comer.'
          }
        ]
      },
      {
        consigna: 'Combina «记住» (retener en la memoria), «问清楚» (aclarar por completo) y «填完 / 交完» en una misma narración. Cuida que la cláusula negativa con «没记住» no lleve «了».',
        situacion: 'Fuiste a hacer un trámite escolar o bancario y le cuentas a un familiar qué dato olvidaste pero qué sí dejaste resuelto.',
        molde: '那个___我没___住，幸好我把___清楚了，表格也___完了。',
        vocabulario: [
          { hanzi: '记住', pinyin: 'jìzhù', significado: 'recordar / retener' },
          { hanzi: '问清楚', pinyin: 'wènqīngchu', significado: 'preguntar hasta aclarar' },
          { hanzi: '填完', pinyin: 'tiánwán', significado: 'terminar de llenar (un formato)' },
          { hanzi: '交完', pinyin: 'jiāowán', significado: 'terminar de entregar' },
          { hanzi: '地址', pinyin: 'dìzhǐ', significado: 'dirección' },
          { hanzi: '要求', pinyin: 'yāoqiú', significado: 'requisitos' }
        ],
        modelos: [
          {
            hanzi: '那个办公室的地址我没记住，幸好我把材料要求问清楚了，表格也填完了。',
            pinyin: 'Nàge bàngōngshì de dìzhǐ wǒ méi jìzhù, xìnghǎo wǒ bǎ cáiliào yāoqiú wènqīngchu le, biǎogé yě tiánwán le.',
            significado: 'No retuve la dirección de esa oficina; por suerte dejé bien claros los requisitos de documentos y también acabé de llenar el formulario.'
          },
          {
            hanzi: '那个工作人员的名字我没记住，幸好我把报名时间问清楚了，手续也办完了。',
            pinyin: 'Nàge gōngzuò rényuán de míngzi wǒ méi jìzhù, xìnghǎo wǒ bǎ bàomíng shíjiān wènqīngchu le, shǒuxù yě bànwán le.',
            significado: 'No me grabé el nombre de esa persona; por suerte aclaré bien las fechas de inscripción y también terminé el trámite.'
          }
        ]
      }
    ]
  },

  /* ==================== 2 · 可能补语 ==================== */
  {
    id: 'keneng-buyu',
    tema: 'V + 得/不 + 补语',
    titulo: '补语 potenciales (¿se puede o no se puede?)',
    regla: 'Para expresar si una acción puede o no alcanzar su resultado, se inserta «得» (sí se puede) o «不» (no se puede) justo entre el verbo y el complemento: «听得懂 / 听不懂», «吃得完 / 吃不完». Indica capacidad o viabilidad práctica según la situación. Error típico de hispanohablante: agregar «能» o «可以» antes de un complemento potencial (*我不能看懂) o meter «没» en medio (*听没懂); solo se usa «得» o «不».',
    nota: 'Para preguntar por la posibilidad, basta añadir «吗？» al positivo («你看得懂吗？») o alternar ambos («你吃得完吃不完？»).',
    fallos: [
      'Combiné 能 o 可以 con V + 得/不 + complemento (不能听懂)',
      'Usé 没 en medio del verbo y el complemento en vez de 不',
      'Puse 不 antes del verbo (不听懂) en vez de entre verbo y complemento',
      'Dejé el complemento incompleto sin 得 ni 不',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Contrasta lo que no alcanzas a entender con lo que sí logras captar usando «V + 不懂» y «V + 得懂». Evita anteponer «能» o «可以» a estas formas.',
        situacion: 'Estás viendo una película china sin subtítulos o leyendo un artículo técnico con tu compañero de estudio.',
        molde: '这个___太___，有些地方我___，不过大概的意思我还___。',
        vocabulario: [
          { hanzi: '听得懂', pinyin: 'tīngdedǒng', significado: 'poder entender (al oír)' },
          { hanzi: '听不懂', pinyin: 'tīngbudǒng', significado: 'no poder entender (al oír)' },
          { hanzi: '看得懂', pinyin: 'kàndedǒng', significado: 'poder entender (al leer)' },
          { hanzi: '看不懂', pinyin: 'kànbudǒng', significado: 'no poder entender (al leer)' },
          { hanzi: '大概', pinyin: 'dàgài', significado: 'general / aproximado' },
          { hanzi: '意思', pinyin: 'yìsi', significado: 'significado / idea' }
        ],
        modelos: [
          {
            hanzi: '这部电影语速太快了，有些地方我听不懂，不过大概的意思我还听得懂。',
            pinyin: 'Zhè bù diànyǐng yǔsù tài kuài le, yǒuxiē dìfang wǒ tīngbudǒng, búguò dàgài de yìsi wǒ hái tīngdedǒng.',
            significado: 'Esta película va demasiado rápido; hay partes que no entiendo, pero la idea general todavía la alcanzo a entender.'
          },
          {
            hanzi: '这篇文章生词太多了，有些地方我看不懂，不过大概的意思我还看得懂。',
            pinyin: 'Zhè piān wénzhāng shēngcí tài duō le, yǒuxiē dìfang wǒ kànbudǒng, búguò dàgài de yìsi wǒ hái kàndedǒng.',
            significado: 'Este texto tiene demasiadas palabras nuevas; hay partes que no entiendo, pero el sentido general sí lo logro captar.'
          }
        ]
      },
      {
        consigna: 'Pregunta por la capacidad real con «V + 得 + 完吗？» y responde anticipando límites prácticos con «V + 不 + 完» y «V + 不 + 到». Recuerda que la negación potencial siempre lleva «不», nunca «没».',
        situacion: 'Pidieron muchísima comida en un puesto de la calle o tienen mucho pendiente tarde en la noche y ya casi cierran.',
        molde: '这么多___你___吗？我觉得我___，而且这么晚了大概也___。',
        vocabulario: [
          { hanzi: '吃得完', pinyin: 'chīdewán', significado: 'poder acabarse (de comer)' },
          { hanzi: '吃不完', pinyin: 'chībuwán', significado: 'no poder acabarse' },
          { hanzi: '做得完', pinyin: 'zuòdewán', significado: 'poder terminar (de hacer)' },
          { hanzi: '做不完', pinyin: 'zuòbuwán', significado: 'no poder terminar' },
          { hanzi: '买不到', pinyin: 'mǎibudào', significado: 'no poder conseguir/comprar' },
          { hanzi: '打不到', pinyin: 'dǎbudào', significado: 'no poder conseguir (taxi)' }
        ],
        modelos: [
          {
            hanzi: '这么多饺子你吃得完吗？我觉得我吃不完，而且这么晚了大概也买不到水果了。',
            pinyin: 'Zhème duō jiǎozi nǐ chīdewán ma? Wǒ juéde wǒ chībuwán, érqiě zhème wǎn le dàgài yě mǎibudào shuǐguǒ le.',
            significado: '¿Te puedes acabar tantos jiaozi? Siento que no me los acabo, y además tan tarde seguro ya ni conseguimos fruta.'
          },
          {
            hanzi: '这么多作业你今晚做得完吗？我觉得我做不完，而且这么晚了大概也打不到车了。',
            pinyin: 'Zhème duō zuòyè nǐ jīnwǎn zuòdewán ma? Wǒ juéde wǒ zuòbuwán, érqiě zhème wǎn le dàgài yě dǎbudào chē le.',
            significado: '¿Alcanzas a terminar tanta tarea hoy en la noche? Siento que no la acabo, y además tan tarde seguro ya ni se consigue taxi.'
          }
        ]
      },
      {
        consigna: 'Encadena tres potenciales distintos —de acceso o dirección («开不过去 / 进不去»), de estado («睡不着») y de límite («起不来 / 赶不上»)— para explicar una situación complicada. Cada verbo lleva su propio «不» en medio.',
        situacion: 'Hay un evento masivo en tu colonia: cerraron calles, hay filas enormes y el ruido no va a dejar dormir.',
        molde: '外面人太多，车都___，今晚这么吵我肯定___，明天早上大概也___了。',
        vocabulario: [
          { hanzi: '开不过去', pinyin: 'kāibuguòqù', significado: 'no poder pasar (manejando)' },
          { hanzi: '进不去', pinyin: 'jìnbuqù', significado: 'no poder entrar' },
          { hanzi: '睡不着', pinyin: 'shuìbuzháo', significado: 'no poder conciliar el sueño' },
          { hanzi: '起不来', pinyin: 'qǐbulái', significado: 'no poder levantarse' },
          { hanzi: '赶不上', pinyin: 'gǎnbushàng', significado: 'no alcanzar a llegar a' },
          { hanzi: '吵', pinyin: 'chǎo', significado: 'ruidoso' }
        ],
        modelos: [
          {
            hanzi: '外面人太多，车都开不过去，今晚这么吵我肯定睡不着，明天早上大概也起不来了。',
            pinyin: 'Wàimiàn rén tài duō, chē dōu kāibuguòqù, jīnwǎn zhème chǎo wǒ kěndìng shuìbuzháo, míngtiān zǎoshang dàgài yě qǐbulái le.',
            significado: 'Hay demasiada gente afuera, los coches ni pueden pasar; con tanto ruido hoy seguro no me duermo, y mañana en la mañana seguramente ni me voy a poder levantar.'
          },
          {
            hanzi: '外面人太多，我们肯定进不去，今晚这么吵我肯定睡不着，明天早上大概也赶不上头班车了。',
            pinyin: 'Wàimiàn rén tài duō, wǒmen kěndìng jìnbuqù, jīnwǎn zhème chǎo wǒ kěndìng shuìbuzháo, míngtiān zǎoshang dàgài yě gǎnbushàng tóubānchē le.',
            significado: 'Hay demasiada gente afuera, seguro no podemos entrar; con este ruido hoy no me duermo, y mañana seguro ni alcanzo el primer camión.'
          }
        ]
      }
    ]
  },

  /* ==================== 3 · 复合趋向补语 ==================== */
  {
    id: 'quxiang-buyu',
    tema: '上来/下去/进来/出去/回来/过来',
    titulo: '补语 de dirección compuestos',
    regla: 'Los complementos de dirección compuestos unen un rumbo (上 subir, 下 bajar, 进 entrar, 出 salir, 回 volver, 过 cruzar/acercarse) con «来» (hacia quien habla) o «去» (alejándose de quien habla). Pegados a un verbo de acción («走上来», «拿出来», «跑过去»), trazan el movimiento exacto desde tu punto de vista. Error típico de hispanohablante: confundir «来» con «去» o poner un sustantivo de lugar después de «来/去» (*走进来教室); el lugar siempre va en medio («走进教室来»).',
    nota: 'Si mueves un objeto físico con estos complementos, es muy natural adelantarlo con «把» («把书拿出来») para no trabar el cierre con «来/去».',
    fallos: [
      'Invertí 来 (hacia mí) y 去 (lejos de mí)',
      'Puse el lugar después de 来/去 en lugar de meterlo en medio (走进来屋)',
      'Dejé el verbo direccional sin 来/去 cuando la perspectiva importa',
      'Choqué el objeto directo al final después de 来/去 sin usar 把',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Coordina un encuentro dando instrucciones claras con «上来 / 下去» o «进来 / 出去». Usa «来» si la persona viene hacia donde tú estás y «去» si eres tú quien va hacia allá.',
        situacion: 'Estás en tu departamento del tercer piso (o dentro del salón) y te llama un amigo que acaba de llegar abajo o a la puerta.',
        molde: '我在___呢，你直接___来吧；如果找不到，我马上___去接你。',
        vocabulario: [
          { hanzi: '楼上', pinyin: 'lóushàng', significado: 'piso de arriba' },
          { hanzi: '上来', pinyin: 'shànglai', significado: 'subir (hacia aquí)' },
          { hanzi: '下去', pinyin: 'xiàqu', significado: 'bajar (hacia allá)' },
          { hanzi: '走进来', pinyin: 'zǒujìnlai', significado: 'entrar caminando (hacia aquí)' },
          { hanzi: '走出去', pinyin: 'zǒuchūqu', significado: 'salir caminando (hacia allá)' },
          { hanzi: '接', pinyin: 'jiē', significado: 'recibir / pasar a buscar' }
        ],
        modelos: [
          {
            hanzi: '我在楼上呢，你直接上来吧；如果找不到门，我马上下去接你。',
            pinyin: 'Wǒ zài lóushàng ne, nǐ zhíjiē shànglai ba; rúguǒ zhǎobudào mén, wǒ mǎshàng xiàqu jiē nǐ.',
            significado: 'Estoy arriba; sube directo. Si no encuentras la puerta, ahorita bajo a recibirte.'
          },
          {
            hanzi: '我在教室里呢，你直接走进来吧；如果找不到座位，我马上走出去接你。',
            pinyin: 'Wǒ zài jiàoshì lǐ ne, nǐ zhíjiē zǒujìnlai ba; rúguǒ zhǎobudào zuòwèi, wǒ mǎshàng zǒuchūqu jiē nǐ.',
            significado: 'Estoy dentro del salón; pásale directo. Si no encuentras lugar, ahorita salgo por ti.'
          }
        ]
      },
      {
        consigna: 'Mueve objetos concretos usando «把 + O + 拿出来 / 带回来 / 送过去». Colocar el objeto con «把» antes del verbo deja limpio el cierre con el complemento compuesto.',
        situacion: 'Volviste de viaje y estás repartiendo recuerdos en la oficina mientras preparas un envío pendiente.',
        molde: '我把___从包里___，一会儿还得把这份材料给同事___。',
        vocabulario: [
          { hanzi: '拿出来', pinyin: 'náchūlai', significado: 'sacar (hacia aquí)' },
          { hanzi: '带回来', pinyin: 'dàihuílai', significado: 'traer de vuelta' },
          { hanzi: '送过去', pinyin: 'sòngguòqu', significado: 'llevar / enviar (hacia allá)' },
          { hanzi: '搬过去', pinyin: 'bānguòqu', significado: 'cargar y llevar (hacia allá)' },
          { hanzi: '礼物', pinyin: 'lǐwù', significado: 'regalo / recuerdo' },
          { hanzi: '材料', pinyin: 'cáiliào', significado: 'documentos / material' }
        ],
        modelos: [
          {
            hanzi: '我把给大家带的礼物从包里拿出来了，一会儿还得把这份材料给同事送过去。',
            pinyin: 'Wǒ bǎ gěi dàjiā dài de lǐwù cóng bāo lǐ náchūlai le, yíhuìr hái děi bǎ zhè fèn cáiliào gěi tóngshì sòngguòqu.',
            significado: 'Ya saqué de la bolsa los regalitos que les traje; al rato todavía tengo que llevarle este material al colega.'
          },
          {
            hanzi: '我把从北京带回来的茶叶拿出来了，一会儿还得把这箱材料给同事搬过去。',
            pinyin: 'Wǒ bǎ cóng Běijīng dàihuílai de cháyè náchūlai le, yíhuìr hái děi bǎ zhè xiāng cáiliào gěi tóngshì bānguòqu.',
            significado: 'Ya saqué el té que traje de Pekín; al rato todavía tengo que pasarle esta caja de documentos al colega.'
          }
        ]
      },
      {
        consigna: 'Coloca el sustantivo de lugar en medio del complemento («跑进 + lugar + 来», «跑回 + lugar + 来») y enlaza con «走过来 / 走过去». Esta posición del lugar en medio es una regla fija del mandarín.',
        situacion: 'Estaban en el patio o en la calle cuando empezó a caer un aguacero o un viento helado de repente.',
        molde: '外面___了，大家赶紧___来，我也让朋友快点儿___。',
        vocabulario: [
          { hanzi: '跑进', pinyin: 'pǎojìn', significado: 'entrar corriendo' },
          { hanzi: '跑回', pinyin: 'pǎohuí', significado: 'regresar corriendo' },
          { hanzi: '走过来', pinyin: 'zǒuguòlai', significado: 'acercarse caminando' },
          { hanzi: '走过去', pinyin: 'zǒuguòqu', significado: 'ir hacia allá caminando' },
          { hanzi: '屋里', pinyin: 'wūlǐ', significado: 'adentro de la casa / cuarto' },
          { hanzi: '躲雨', pinyin: 'duǒyǔ', significado: 'resguardarse de la lluvia' }
        ],
        modelos: [
          {
            hanzi: '外面下大雨了，大家赶紧跑进咖啡店里来，我也让门口的朋友快点儿走过来躲雨。',
            pinyin: 'Wàimiàn xià dà yǔ le, dàjiā gǎnjǐn pǎojìn kāfēidiàn lǐ lai, wǒ yě ràng ménkǒu de péngyou kuàidiǎnr zǒuguòlai duǒyǔ.',
            significado: 'Afuera soltó un aguacero; todos corrieron a meterse a la cafetería, y yo también le dije a mi amigo en la entrada que se acercara rápido a taparse de la lluvia.'
          },
          {
            hanzi: '外面刮大风了，孩子们赶紧跑回屋里来，我也走过去把窗户关上了。',
            pinyin: 'Wàimiàn guā dà fēng le, háizimen gǎnjǐn pǎohuí wūlǐ lai, wǒ yě zǒuguòqu bǎ chuānghu guānshàng le.',
            significado: 'Afuera empezó a soplar un viento fuerte; los niños regresaron corriendo adentro de la casa, y yo también fui hacia allá a cerrar la ventana.'
          }
        ]
      }
    ]
  },

  /* ==================== 4 · 离合词 ==================== */
  {
    id: 'dongbin-fenli',
    tema: '离合词（帮忙·见面·睡觉）',
    titulo: 'Verbos separables (帮忙, 见面, 睡觉, 洗澡, 请客)',
    regla: 'Los verbos separables (离合词) como 帮忙, 见面, 睡觉, 洗澡 y 请客 están formados por un verbo más un objeto pegado (帮+忙, 见+面, 睡+觉). Por eso NO admiten otro objeto directo detrás (*见面他, *帮忙我) ni aceptan duración al final (*睡觉八小时). Error típico de hispanohablante: poner a la persona después del verbo o dejar «了/过» al final; la persona entra antes con «跟/给» o en medio con «的» («跟他见面», «帮他的忙»), y «了», «过» o la duración se meten en medio («帮了一个忙», «睡了八个小时觉»).',
    nota: 'Para suavizar o indicar duración breve se repite solo la primera sílaba («见见面», «帮帮忙»), nunca el verbo completo.',
    fallos: [
      'Puse un objeto directo después de un verbo separable (见面朋友, 帮忙我)',
      'Dejé la duración o el clasificador después del verbo en vez de en medio',
      'Puse 了 o 过 al final cuando llevaba cantidad o complemento en medio',
      'Redupliqué las dos sílabas en lugar de solo la primera (帮忙帮忙)',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Combina «跟 + persona + 见个面 / 见见面» con «帮 + persona + 一个忙 / 的忙». Observa cómo ninguno de los dos verbos deja al destinatario al final.',
        situacion: 'Le mandas mensaje a un amigo para quedar el sábado y pedirle apoyo con una mudanza o un favor.',
        molde: '周六我有空，想跟___，顺便想请你帮___。',
        vocabulario: [
          { hanzi: '见面', pinyin: 'jiànmiàn', significado: 'verse / reunirse' },
          { hanzi: '帮忙', pinyin: 'bāngmáng', significado: 'ayudar / echar la mano' },
          { hanzi: '顺便', pinyin: 'shùnbiàn', significado: 'de paso / aprovechando' },
          { hanzi: '搬家', pinyin: 'bānjiā', significado: 'mudarse' },
          { hanzi: '修', pinyin: 'xiū', significado: 'reparar / arreglar' },
          { hanzi: '有空', pinyin: 'yǒukòng', significado: 'tener tiempo libre' }
        ],
        modelos: [
          {
            hanzi: '周六我有空，想跟你见个面，顺便想请你帮我一个忙。',
            pinyin: 'Zhōuliù wǒ yǒukòng, xiǎng gēn nǐ jiàn gè miàn, shùnbiàn xiǎng qǐng nǐ bāng wǒ yí gè máng.',
            significado: 'El sábado tengo libre; quiero verte un rato y de paso pedirte un favor.'
          },
          {
            hanzi: '周六我有空，想跟老同学见见面，顺便想请你帮他一个小忙。',
            pinyin: 'Zhōuliù wǒ yǒukòng, xiǎng gēn lǎo tóngxué jiànjianmiàn, shùnbiàn xiǎng qǐng nǐ bāng tā yí gè xiǎo máng.',
            significado: 'El sábado tengo libre; quiero ver a nuestro excompañero y de paso pedirte que le eches una manita.'
          }
        ]
      },
      {
        consigna: 'Inserta «了», clasificadores y duración justo en medio de «洗澡», «睡觉» y «请客» («洗了个澡», «睡了…小时觉», «请一次客 / 请大家的客»). No dejes la duración fuera del verbo.',
        situacion: 'Cuentas cómo descansaste después de una semana pesada de exámenes y que hoy te toca invitar la comida.',
        molde: '昨晚回家我先洗___，然后睡___，今天中午轮到我请___了。',
        vocabulario: [
          { hanzi: '洗澡', pinyin: 'xǐzǎo', significado: 'bañarse' },
          { hanzi: '睡觉', pinyin: 'shuìjiào', significado: 'dormir' },
          { hanzi: '请客', pinyin: 'qǐngkè', significado: 'invitar / pagar la cuenta' },
          { hanzi: '热水', pinyin: 'rèshuǐ', significado: 'agua caliente' },
          { hanzi: '小时', pinyin: 'xiǎoshí', significado: 'hora (duración)' },
          { hanzi: '轮到', pinyin: 'lúndào', significado: 'tocarle el turno a' }
        ],
        modelos: [
          {
            hanzi: '昨晚回家我先洗了个热水澡，然后睡了九个小时觉，今天中午轮到我请大家的客了。',
            pinyin: 'Zuówǎn huíjiā wǒ xiān xǐ le gè rèshuǐzǎo, ránhòu shuì le jiǔ gè xiǎoshí jiào, jīntiān zhōngwǔ lúndào wǒ qǐng dàjiā de kè le.',
            significado: 'Anoche al llegar a casa primero me di un baño con agua caliente, luego dormí nueve horas, y hoy al mediodía ya me toca invitarles a todos.'
          },
          {
            hanzi: '昨晚回家我先洗了个澡，然后睡了十个小时觉，今天中午轮到我请一次客了。',
            pinyin: 'Zuówǎn huíjiā wǒ xiān xǐ le gè zǎo, ránhòu shuì le shí gè xiǎoshí jiào, jīntiān zhōngwǔ lúndào wǒ qǐng yí cì kè le.',
            significado: 'Anoche al llegar primero me bañé, después dormí diez horas, y hoy al mediodía me toca invitar una comida.'
          }
        ]
      },
      {
        consigna: 'Combina experiencia negativa en medio («没见过面», «没帮过…的忙») con resultados internos («洗完澡», «睡个好觉»). Tanto «过» como «完» y el adjetivo «好» se insertan entre ambas raíces.',
        situacion: 'Platicas sobre un contacto en línea al que aún no conoces en persona y de tu rutina nocturna para descansar bien.',
        molde: '我们虽然认识很久了，可是从来没___；我现在每天洗___以后就关手机，争取睡___。',
        vocabulario: [
          { hanzi: '认识', pinyin: 'rènshi', significado: 'conocer' },
          { hanzi: '从来', pinyin: 'cónglái', significado: 'nunca jamás (con negación)' },
          { hanzi: '关', pinyin: 'guān', significado: 'apagar / cerrar' },
          { hanzi: '争取', pinyin: 'zhēngqǔ', significado: 'procurar / lograr' },
          { hanzi: '好觉', pinyin: 'hǎojiào', significado: 'buen sueño / descanso' },
          { hanzi: '大忙', pinyin: 'dàmáng', significado: 'gran favor' }
        ],
        modelos: [
          {
            hanzi: '我们虽然认识很久了，可是从来没见过面；我现在每天洗完澡以后就关手机，争取睡个好觉。',
            pinyin: 'Wǒmen suīrán rènshi hěn jiǔ le, kěshì cónglái méi jiàn guo miàn; wǒ xiànzài měitiān xǐwán zǎo yǐhòu jiù guān shǒujī, zhēngqǔ shuì gè hǎojiào.',
            significado: 'Aunque nos conocemos desde hace mucho, nunca nos hemos visto en persona; ahorita diario después de bañarme apago el celular para dormir bien.'
          },
          {
            hanzi: '我们虽然认识很久了，可是他从来没帮过我的忙；我现在每天洗完澡以后就关手机，争取睡一个好觉。',
            pinyin: 'Wǒmen suīrán rènshi hěn jiǔ le, kěshì tā cónglái méi bāng guo wǒ de máng; wǒ xiànzài měitiān xǐwán zǎo yǐhòu jiù guān shǒujī, zhēngqǔ shuì yí gè hǎojiào.',
            significado: 'Aunque nos conocemos hace mucho, nunca me ha echado la mano; ahorita diario después de bañarme apago el celular para descansar a gusto.'
          }
        ]
      }
    ]
  },

  /* ==================== 5 · 连…都/也 ==================== */
  {
    id: 'lian-dou',
    tema: '连…都/也',
    titulo: '连…都/也 (incluso… / ni siquiera…)',
    regla: '«连 + elemento extremo + 都/也 + V» resalta un caso límite para mostrar sorpresa («incluso un niño lo sabe», «ni agua tomó»). El elemento destacado (sujeto, objeto adelantado o tiempo) va justo después de «连», y antes del verbo es obligatorio colocar «都» o «也». Error típico de hispanohablante: omitir «都/也» creyendo que «连» basta por sí solo, o dejar «不/没» antes de «都/也» en lugar de decir «都没» / «都不».',
    nota: 'Para expresar «ni siquiera uno / ni un poco» en negativo, usa «连 + 一 + clasificador + (sustantivo) + 都/也 + 没/不 + V» («连一口水都没喝»).',
    fallos: [
      'Omití 都 o 也 antes del verbo después de 连',
      'Dejé el objeto después del verbo en vez de adelantarlo detrás de 连',
      'Puse 不 o 没 antes de 都/也 en vez de después (都不, 都没)',
      'Faltó 一 + clasificador en negaciones de «ni siquiera uno»',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Enfatiza un sujeto extremo con «连 + sujeto + 都/也 + V». Mantén «都» o «也» pegado al verbo para cerrar correctamente el énfasis.',
        situacion: 'Un amigo te pregunta algo muy obvio o duda de una noticia que ya todo mundo en la cuadra conoce.',
        molde: '这件事太简单了，连___都___，没想到你___。',
        vocabulario: [
          { hanzi: '小孩', pinyin: 'xiǎohái', significado: 'niño pequeño' },
          { hanzi: '知道', pinyin: 'zhīdào', significado: 'saber' },
          { hanzi: '没想到', pinyin: 'méi xiǎngdào', significado: 'no esperaba que' },
          { hanzi: '简单', pinyin: 'jiǎndān', significado: 'sencillo / fácil' },
          { hanzi: '附近', pinyin: 'fùjìn', significado: 'cercano / de por aquí' },
          { hanzi: '会', pinyin: 'huì', significado: 'saber hacer' }
        ],
        modelos: [
          {
            hanzi: '这件事太简单了，连小孩都知道，没想到你居然不知道。',
            pinyin: 'Zhè jiàn shì tài jiǎndān le, lián xiǎohái dōu zhīdào, méi xiǎngdào nǐ jūrán bù zhīdào.',
            significado: 'Esto es sencillísimo, hasta un niño lo sabe; no pensé que tú no lo supieras.'
          },
          {
            hanzi: '这件事太简单了，连刚来这儿的人都听说过，没想到你还不知道。',
            pinyin: 'Zhè jiàn shì tài jiǎndān le, lián gāng lái zhèr de rén dōu tīngshuō guo, méi xiǎngdào nǐ hái bù zhīdào.',
            significado: 'Esto es muy fácil, hasta la gente que acaba de llegar aquí lo ha oído; no me imaginaba que tú todavía no lo supieras.'
          }
        ]
      },
      {
        consigna: 'Construye una negación total con «连 + 一 + clasificador + sustantivo + 都/也 + 没/不 + V». Cuida el orden obligatorio: primero «都/也» y después «没/不».',
        situacion: 'Saliste con tanta prisa en la mañana que llegaste muerto de hambre o con la garganta seca.',
        molde: '今天早上太赶了，我连___都没___，现在好难受。',
        vocabulario: [
          { hanzi: '一口', pinyin: 'yì kǒu', significado: 'un bocado / un trago' },
          { hanzi: '一杯', pinyin: 'yì bēi', significado: 'un vaso / una taza' },
          { hanzi: '早饭', pinyin: 'zǎofàn', significado: 'desayuno' },
          { hanzi: '嗓子', pinyin: 'sǎngzi', significado: 'garganta' },
          { hanzi: '难受', pinyin: 'nánshòu', significado: 'sentirse mal / incómodo' },
          { hanzi: '赶', pinyin: 'gǎn', significado: 'tener prisa / ir apresurado' }
        ],
        modelos: [
          {
            hanzi: '今天早上太赶了，我连一口早饭都没吃，现在饿得好难受。',
            pinyin: 'Jīntiān zǎoshang tài gǎn le, wǒ lián yì kǒu zǎofàn dōu méi chī, xiànzài è de hěn nánshòu.',
            significado: 'Hoy en la mañana andaba con tanta prisa que ni un bocado de desayuno probé; ahorita me siento fatal de hambre.'
          },
          {
            hanzi: '今天早上太赶了，我连一杯水都没喝，现在嗓子干得好难受。',
            pinyin: 'Jīntiān zǎoshang tài gǎn le, wǒ lián yì bēi shuǐ dōu méi hē, xiànzài sǎngzi gān de hěn nánshòu.',
            significado: 'Hoy en la mañana salí tan apurado que ni un vaso de agua tomé; ahorita traigo la garganta sequísima.'
          }
        ]
      },
      {
        consigna: 'Adelanta primero un objeto con «连…都不» y suma un segundo extremo temporal o de acción con «甚至连…也…». Practicas sacar el objeto de su lugar normal para ponerlo tras «连».',
        situacion: 'Un amigo está saturadísimo con su proyecto de tesis o cierre de mes y cambió por completo su rutina.',
        molde: '他最近忙坏了，平时很注意，现在连___都不___，甚至连___也___。',
        vocabulario: [
          { hanzi: '注意', pinyin: 'zhùyì', significado: 'poner atención / cuidar' },
          { hanzi: '甚至', pinyin: 'shènzhì', significado: 'incluso / hasta' },
          { hanzi: '周末', pinyin: 'zhōumò', significado: 'fin de semana' },
          { hanzi: '加班', pinyin: 'jiābān', significado: 'trabajar tiempo extra' },
          { hanzi: '消息', pinyin: 'xiāoxi', significado: 'mensaje / noticia' },
          { hanzi: '回', pinyin: 'huí', significado: 'contestar / responder' }
        ],
        modelos: [
          {
            hanzi: '他最近忙坏了，平时很准时回消息，现在连电话都不接，甚至连周末也要加班。',
            pinyin: 'Tā zuìjìn mánghuài le, píngshí hěn zhǔnshí huí xiāoxi, xiànzài lián diànhuà dōu bù jiē, shènzhì lián zhōumò yě yào jiābān.',
            significado: 'Últimamente anda ocupadísimo; normalmente contesta puntual los mensajes, pero ahora ni el teléfono contesta, y hasta los fines de semana tiene que trabajar extra.'
          },
          {
            hanzi: '他最近忙坏了，平时很注意休息，现在连午饭都不好好吃，甚至连睡觉的时间也不够。',
            pinyin: 'Tā zuìjìn mánghuài le, píngshí hěn zhùyì xiūxi, xiànzài lián wǔfàn dōu bù hǎohāo chī, shènzhì lián shuìjiào de shíjiān yě bú gòu.',
            significado: 'Últimamente anda agotado; normalmente cuida mucho su descanso, pero ahora ni come bien a mediodía y hasta el tiempo para dormir le falta.'
          }
        ]
      }
    ]
  },

  /* ==================== 6 · 不但…而且 / 不仅…还 ==================== */
  {
    id: 'budan-erqie',
    tema: '不但…而且 / 不仅…还',
    titulo: '不但…而且 y 不仅…还 (no solo… sino también)',
    regla: '«不但…，而且…» y «不仅…，还…» unen dos hechos progresivos donde el segundo refuerza o supera al primero («no solo…, sino además…»). La posición del conector depende del sujeto: si ambas cláusulas tienen el MISMO sujeto, «不但 / 不仅» va DESPUÉS del sujeto («他不但会说，而且会写»); si tienen sujetos DISTINTOS, va ANTES del primer sujeto («不但我喜欢，我家人也喜欢»). Error típico de hispanohablante: colocar «不但» antes del sujeto cuando el sujeto es el mismo.',
    nota: 'En la segunda parte puedes combinar «而且还» o «而且也». Con sujetos distintos, el segundo sujeto lleva «也» o «还» justo después.',
    fallos: [
      'Puse 不但 o 不仅 antes del sujeto cuando el sujeto era el mismo',
      'Puse 不但 después del sujeto cuando había dos sujetos distintos',
      'Olvidé 而且, 还 o 也 en la segunda cláusula',
      'Usé 但是 en lugar de 而且 para sumar dos ideas positivas',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Describe dos cualidades positivas de una misma persona usando «S + 不但…，而且…». Asegúrate de colocar «不但» después del sujeto compartido.',
        situacion: 'Le platicas a un amigo cómo es tu nueva profesora de chino o el nuevo roomie que llegó al depa.',
        molde: '我们新来的___不但___，而且___。',
        vocabulario: [
          { hanzi: '讲课', pinyin: 'jiǎngkè', significado: 'dar clase / explicar' },
          { hanzi: '耐心', pinyin: 'nàixīn', significado: 'paciente / paciencia' },
          { hanzi: '室友', pinyin: 'shìyǒu', significado: 'compañero de cuarto (roomie)' },
          { hanzi: '干净', pinyin: 'gānjìng', significado: 'limpio' },
          { hanzi: '幽默', pinyin: 'yōumò', significado: 'con buen humor / chistoso' },
          { hanzi: '好相处', pinyin: 'hǎo xiāngchǔ', significado: 'fácil de tratar' }
        ],
        modelos: [
          {
            hanzi: '我们新来的老师不但讲课很清楚，而且对学生特别耐心。',
            pinyin: 'Wǒmen xīn lái de lǎoshī búdàn jiǎngkè hěn qīngchu, érqiě duì xuésheng tèbié nàixīn.',
            significado: 'Nuestra nueva maestra no solo explica muy claro, sino que además es súper paciente con los alumnos.'
          },
          {
            hanzi: '我们新来的室友不但爱干净，而且性格特别幽默，很好相处。',
            pinyin: 'Wǒmen xīn lái de shìyǒu búdàn ài gānjìng, érqiě xìnggé tèbié yōumò, hěn hǎo xiāngchǔ.',
            significado: 'Nuestro nuevo roomie no solo es muy limpio, sino que además tiene muy buen humor y es fácil convivir con él.'
          }
        ]
      },
      {
        consigna: 'Enumera dos beneficios concretos usando «S + 不仅…，还…». Mantén «不仅» detrás del sujeto y coloca «还» justo antes del segundo verbo.',
        situacion: 'Cuentas qué ha mejorado desde que usas una aplicación para practicar chino o desde que te mueves en bici.',
        molde: '自从用了这个___，我不仅___，还___。',
        vocabulario: [
          { hanzi: '自从', pinyin: 'zìcóng', significado: 'desde que' },
          { hanzi: '软件', pinyin: 'ruǎnjiàn', significado: 'aplicación / programa' },
          { hanzi: '记', pinyin: 'jì', significado: 'memorizar / recordar' },
          { hanzi: '敢', pinyin: 'gǎn', significado: 'atreverse a' },
          { hanzi: '省', pinyin: 'shěng', significado: 'ahorrar' },
          { hanzi: '锻炼', pinyin: 'duànliàn', significado: 'hacer ejercicio' }
        ],
        modelos: [
          {
            hanzi: '自从用了这个软件，我不仅记住了很多生词，还敢主动开口说汉语了。',
            pinyin: 'Zìcóng yòng le zhège ruǎnjiàn, wǒ bùjǐn jìzhù le hěn duō shēngcí, hái gǎn zhǔdòng kāikǒu shuō Hànyǔ le.',
            significado: 'Desde que uso esta app, no solo me aprendí muchas palabras nuevas, sino que además ya me animo a hablar chino por iniciativa propia.'
          },
          {
            hanzi: '自从用了这辆旧自行车，我不仅省了不少交通费，还每天锻炼了身体。',
            pinyin: 'Zìcóng yòng le zhè liàng jiù zìxíngchē, wǒ bùjǐn shěng le bù shǎo jiāotōngfèi, hái měitiān duànliàn le shēntǐ.',
            significado: 'Desde que uso esta bici usada, no solo me ahorro bastante de pasajes, sino que además hago ejercicio todos los días.'
          }
        ]
      },
      {
        consigna: 'Cambia de sujeto entre ambas cláusulas poniendo «不但 / 不仅» ANTES del primer sujeto y «也 / 还» después del segundo sujeto. Fíjate en cómo la posición de «不但» cambia frente a las dos tareas previas.',
        situacion: 'Una exposición en clase o una comida familiar salió tan bien que convenció tanto a tu grupo como a quien casi nunca opina.',
        molde: '这次___真成功，不但___很满意，___也___。',
        vocabulario: [
          { hanzi: '成功', pinyin: 'chénggōng', significado: 'exitoso / tener éxito' },
          { hanzi: '满意', pinyin: 'mǎnyì', significado: 'satisfecho' },
          { hanzi: '夸', pinyin: 'kuā', significado: 'elogiar / felicitar' },
          { hanzi: '挑食', pinyin: 'tiāoshí', significado: 'ser melindroso para comer' },
          { hanzi: '连', pinyin: 'lián', significado: 'incluso' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', significado: 'gustar' }
        ],
        modelos: [
          {
            hanzi: '这次汇报真成功，不但同学们很满意，老师也夸我们准备得很认真。',
            pinyin: 'Zhè cì huìbào zhēn chénggōng, búdàn tóngxuémen hěn mǎnyì, lǎoshī yě kuā wǒmen zhǔnbèi de hěn rènzhēn.',
            significado: 'Esta presentación fue todo un éxito: no solo quedaron contentos los compañeros, también la maestra nos felicitó por lo bien que la preparamos.'
          },
          {
            hanzi: '这次家宴真成功，不仅父母很满意，连平时很挑食的弟弟也吃了两大碗。',
            pinyin: 'Zhè cì jiāyàn zhēn chénggōng, bùjǐn fùmǔ hěn mǎnyì, lián píngshí hěn tiāoshí de dìdi yě chī le liǎng dà wǎn.',
            significado: 'Esta comida familiar estuvo buenísima: no solo quedaron encantados mis papás, hasta mi hermano menor que es bien melindroso se sirvió dos platos grandes.'
          }
        ]
      }
    ]
  },

  /* ==================== 7 · 只要…就 / 只有…才 ==================== */
  {
    id: 'zhiyao-zhiyou',
    tema: '只要…就 / 只有…才',
    titulo: '只要…就 (basta con) y 只有…才 (solo si)',
    regla: 'Ambas estructuras marcan condición, pero con lógica opuesta: «只要 A，就 B» expresa una condición SUFICIENTE («con tal de que pase A, basta para que se dé B»); «只有 A，才 B» expresa una condición NECESARIA O ÚNICA («únicamente si pasa A, se logra B»). Error típico de hispanohablante: cruzar los pares (*只要…才 o *只有…就) o poner «就» y «才» antes del sujeto; ambos van siempre justo antes del verbo de la segunda cláusula.',
    nota: 'Cuando algo tiene un camino fácil o accesible, usa «只要…就»; cuando exiges un requisito indispensable sin atajos, usa «只有…才».',
    fallos: [
      'Crucé las parejas y escribí 只要…才 o 只有…就',
      'Usé 只要 (suficiente) cuando quería expresar un requisito único (只有)',
      'Puse 就 o 才 antes del sujeto en vez de pegarlo al verbo',
      'Omití 就 o 才 en la segunda cláusula',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Tranquiliza a alguien mostrando una condición sencilla y suficiente con «只要…，就…». Respeta la pareja fija «只要» + «就» y ubica «就» antes del verbo.',
        situacion: 'Un amigo cree que cambiar un producto en la tienda o ponerse al corriente con un curso va a ser complicadísimo.',
        molde: '别担心，这件事很___，只要你___，就___。',
        vocabulario: [
          { hanzi: '小票', pinyin: 'xiǎopiào', significado: 'ticket de compra' },
          { hanzi: '留着', pinyin: 'liúzhe', significado: 'conservar / guardar' },
          { hanzi: '换', pinyin: 'huàn', significado: 'cambiar' },
          { hanzi: '跟上', pinyin: 'gēnshàng', significado: 'ponerse al corriente / seguir el ritmo' },
          { hanzi: '复习', pinyin: 'fùxí', significado: 'repasar' },
          { hanzi: '容易', pinyin: 'róngyì', significado: 'fácil' }
        ],
        modelos: [
          {
            hanzi: '别担心，这件事很容易，只要你还留着小票，就能去店里换。',
            pinyin: 'Bié dānxīn, zhè jiàn shì hěn róngyì, zhǐyào nǐ hái liúzhe xiǎopiào, jiù néng qù diàn lǐ huàn.',
            significado: 'No te preocupes, eso es bien fácil: con que todavía guardes el ticket, ya puedes ir a cambiarlo a la tienda.'
          },
          {
            hanzi: '别担心，这个课很容易，只要你每天复习二十分钟，就能跟上大家的进度。',
            pinyin: 'Bié dānxīn, zhège kè hěn róngyì, zhǐyào nǐ měitiān fùxí èrshí fēnzhōng, jiù néng gēnshàng dàjiā de jìndù.',
            significado: 'No te preocupes, esta clase es accesible: con que repases veinte minutos diarios, alcanzas el ritmo del grupo.'
          }
        ]
      },
      {
        consigna: 'Formula un requisito indispensable usando «只有…，才…». Recuerda no cambiar «才» por «就» cuando señalas la única forma de conseguir el resultado.',
        situacion: 'Aconsejas a un compañero sobre cómo dominar los tonos del chino o evitar errores en una entrega importante.',
        molde: '这件事没有别的办法，只有___，才___。',
        vocabulario: [
          { hanzi: '办法', pinyin: 'bànfǎ', significado: 'manera / solución' },
          { hanzi: '声调', pinyin: 'shēngdiào', significado: 'tonos (del chino)' },
          { hanzi: '说准', pinyin: 'shuōzhǔn', significado: 'pronunciar con precisión' },
          { hanzi: '提前', pinyin: 'tíqián', significado: 'con anticipación' },
          { hanzi: '检查', pinyin: 'jiǎnchá', significado: 'revisar' },
          { hanzi: '出错', pinyin: 'chūcuò', significado: 'cometer un error' }
        ],
        modelos: [
          {
            hanzi: '这件事没有别的办法，只有多听多模仿，才能把声调说准。',
            pinyin: 'Zhè jiàn shì méiyǒu biéde bànfǎ, zhǐyǒu duō tīng duō mófǎng, cái néng bǎ shēngdiào shuōzhǔn.',
            significado: 'Para esto no hay de otra: únicamente escuchando e imitando mucho se logra pronunciar bien los tonos.'
          },
          {
            hanzi: '这件事没有别的办法，只有提前仔细检查，才不会在交作业的时候出错。',
            pinyin: 'Zhè jiàn shì méiyǒu biéde bànfǎ, zhǐyǒu tíqián zǐxì jiǎnchá, cái bú huì zài jiāo zuòyè de shíhou chūcuò.',
            significado: 'No hay otro camino: solo revisando con cuidado y tiempo se evita meter errores al entregar la tarea.'
          }
        ]
      },
      {
        consigna: 'Contrasta en la misma explicación lo básico y suficiente («只要…就能…») frente al requisito indispensable para llegar lejos («只有…才…»). Así demuestras que dominas la diferencia de exigencia entre ambas parejas.',
        situacion: 'Le das tu opinión sincera a un amigo sobre cómo empezar a ahorrar dinero o cómo hablar chino con soltura real.',
        molde: '其实只要___，就能___；不过想要___，只有___，才___。',
        vocabulario: [
          { hanzi: '其实', pinyin: 'qíshí', significado: 'en realidad' },
          { hanzi: '地道', pinyin: 'dìdao', significado: 'natural / auténtico (idioma)' },
          { hanzi: '坚持', pinyin: 'jiānchí', significado: 'perseverar / mantenerse constante' },
          { hanzi: '外卖', pinyin: 'wàimài', significado: 'comida a domicilio' },
          { hanzi: '存钱', pinyin: 'cúnqián', significado: 'ahorrar dinero' },
          { hanzi: '实现', pinyin: 'shíxiàn', significado: 'lograr / hacer realidad' }
        ],
        modelos: [
          {
            hanzi: '其实只要敢开口，就能跟人简单交流；不过想要说得地道，只有天天坚持练习，才会有大进步。',
            pinyin: 'Qíshí zhǐyào gǎn kāikǒu, jiù néng gēn rén jiǎndān jiāoliú; búguò xiǎngyào shuō de dìdao, zhǐyǒu tiāntiān jiānchí liànxí, cái huì yǒu dà jìnbù.',
            significado: 'En realidad, con que te animes a hablar ya te comunicas en lo básico; pero si quieres hablar natural, solo practicando diario con constancia vas a avanzar en grande.'
          },
          {
            hanzi: '其实只要少点外卖，就能省下不少钱；不过想要买一套房子，只有好好规划、慢慢存钱，才有可能实现。',
            pinyin: 'Qíshí zhǐyào shǎo diǎn wàimài, jiù néng shěngxià bù shǎo qián; búguò xiǎngyào mǎi yí tào fángzi, zhǐyǒu hǎohāo guīhuà, mànmàn cúnqián, cái yǒu kěnéng shíxiàn.',
            significado: 'En realidad, con pedir menos comida a domicilio ya ahorras bastante; pero si quieres comprar un departamento, solo planeando bien y ahorrando poco a poco se puede lograr.'
          }
        ]
      }
    ]
  },

  /* ==================== 8 · 无论/不管…都/也 ==================== */
  {
    id: 'wulun-dou',
    tema: '无论/不管…都/也',
    titulo: '无论 y 不管…都/也 (pase lo que pase)',
    regla: '«无论 / 不管 + opción múltiple o interrogativo，S + 都/也 + V» indica que una decisión o resultado se mantiene sin importar las circunstancias. «不管» es más coloquial y «无论» algo más formal, pero los dos exigen «都» o «也» antes del verbo final. Error típico de hispanohablante: poner una sola afirmación cerrada detrás de «不管» (*不管明天下雨) en lugar de abrir opciones («下雨还是晴天», «谁», «什么», «多难»), u olvidar «都/也».',
    nota: 'Lo que sigue a «无论/不管» SIEMPRE debe estar abierto: una disyuntiva («A 还是 B», «V 不 V»), un interrogativo («谁», «哪儿», «怎么») o «多(么) + adjetivo».',
    fallos: [
      'Puse una frase cerrada tras 不管 (不管下雨) sin 还是 ni interrogativo',
      'Olvidé poner 都 o 也 en la segunda cláusula',
      'Puse 都/也 antes del sujeto en vez de antes del verbo',
      'Confundí 不管 (sin importar cuál) con 虽然 (aunque ya pasa)',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Presenta dos posibilidades opuestas con «不管 + A 还是 B，我都…». Asegúrate de incluir ambas opciones con «还是» y cerrar con «都» antes del verbo.',
        situacion: 'Estás organizando una salida al parque o una visita familiar para mañana y aseguras que vas porque vas.',
        molde: '不管明天___还是___，我都___。',
        vocabulario: [
          { hanzi: '不管', pinyin: 'bùguǎn', significado: 'sin importar / dé igual' },
          { hanzi: '晴天', pinyin: 'qíngtiān', significado: 'día soleado' },
          { hanzi: '打车', pinyin: 'dǎchē', significado: 'tomar taxi' },
          { hanzi: '公园', pinyin: 'gōngyuán', significado: 'parque' },
          { hanzi: '准时', pinyin: 'zhǔnshí', significado: 'puntual' },
          { hanzi: '一定', pinyin: 'yídìng', significado: 'sin falta / seguro' }
        ],
        modelos: [
          {
            hanzi: '不管明天下雨还是晴天，我都要去公园跑步。',
            pinyin: 'Bùguǎn míngtiān xià yǔ háishi qíngtiān, wǒ dōu yào qù gōngyuán pǎobù.',
            significado: 'Llueva o haga sol mañana, de todas formas voy a ir a correr al parque.'
          },
          {
            hanzi: '不管明天坐地铁还是打车，我都一定会准时到场。',
            pinyin: 'Bùguǎn míngtiān zuò dìtiě háishi dǎchē, wǒ dōu yídìng huì zhǔnshí dàochǎng.',
            significado: 'Ya sea que mañana vaya en metro o en taxi, seguro llego puntual.'
          }
        ]
      },
      {
        consigna: 'Usa una palabra interrogativa («什么», «哪儿», «怎么») detrás de «无论» para abarcar cualquier escenario posible y cierra con «都» o «也».',
        situacion: 'Despides o animas a un amigo que se va de intercambio o empieza un trabajo nuevo en otra ciudad.',
        molde: '别担心，无论___，我们___。',
        vocabulario: [
          { hanzi: '无论', pinyin: 'wúlùn', significado: 'sea como sea / sin importar' },
          { hanzi: '困难', pinyin: 'kùnnan', significado: 'dificultad' },
          { hanzi: '解决', pinyin: 'jiějué', significado: 'resolver' },
          { hanzi: '出差', pinyin: 'chūchāi', significado: 'salir de viaje de trabajo' },
          { hanzi: '保持', pinyin: 'bǎochí', significado: 'mantener' },
          { hanzi: '联系', pinyin: 'liánxì', significado: 'contacto' }
        ],
        modelos: [
          {
            hanzi: '别担心，无论遇到什么困难，我们都会一起想办法解决。',
            pinyin: 'Bié dānxīn, wúlùn yùdào shénme kùnnan, wǒmen dōu huì yìqǐ xiǎng bànfǎ jiějué.',
            significado: 'No te preocupes: pase el problema que pase, juntos vamos a buscar cómo resolverlo.'
          },
          {
            hanzi: '别担心，无论你去哪儿出差，我们每天也都保持联系。',
            pinyin: 'Bié dānxīn, wúlùn nǐ qù nǎr chūchāi, wǒmen měitiān yě dōu bǎochí liánxì.',
            significado: 'No te preocupes: vayas a donde vayas de viaje de trabajo, también nos mantenemos en contacto diario.'
          }
        ]
      },
      {
        consigna: 'Expresa firmeza ante un grado extremo con «不管 + (sujeto/objeto) + 多 + adjetivo，我也…». Aquí «多» antes del adjetivo significa «por más… que sea», no es pregunta.',
        situacion: 'Hablas de una meta personal exigente —dominar los caracteres chinos o terminar una carrera— que piensas cumplir cueste lo que cueste.',
        molde: '我知道这件事不容易，但不管___多___，我也___，不会轻易放弃。',
        vocabulario: [
          { hanzi: '轻易', pinyin: 'qīngyì', significado: 'fácilmente / a la ligera' },
          { hanzi: '放弃', pinyin: 'fàngqì', significado: 'rendirse / abandonar' },
          { hanzi: '坚持', pinyin: 'jiānchí', significado: 'perseverar' },
          { hanzi: '按时', pinyin: 'ànshí', significado: 'a tiempo / puntual' },
          { hanzi: '远', pinyin: 'yuǎn', significado: 'lejos' },
          { hanzi: '冷', pinyin: 'lěng', significado: 'frío' }
        ],
        modelos: [
          {
            hanzi: '我知道这件事不容易，但不管汉字多难写，我也会每天坚持练，不会轻易放弃。',
            pinyin: 'Wǒ zhīdào zhè jiàn shì bù róngyì, dàn bùguǎn Hànzì duō nánxiě, wǒ yě huì měitiān jiānchí liàn, bú huì qīngyì fàngqì.',
            significado: 'Sé que esto no es fácil, pero por más difíciles que sean de escribir los caracteres, voy a practicar todos los días y no me voy a rendir así nomás.'
          },
          {
            hanzi: '我知道这件事不容易，但不管学校多远、冬天多冷，我也要按时去上课，不会轻易放弃。',
            pinyin: 'Wǒ zhīdào zhè jiàn shì bù róngyì, dàn bùguǎn xuéxiào duō yuǎn, dōngtiān duō lěng, wǒ yě yào ànshí qù shàngkè, bú huì qīngyì fàngqì.',
            significado: 'Sé que esto no es fácil, pero por más lejos que quede la escuela o frío que haga en invierno, voy a llegar a tiempo a clase y no voy a tirar la toalla.'
          }
        ]
      }
    ]
  },

  /* ==================== 9 · 既然…就/那 ==================== */
  {
    id: 'jiran-jiu',
    tema: '既然…就/那',
    titulo: '既然…就/那 (ya que…, entonces…)',
    regla: '«既然 + hecho ya aceptado，就 / 那(么) + consejo o conclusión» parte de una realidad conocida por ambos hablantes para proponer qué hacer enseguida («ya que viniste, quédate»). A diferencia de «因为…所以», no explica una causa nueva, sino que razona y aconseja sobre algo evidente. Error típico de hispanohablante: combinar «既然» con «所以» (*既然下雨了，所以别去) o usar «既然» para una suposición futura que todavía no ocurre.',
    nota: 'La segunda cláusula suele abrir con «那 / 那么» o llevar «就» antes del verbo («既然不喜欢，那就别买了»).',
    fallos: [
      'Mezclé 既然 con 所以 en lugar de 就 o 那(么)',
      'Usé 既然 para una hipótesis futura en vez de un hecho ya dado',
      'Puse 就 antes del sujeto en vez de antes del verbo',
      'Usé 既然 donde correspondía 因为 (presentar una causa nueva)',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Haz una invitación o sugerencia amable a partir de algo que ya pasó usando «既然…已经…了，就…吧». Recuerda cerrar con «就…吧», sin «所以».',
        situacion: 'Un amigo ya llegó hasta la puerta de tu edificio o ya compró sus boletos de viaje y todavía anda dudando.',
        molde: '既然你已经___了，就___吧。',
        vocabulario: [
          { hanzi: '既然', pinyin: 'jìrán', significado: 'ya que / puesto que' },
          { hanzi: '楼下', pinyin: 'lóuxià', significado: 'planta baja / abajo del edificio' },
          { hanzi: '上来', pinyin: 'shànglai', significado: 'subir (hacia aquí)' },
          { hanzi: '票', pinyin: 'piào', significado: 'boleto' },
          { hanzi: '好好', pinyin: 'hǎohāo', significado: 'bien / a gusto' },
          { hanzi: '玩', pinyin: 'wán', significado: 'divertirse / pasear' }
        ],
        modelos: [
          {
            hanzi: '既然你已经到楼下了，就上来喝杯茶再走吧。',
            pinyin: 'Jìrán nǐ yǐjīng dào lóuxià le, jiù shànglai hē bēi chá zài zǒu ba.',
            significado: 'Ya que llegaste abajo del edificio, sube a tomarte un té antes de irte.'
          },
          {
            hanzi: '既然你已经买了票，就别想那么多了，好好去玩吧。',
            pinyin: 'Jìrán nǐ yǐjīng mǎi le piào, jiù bié xiǎng nàme duō le, hǎohāo qù wán ba.',
            significado: 'Ya que compraste el boleto, ya ni le des tantas vueltas y vete a disfrutar.'
          }
        ]
      },
      {
        consigna: 'Propón cambiar de plan sobre la marcha usando «既然…，那就别…了». Colocar «那就» marca el paso lógico de lo observado a la decisión práctica.',
        situacion: 'Llegaron a un restaurante con fila larguísima o ves que tu amigo se está probando algo que no le convence.',
        molde: '既然___，那就别___了，我们___吧。',
        vocabulario: [
          { hanzi: '排队', pinyin: 'páiduì', significado: 'hacer fila' },
          { hanzi: '等', pinyin: 'děng', significado: 'esperar' },
          { hanzi: '换', pinyin: 'huàn', significado: 'cambiar' },
          { hanzi: '合适', pinyin: 'héshì', significado: 'quedar bien / adecuado' },
          { hanzi: '别的', pinyin: 'biéde', significado: 'otro / diferente' },
          { hanzi: '逛逛', pinyin: 'guàngguang', significado: 'dar una vuelta / mirar tiendas' }
        ],
        modelos: [
          {
            hanzi: '既然这里排队这么长，那就别等了，我们换一家饭馆吧。',
            pinyin: 'Jìrán zhèlǐ páiduì zhème cháng, nà jiù bié děng le, wǒmen huàn yì jiā fànguǎn ba.',
            significado: 'Ya que aquí la fila está tan larga, mejor ni esperemos; vámonos a otra fonda.'
          },
          {
            hanzi: '既然你觉得这件衣服不太合适，那就别买了，我们去别的店逛逛吧。',
            pinyin: 'Jìrán nǐ juéde zhè jiàn yīfu bú tài héshì, nà jiù bié mǎi le, wǒmen qù biéde diàn guàngguang ba.',
            significado: 'Ya que sientes que esa prenda no te convence, mejor no la compres; vamos a darnos una vuelta a otra tienda.'
          }
        ]
      },
      {
        consigna: 'Formula un consejo más serio de compromiso usando «既然已经…了，就应该 / 就得…，这样才…». Aquí razonas a partir de una decisión ya tomada para señalar qué responsabilidad conlleva.',
        situacion: 'Platicas con un amigo sobre aprovechar una beca de estudios o cumplir con una promesa que ya aceptó.',
        molde: '既然已经___了，就___，这样才___。',
        vocabulario: [
          { hanzi: '决定', pinyin: 'juédìng', significado: 'decidir' },
          { hanzi: '留学', pinyin: 'liúxué', significado: 'estudiar en el extranjero' },
          { hanzi: '应该', pinyin: 'yīnggāi', significado: 'deber / tener que' },
          { hanzi: '后悔', pinyin: 'hòuhuǐ', significado: 'arrepentirse' },
          { hanzi: '答应', pinyin: 'dāying', significado: 'aceptar / prometer' },
          { hanzi: '放心', pinyin: 'fàngxīn', significado: 'quedarse tranquilo' }
        ],
        modelos: [
          {
            hanzi: '既然已经决定出国留学了，就应该认真学好汉语，这样才不会后悔。',
            pinyin: 'Jìrán yǐjīng juédìng chūguó liúxué le, jiù yīnggāi rènzhēn xuéhǎo Hànyǔ, zhèyàng cái bú huì hòuhuǐ.',
            significado: 'Ya que decidiste irte a estudiar al extranjero, deberías estudiar bien chino en serio; así no te vas a arrepentir.'
          },
          {
            hanzi: '既然已经答应帮忙了，就得把事情做好，这样大家才会放心。',
            pinyin: 'Jìrán yǐjīng dāying bāngmáng le, jiù děi bǎ shìqing zuòhǎo, zhèyàng dàjiā cái huì fàngxīn.',
            significado: 'Ya que aceptaste ayudar, hay que hacer bien las cosas; así todos se van a quedar tranquilos.'
          }
        ]
      }
    ]
  }
]);
