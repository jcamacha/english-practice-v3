/*
 * Contenido · Gramática china (actividad "gramatica-zh").
 * 12 temas x 3 tareas cada uno (36 tareas progresivas).
 * Formato campo por campo: ARQUITECTURA.md §5.4.
 */
App.contenido('gramatica-zh', [
  /* ==================== 1 · 了 ==================== */
  {
    id: 'le',
    tema: '了',
    titulo: '了 de acción completada y cambio',
    regla: '«了» (le) no equivale al pretérito del español: pegado tras el verbo (S + V + 了 + cantidad + O) marca acción completada, y al final de la oración indica que la situación cambió respecto a antes. Si solo cuentas un hábito pasado o una verdad general, no se pone 了. Error típico de hispanohablante: dejar «了» en oraciones negativas pasadas; en negativo se usa «没(有) + V» y se quita 了.',
    nota: 'Si el objeto no lleva cantidad ni modificador («买了书»), suele sonar incompleto: agrega un segundo 了 al final o sigue con otra cláusula («买了书就回家»).',
    fallos: [
      'Puse 了 junto con 没 en una oración negativa',
      'Coloqué 了 después del objeto en vez de pegarlo al verbo',
      'Faltó cantidad o segunda cláusula después de V + 了 + O',
      'Usé 了 para un hábito o situación fija que no lo lleva',
      'Tonos, pinyin o caracteres'
    ],
    tareas: [
      {
        consigna: 'Cuenta qué compraste hoy en la mañana usando la estructura objetivo S + V + 了 + cantidad + O. Colocar «了» justo detrás del verbo y dar una cantidad concreta cierra la acción sin necesidad de otro 了.',
        situacion: 'Llegaste a la oficina con café y pan dulce; un compañero te pregunta si ya desayunaste.',
        molde: '今天早上我___了___，现在___。',
        vocabulario: [
          { hanzi: '买', pinyin: 'mǎi', significado: 'comprar' },
          { hanzi: '杯', pinyin: 'bēi', significado: 'taza / vaso (clasificador)' },
          { hanzi: '咖啡', pinyin: 'kāfēi', significado: 'café' },
          { hanzi: '面包', pinyin: 'miànbāo', significado: 'pan' },
          { hanzi: '喝', pinyin: 'hē', significado: 'beber / tomar' },
          { hanzi: '饱', pinyin: 'bǎo', significado: 'lleno / satisfecho' }
        ],
        modelos: [
          {
            hanzi: '今天早上我买了一杯咖啡和一个面包，现在一点儿也不饿了。',
            pinyin: 'Jīntiān zǎoshang wǒ mǎi le yì bēi kāfēi hé yí gè miànbāo, xiànzài yìdiǎnr yě bú è le.',
            significado: 'Hoy en la mañana compré un café y un pan; ahorita ya no tengo nada de hambre.'
          },
          {
            hanzi: '今天早上我喝了两杯水，吃了三个包子，现在已经很饱了。',
            pinyin: 'Jīntiān zǎoshang wǒ hē le liǎng bēi shuǐ, chī le sān gè bāozi, xiànzài yǐjīng hěn bǎo le.',
            significado: 'Hoy en la mañana tomé dos vasos de agua y comí tres bollos al vapor; ahorita ya estoy bien lleno.'
          }
        ]
      },
      {
        consigna: 'Aclara lo que no hiciste hace rato y lo que ya resolviste usando «没(有) + V» (sin 了) frente a «已经…了». Así practicas la regla clave: en pasado negativo «没» reemplaza por completo a «了».',
        situacion: 'Un amigo te reclama que no viste su mensaje de WhatsApp, pero ya lo revisaste ahorita y le respondes.',
        molde: '不好意思，刚才我没___，现在已经___了。',
        vocabulario: [
          { hanzi: '刚才', pinyin: 'gāngcái', significado: 'hace un momento' },
          { hanzi: '看', pinyin: 'kàn', significado: 'ver / mirar' },
          { hanzi: '手机', pinyin: 'shǒujī', significado: 'celular' },
          { hanzi: '已经', pinyin: 'yǐjīng', significado: 'ya' },
          { hanzi: '回', pinyin: 'huí', significado: 'contestar / regresar' },
          { hanzi: '电话', pinyin: 'diànhuà', significado: 'teléfono / llamada' }
        ],
        modelos: [
          {
            hanzi: '不好意思，刚才我没看手机，现在已经回你了。',
            pinyin: 'Bù hǎoyìsi, gāngcái wǒ méi kàn shǒujī, xiànzài yǐjīng huí nǐ le.',
            significado: 'Disculpa, hace rato no vi el celular; ahorita ya te contesté.'
          },
          {
            hanzi: '不好意思，刚才我没听到电话，现在已经到楼下了。',
            pinyin: 'Bù hǎoyìsi, gāngcái wǒ méi tīngdào diànhuà, xiànzài yǐjīng dào lóuxià le.',
            significado: 'Disculpa, hace rato no escuché el teléfono; ahorita ya llegué abajo del edificio.'
          }
        ]
      },
      {
        consigna: 'Enlaza una acción completada antes de otro evento con «V1 + 了 + O + 以后就…» y remata con cambio de estado «不…了». El primer 了 marca el cierre previo al segundo verbo y el último 了 señala un hábito nuevo.',
        situacion: 'Explicas en consulta o con un amigo que después de enfermarte cambiaste tus hábitos de comida o sueño.',
        molde: '我___了___以后就___，现在再也不___了。',
        vocabulario: [
          { hanzi: '以后', pinyin: 'yǐhòu', significado: 'después de' },
          { hanzi: '生病', pinyin: 'shēngbìng', significado: 'enfermarse' },
          { hanzi: '休息', pinyin: 'xiūxi', significado: 'descansar' },
          { hanzi: '早', pinyin: 'zǎo', significado: 'temprano' },
          { hanzi: '睡觉', pinyin: 'shuìjiào', significado: 'dormir' },
          { hanzi: '晚上', pinyin: 'wǎnshang', significado: 'noche / en la noche' }
        ],
        modelos: [
          {
            hanzi: '我生了一次病以后就天天早睡觉，现在再也不晚上喝咖啡了。',
            pinyin: 'Wǒ shēng le yí cì bìng yǐhòu jiù tiāntiān zǎo shuìjiào, xiànzài zài yě bù wǎnshang hē kāfēi le.',
            significado: 'Después de que me enfermé una vez me duermo temprano todos los días; ya nunca tomo café en la noche.'
          },
          {
            hanzi: '我看了医生以后就多休息，现在再也不那么累了。',
            pinyin: 'Wǒ kàn le yīshēng yǐhòu jiù duō xiūxi, xiànzài zài yě bú nàme lèi le.',
            significado: 'Después de ir al doctor descansé más; ya no me siento tan cansado como antes.'
          }
        ]
      }
    ]
  },

  /* ==================== 2 · 过 ==================== */
  {
    id: 'guo',
    tema: '过',
    titulo: '过 de experiencia vivida',
    regla: '«过» (guo) justo después del verbo expresa que alguien ha vivido cierta experiencia al menos una vez hasta hoy y que ese evento ya concluyó. A diferencia de «了», no sirve para reportar algo puntual de ayer cuyo efecto sigue vigente. Error típico de hispanohablante: negar con «不» o borrar «过» al decir «no lo he hecho»; la negación obligatoria es «没(有) + V + 过» conservando «过».',
    nota: 'Para preguntar por experiencias se usa «V + 过 + O + 吗？» o «V + 过 + 没有？». Con «从来没» (nunca jamás) el uso de «过» es casi obligatorio.',
    fallos: [
      'Quité 过 en una oración negativa con 没',
      'Usé 不 en lugar de 没 para negar 过',
      'Usé 过 en vez de 了 para un hecho puntual de ayer',
      'Separé 过 del verbo',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Pregunta y responde sobre una experiencia previa usando «V + 过 + O + 吗？» y «以前 + V + 过». Al mantener «过» pegado al verbo y sumar «以前» ubicas la vivencia en algún momento pasado sin precisar fecha.',
        situacion: 'Platicas con un compañero de clase sobre comida china o viajes dentro del país.',
        molde: '你___过___吗？我以前___过___。',
        vocabulario: [
          { hanzi: '以前', pinyin: 'yǐqián', significado: 'antes / anteriormente' },
          { hanzi: '吃', pinyin: 'chī', significado: 'comer' },
          { hanzi: '饺子', pinyin: 'jiǎozi', significado: 'empanadillas chinas' },
          { hanzi: '去', pinyin: 'qù', significado: 'ir' },
          { hanzi: '北京', pinyin: 'Běijīng', significado: 'Pekín' },
          { hanzi: '次', pinyin: 'cì', significado: 'vez (frecuencia)' }
        ],
        modelos: [
          {
            hanzi: '你吃过饺子吗？我以前在中国餐厅吃过两次。',
            pinyin: 'Nǐ chī guo jiǎozi ma? Wǒ yǐqián zài Zhōngguó cāntīng chī guo liǎng cì.',
            significado: '¿Has comido jiaozi? Yo antes comí dos veces en un restaurante chino.'
          },
          {
            hanzi: '你去过北京吗？我以前跟家人去过一次。',
            pinyin: 'Nǐ qù guo Běijīng ma? Wǒ yǐqián gēn jiārén qù guo yí cì.',
            significado: '¿Has ido a Pekín? Yo fui una vez antes con mi familia.'
          }
        ]
      },
      {
        consigna: 'Contrasta algo que nunca has hecho usando «从来没 + V + 过» con algo que sí experimentaste con «不过我 + V + 过». Recuerda no sustituir «没» por «不» ni soltar «过» en la cláusula negativa.',
        situacion: 'Tus amigos están planeando ir a cantar karaoke o esquiar, y cuentas qué sí conoces y qué sería nuevo para ti.',
        molde: '我从来没___过___，不过我___过___。',
        vocabulario: [
          { hanzi: '从来', pinyin: 'cónglái', significado: 'desde siempre / jamás (con neg.)' },
          { hanzi: '唱', pinyin: 'chàng', significado: 'cantar' },
          { hanzi: '歌', pinyin: 'gē', significado: 'canción' },
          { hanzi: '听', pinyin: 'tīng', significado: 'escuchar' },
          { hanzi: '不过', pinyin: 'búguò', significado: 'sin embargo / pero' },
          { hanzi: '看', pinyin: 'kàn', significado: 'ver / leer' }
        ],
        modelos: [
          {
            hanzi: '我从来没唱过中文歌，不过我听过很多。',
            pinyin: 'Wǒ cónglái méi chàng guo Zhōngwén gē, búguò wǒ tīng guo hěn duō.',
            significado: 'Nunca he cantado canciones en chino, pero he escuchado muchas.'
          },
          {
            hanzi: '我从来没坐过高铁，不过我坐过飞机。',
            pinyin: 'Wǒ cónglái méi zuò guo gāotiě, búguò wǒ zuò guo fēijī.',
            significado: 'Nunca he viajado en tren de alta velocidad, pero sí he viajado en avión.'
          }
        ]
      },
      {
        consigna: 'Combina en una misma respuesta «过» (experiencia acumulada con frecuencia) y «了» (un evento concreto cerrado) usando «V + 过 + número + 次» y «去年/上个月 + V + 了». Esta dupla demuestra que distingues experiencia general de acción puntual.',
        situacion: 'En una entrevista o charla de trabajo te preguntan si conoces cierta ciudad o si ya has trabajado con clientes extranjeros.',
        molde: '我以前___过___次___，去年我还___了___。',
        vocabulario: [
          { hanzi: '工作', pinyin: 'gōngzuò', significado: 'trabajar / trabajo' },
          { hanzi: '去年', pinyin: 'qùnián', significado: 'el año pasado' },
          { hanzi: '公司', pinyin: 'gōngsī', significado: 'empresa' },
          { hanzi: '帮', pinyin: 'bāng', significado: 'ayudar' },
          { hanzi: '朋友', pinyin: 'péngyou', significado: 'amigo' },
          { hanzi: '学', pinyin: 'xué', significado: 'estudiar / aprender' }
        ],
        modelos: [
          {
            hanzi: '我以前帮朋友做过三次翻译，去年我还在一家公司工作了半年。',
            pinyin: 'Wǒ yǐqián bāng péngyou zuò guo sān cì fānyì, qùnián wǒ hái zài yì jiā gōngsī gōngzuò le bàn nián.',
            significado: 'Antes ayudé tres veces a un amigo con traducciones, y el año pasado además trabajé medio año en una empresa.'
          },
          {
            hanzi: '我以前来过两次上海，去年我还在这里学了三个月汉语。',
            pinyin: 'Wǒ yǐqián lái guo liǎng cì Shànghǎi, qùnián wǒ hái zài zhèlǐ xué le sān gè yuè Hànyǔ.',
            significado: 'Antes vine dos veces a Shanghái, y el año pasado además estudié tres meses de chino aquí.'
          }
        ]
      }
    ]
  },

  /* ==================== 3 · 是…的 ==================== */
  {
    id: 'shi-de',
    tema: '是…的',
    titulo: '是…的 para enfocar cómo, cuándo o dónde',
    regla: '«是…的» (shì…de) se usa cuando todos ya saben que la acción ocurrió y quieres resaltar un dato específico: cuándo, dónde, cómo, con quién o para qué se hizo. «是» va justo antes del detalle enfocado y «的» cierra la frase (o va antes del objeto si no es pronombre). Error típico de hispanohablante: mezclar «了» y «的» al final o negar con «没» en vez de «不是…的».',
    nota: 'En una conversación sobre una acción nueva que el oyente aún desconoce, usa «了», no «是…的».',
    fallos: [
      'Puse 了 y 的 juntos en la misma cláusula',
      'Coloqué 是 antes del sujeto en vez de antes del dato enfocado',
      'Negué con 没 en lugar de 不是…的',
      'Usé 是…的 para anunciar una noticia en vez de enfocar un detalle',
      'Orden de tiempo o lugar dentro de 是…的'
    ],
    tareas: [
      {
        consigna: 'Explica el medio de transporte o el lugar exacto de una acción ya evidente usando «S + 是 + cómo / 在 + lugar + V + 的». Poner «是» delante del medio o lugar destaca justo ese dato sin volver a usar «了».',
        situacion: 'Llegaste con unos tenis nuevos y tu amigo ve que llegaste rápido a la cita.',
        molde: '我今天是___来的，这双___也是在___买的。',
        vocabulario: [
          { hanzi: '坐', pinyin: 'zuò', significado: 'ir en (transporte) / sentarse' },
          { hanzi: '地铁', pinyin: 'dìtiě', significado: 'metro' },
          { hanzi: '双', pinyin: 'shuāng', significado: 'par (clasificador)' },
          { hanzi: '鞋', pinyin: 'xié', significado: 'zapatos / tenis' },
          { hanzi: '网上', pinyin: 'wǎngshàng', significado: 'en internet / en línea' },
          { hanzi: '店', pinyin: 'diàn', significado: 'tienda' }
        ],
        modelos: [
          {
            hanzi: '我今天是坐地铁来的，这双鞋也是在网上买的。',
            pinyin: 'Wǒ jīntiān shì zuò dìtiě lái de, zhè shuāng xié yě shì zài wǎngshàng mǎi de.',
            significado: 'Hoy vine en metro, y estos tenis también los compré en línea.'
          },
          {
            hanzi: '我今天是骑自行车来的，这双鞋是在那家小店买的。',
            pinyin: 'Wǒ jīntiān shì qí zìxíngchē lái de, zhè shuāng xié shì zài nà jiā xiǎodiàn mǎi de.',
            significado: 'Hoy vine en bici, y estos tenis los compré en esa tiendita.'
          }
        ]
      },
      {
        consigna: 'Formula la pregunta de tiempo «是什么时候…的» y corrige una suposición con «不是…，是…的». La negación «不是» desmiente solo el dato equivocado sin negar que la acción haya sucedido.',
        situacion: 'Un colega cree que llegaste ayer en la noche a la ciudad o que mandaste el correo hoy, y lo aclaras.',
        molde: '你是___时候___的？我不是___，我是___的。',
        vocabulario: [
          { hanzi: '什么时候', pinyin: 'shénme shíhou', significado: 'cuándo' },
          { hanzi: '昨天', pinyin: 'zuótiān', significado: 'ayer' },
          { hanzi: '前天', pinyin: 'qiántiān', significado: 'antier' },
          { hanzi: '上午', pinyin: 'shàngwǔ', significado: 'en la mañana' },
          { hanzi: '发', pinyin: 'fā', significado: 'enviar (mensaje/correo)' },
          { hanzi: '到', pinyin: 'dào', significado: 'llegar' }
        ],
        modelos: [
          {
            hanzi: '你是什么时候到的？我不是昨天晚上到的，我是前天上午到的。',
            pinyin: 'Nǐ shì shénme shíhou dào de? Wǒ bú shì zuótiān wǎnshang dào de, wǒ shì qiántiān shàngwǔ dào de.',
            significado: '¿Cuándo llegaste? No llegué ayer en la noche, llegué antier en la mañana.'
          },
          {
            hanzi: '你是什么时候发的？我不是今天发的，我是昨天下午发的。',
            pinyin: 'Nǐ shì shénme shíhou fā de? Wǒ bú shì jīntiān fā de, wǒ shì zuótiān xiàwǔ fā de.',
            significado: '¿Cuándo lo enviaste? No lo envié hoy, lo envié ayer en la tarde.'
          }
        ]
      },
      {
        consigna: 'Enfoca compañía y lugar juntos con «S + 是 + tiempo/compañía + lugar + V + O + 的» (o colocando «的» antes del objeto). Al agrupar varios detalles después de «是», recuerda mantener el orden chino: tiempo → compañía → lugar → verbo.',
        situacion: 'Le platicas a un conocido dónde y con quién aprendiste a cocinar o estudiaste chino hace un par de años.',
        molde: '我不是一个人___的，我是___跟___一起在___学___的。',
        vocabulario: [
          { hanzi: '前年', pinyin: 'qiánnián', significado: 'el año antepasado' },
          { hanzi: '跟', pinyin: 'gēn', significado: 'con' },
          { hanzi: '一起', pinyin: 'yìqǐ', significado: 'juntos' },
          { hanzi: '大学', pinyin: 'dàxué', significado: 'universidad' },
          { hanzi: '老师', pinyin: 'lǎoshī', significado: 'maestro / profesor' },
          { hanzi: '做菜', pinyin: 'zuòcài', significado: 'cocinar' }
        ],
        modelos: [
          {
            hanzi: '我不是一个人学的，我是前年跟朋友一起在大学学汉语的。',
            pinyin: 'Wǒ bú shì yí gè rén xué de, wǒ shì qiánnián gēn péngyou yìqǐ zài dàxué xué Hànyǔ de.',
            significado: 'No lo estudié solo: estudié chino el año antepasado junto con un amigo en la universidad.'
          },
          {
            hanzi: '我不是一个人学的，我是去年跟中国老师一起在家里学做菜的。',
            pinyin: 'Wǒ bú shì yí gè rén xué de, wǒ shì qùnián gēn Zhōngguó lǎoshī yìqǐ zài jiālǐ xué zuòcài de.',
            significado: 'No lo aprendí solo: aprendí a cocinar el año pasado con una maestra china en casa.'
          }
        ]
      }
    ]
  },

  /* ==================== 4 · 比/没有 ==================== */
  {
    id: 'bi-meiyou',
    tema: '比/没有',
    titulo: '比 y 没有 para comparar',
    regla: 'Para expresar superioridad se sigue el orden fijo «A + 比 + B + adjetivo»; para decir que A no alcanza a B se usa «A + 没有 + B (+ 那么/这么) + adjetivo». Nunca pongas «很» ni «非常» antes del adjetivo en comparaciones con «比». Error típico de hispanohablante: escribir «A es más caro que B» con «很» («A 比 B 很贵») o colocar el adjetivo antes de «比».',
    nota: 'Para marcar diferencia de grado usa «得多» o «多了» («mucho más») o «一点儿» («un poco más») DESPUÉS del adjetivo: «今天比昨天冷一点儿».',
    fallos: [
      'Puse 很 o 非常 delante del adjetivo con 比',
      'Puse el adjetivo antes de 比 como en español',
      'Puse 一点儿 o 多了 antes del adjetivo en vez de después',
      'Usé 不比 donde correspondía 没有 (no tan... como)',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Compara dos opciones cotidianas usando «A + 比 + B + adjetivo» y matiza con «一点儿» después del adjetivo. Mantén el adjetivo limpio sin «很» y coloca el grado ligero al final.',
        situacion: 'Estás comparando dos departamentos para rentar o dos teléfonos que viste en la tienda.',
        molde: '这个___比那个___，不过也___一点儿。',
        vocabulario: [
          { hanzi: '房子', pinyin: 'fángzi', significado: 'casa / departamento' },
          { hanzi: '大', pinyin: 'dà', significado: 'grande' },
          { hanzi: '贵', pinyin: 'guì', significado: 'caro' },
          { hanzi: '离', pinyin: 'lí', significado: 'distar de / estar lejos de' },
          { hanzi: '近', pinyin: 'jìn', significado: 'cerca' },
          { hanzi: '新', pinyin: 'xīn', significado: 'nuevo' }
        ],
        modelos: [
          {
            hanzi: '这个房子比那个大，不过也贵一点儿。',
            pinyin: 'Zhège fángzi bǐ nàge dà, búguò yě guì yìdiǎnr.',
            significado: 'Este departamento es más grande que aquel, aunque también es un poco más caro.'
          },
          {
            hanzi: '这个手机比那个新，不过也重一点儿。',
            pinyin: 'Zhège shǒujī bǐ nàge xīn, búguò yě zhòng yìdiǎnr.',
            significado: 'Este celular es más nuevo que aquel, aunque también pesa un poco más.'
          }
        ]
      },
      {
        consigna: 'Suaviza una comparación con «A + 没有 + B + 那么 + adjetivo» y agrega un argumento con «而且». «没有…那么» equivale a «no tan… como» sin sonar agresivo.',
        situacion: 'Un amigo piensa que ir en metro o estudiar chino es demasiado pesado, y tú le das tu punto de vista comparándolo con otra opción.',
        molde: '我觉得___没有___那么___，而且___。',
        vocabulario: [
          { hanzi: '觉得', pinyin: 'juéde', significado: 'opinar / parecer' },
          { hanzi: '那么', pinyin: 'nàme', significado: 'tan (como eso)' },
          { hanzi: '难', pinyin: 'nán', significado: 'difícil' },
          { hanzi: '快', pinyin: 'kuài', significado: 'rápido' },
          { hanzi: '方便', pinyin: 'fāngbiàn', significado: 'práctico / cómodo' },
          { hanzi: '而且', pinyin: 'érqiě', significado: 'además' }
        ],
        modelos: [
          {
            hanzi: '我觉得坐地铁没有开车那么累，而且很方便。',
            pinyin: 'Wǒ juéde zuò dìtiě méiyǒu kāichē nàme lèi, érqiě hěn fāngbiàn.',
            significado: 'Creo que ir en metro no es tan cansado como manejar, y además es muy práctico.'
          },
          {
            hanzi: '我觉得汉字没有大家说的那么难，而且越学越有意思。',
            pinyin: 'Wǒ juéde Hànzì méiyǒu dàjiā shuō de nàme nán, érqiě yuè xué yuè yǒuyìsi.',
            significado: 'Creo que los caracteres chinos no son tan difíciles como dice la gente, y además mientras más estudias más interesantes se vuelven.'
          }
        ]
      },
      {
        consigna: 'Combina en una sola oración «比» con una diferencia concreta (por ejemplo «多/早/贵 + número») y «没有» para equilibrar pros y contras. Así practicas que la medida exacta va después del adjetivo.',
        situacion: 'Evalúas un cambio de trabajo o de horario de clases comparando sueldo, tiempo o presión frente a tu situación anterior.',
        molde: '新___虽然比以前的___了___，但是___没有以前___。',
        vocabulario: [
          { hanzi: '虽然', pinyin: 'suīrán', significado: 'aunque' },
          { hanzi: '以前', pinyin: 'yǐqián', significado: 'antes / anterior' },
          { hanzi: '工资', pinyin: 'gōngzī', significado: 'sueldo' },
          { hanzi: '高', pinyin: 'gāo', significado: 'alto' },
          { hanzi: '时间', pinyin: 'shíjiān', significado: 'tiempo' },
          { hanzi: '忙', pinyin: 'máng', significado: 'ocupado' }
        ],
        modelos: [
          {
            hanzi: '新工作虽然比以前的远了二十分钟，但是每天没有以前那么忙。',
            pinyin: 'Xīn gōngzuò suīrán bǐ yǐqián de yuǎn le èrshí fēnzhōng, dànshì měitiān méiyǒu yǐqián nàme máng.',
            significado: 'Aunque el trabajo nuevo queda veinte minutos más lejos que el anterior, todos los días estoy menos ocupado que antes.'
          },
          {
            hanzi: '新课虽然比以前的早了一个小时，但是作业没有以前那么多。',
            pinyin: 'Xīn kè suīrán bǐ yǐqián de zǎo le yí gè xiǎoshí, dànshì zuòyè méiyǒu yǐqián nàme duō.',
            significado: 'Aunque la clase nueva empieza una hora más temprano que la anterior, no hay tanta tarea como antes.'
          }
        ]
      }
    ]
  },

  /* ==================== 5 · 跟…一样 ==================== */
  {
    id: 'gen-yiyang',
    tema: '跟…一样',
    titulo: '跟…一样 de igualdad',
    regla: '«A + 跟 + B + 一样 (+ adjetivo/verbo)» indica que A y B son iguales o comparten una cualidad; para expresar diferencia se dice «A + 跟 + B + 不一样». También puedes sustituir «跟» por «和» (hé). Error típico de hispanohablante: insertar «的» o «很» entre «一样» y el adjetivo («一样的高»); el adjetivo o verbo va pegado justo después de «一样».',
    nota: 'Si ya juntaste ambos elementos al principio («这两个城市一样大»), no hace falta repetir «跟».',
    fallos: [
      'Metí 的 o 很 entre 一样 y el adjetivo',
      'Puse 不 antes de 跟 en vez de decir 不一样',
      'Omití el segundo elemento después de 跟',
      'Confundí el orden de 跟…一样 con 比',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Establece una igualdad directa entre dos cosas con «A + 跟 + B + 一样 + adjetivo». Asegúrate de no poner ni «的» ni «很» antes del adjetivo final.',
        situacion: 'Notas que la mochila, la compu o el precio de un boleto de tu compañero coincide con el tuyo.',
        molde: '我的___跟你的___一样___。',
        vocabulario: [
          { hanzi: '电脑', pinyin: 'diànnǎo', significado: 'computadora' },
          { hanzi: '颜色', pinyin: 'yánsè', significado: 'color' },
          { hanzi: '大小', pinyin: 'dàxiǎo', significado: 'tamaño' },
          { hanzi: '重', pinyin: 'zhòng', significado: 'pesado' },
          { hanzi: '便宜', pinyin: 'piányi', significado: 'barato' },
          { hanzi: '书包', pinyin: 'shūbāo', significado: 'mochila' }
        ],
        modelos: [
          {
            hanzi: '我的电脑跟你的颜色一样，大小也一样。',
            pinyin: 'Wǒ de diànnǎo gēn nǐ de yánsè yíyàng, dàxiǎo yě yíyàng.',
            significado: 'Mi computadora es del mismo color que la tuya, y también del mismo tamaño.'
          },
          {
            hanzi: '我的书包跟你的书包一样重，价钱也一样便宜。',
            pinyin: 'Wǒ de shūbāo gēn nǐ de shūbāo yíyàng zhòng, jiàqian yě yíyàng piányi.',
            significado: 'Mi mochila pesa igual que la tuya y también estuvo igual de barata.'
          }
        ]
      },
      {
        consigna: 'Contrasta dos costumbres o versiones con «A + 跟 + B + 不一样» y explica la diferencia usando «因为». Recuerda negar «一样» como «不一样», nunca negando «跟».',
        situacion: 'Un amigo de intercambio te pregunta si la comida o los horarios aquí son iguales a los de tu ciudad.',
        molde: '这里的___跟我们那儿的___不一样，因为___。',
        vocabulario: [
          { hanzi: '饭菜', pinyin: 'fàncài', significado: 'comida / platillos' },
          { hanzi: '味道', pinyin: 'wèidao', significado: 'sabor' },
          { hanzi: '辣', pinyin: 'là', significado: 'picante' },
          { hanzi: '习惯', pinyin: 'xíguàn', significado: 'costumbre / estar acostumbrado' },
          { hanzi: '天气', pinyin: 'tiānqì', significado: 'clima' },
          { hanzi: '因为', pinyin: 'yīnwèi', significado: 'porque' }
        ],
        modelos: [
          {
            hanzi: '这里的饭菜跟我们那儿的味道不一样，因为他们放的辣很少。',
            pinyin: 'Zhèlǐ de fàncài gēn wǒmen nàr de wèidao bù yíyàng, yīnwèi tāmen fàng de là hěn shǎo.',
            significado: 'La comida de aquí tiene un sabor distinto al de allá en mi tierra, porque le ponen muy poco picante.'
          },
          {
            hanzi: '这里的天气跟我们那儿的天气不一样，因为夏天差不多每天下午都下雨。',
            pinyin: 'Zhèlǐ de tiānqì gēn wǒmen nàr de tiānqì bù yíyàng, yīnwèi xiàtiān chàbuduō měitiān xiàwǔ dōu xià yǔ.',
            significado: 'El clima de aquí es distinto al de allá, porque en verano casi todas las tardes llueve.'
          }
        ]
      },
      {
        consigna: 'Usa «跟…一样 + verbo» para expresar una opinión o hábito compartido, y combina con «跟以前不一样» para marcar evolución. Colocar «一样» antes de verbos como «喜欢» o «觉得» funciona como «al igual que».',
        situacion: 'En una charla de equipo coincides con una compañera y además señalas cómo ha cambiado un proyecto o lugar.',
        molde: '我也跟___一样，觉得现在的___跟以前___了。',
        vocabulario: [
          { hanzi: '也', pinyin: 'yě', significado: 'también' },
          { hanzi: '想法', pinyin: 'xiǎngfǎ', significado: 'idea / opinión' },
          { hanzi: '环境', pinyin: 'huánjìng', significado: 'ambiente / entorno' },
          { hanzi: '公司', pinyin: 'gōngsī', significado: 'empresa' },
          { hanzi: '大家', pinyin: 'dàjiā', significado: 'todos' },
          { hanzi: '好', pinyin: 'hǎo', significado: 'bueno / bien' }
        ],
        modelos: [
          {
            hanzi: '我也跟李明一样，觉得现在的学习环境跟以前不一样了。',
            pinyin: 'Wǒ yě gēn Lǐ Míng yíyàng, juéde xiànzài de xuéxí huánjìng gēn yǐqián bù yíyàng le.',
            significado: 'Yo también opino igual que Li Ming: siento que el ambiente de estudio actual ya no es igual al de antes.'
          },
          {
            hanzi: '我也跟大家一样，觉得这家公司的规定跟以前完全不一样了。',
            pinyin: 'Wǒ yě gēn dàjiā yíyàng, juéde zhè jiā gōngsī de guīdìng gēn yǐqián wánquán bù yíyàng le.',
            significado: 'Yo también coincido con todos en que las reglas de esta empresa ya son completamente distintas a las de antes.'
          }
        ]
      }
    ]
  },

  /* ==================== 6 · 把 ==================== */
  {
    id: 'ba',
    tema: '把',
    titulo: '把 para mover el objeto antes del verbo',
    regla: '«S + 把 + O + V + complemento» adelanta un objeto concreto y ya identificado para mostrar qué le haces y cómo queda. El verbo NUNCA puede ir solo: exige «了», «一下», repetición o un complemento de resultado o dirección. Error típico de hispanohablante: dejar el verbo sin remate («我把门关»), usar «把» con algo indeterminado («un libro cualquiera») o meter la negación después de «把».',
    nota: 'Negaciones («没», «别») y auxiliares («想», «要», «得», «应该») van siempre ANTES de «把»: «别把手机忘了».',
    fallos: [
      'Dejé el verbo solo sin 了, 一下 ni complemento de resultado',
      'Puse 没, 别 o 想 después de 把 en lugar de antes',
      'Usé 把 con un objeto indeterminado o verbo sin acción física/cambio',
      'Repetí el objeto después del verbo',
      'Complemento de dirección o resultado incorrecto'
    ],
    tareas: [
      {
        consigna: 'Pide o describe dos acciones seguidas sobre objetos concretos usando «把 + O + V + 一下» y «把 + O + 放 + lugar». «一下» y el complemento de lugar «在/到…» cumplen el requisito de que el verbo no quede desnudo.',
        situacion: 'Están ordenando el salón o la mesa de la casa antes de que lleguen visitas.',
        molde: '请你把___一下，我再把___放___。',
        vocabulario: [
          { hanzi: '桌子', pinyin: 'zhuōzi', significado: 'mesa' },
          { hanzi: '擦', pinyin: 'cā', significado: 'limpiar pasando un trapo' },
          { hanzi: '椅子', pinyin: 'yǐzi', significado: 'silla' },
          { hanzi: '放', pinyin: 'fàng', significado: 'poner / colocar' },
          { hanzi: '干净', pinyin: 'gānjìng', significado: 'limpio' },
          { hanzi: '门', pinyin: 'mén', significado: 'puerta' }
        ],
        modelos: [
          {
            hanzi: '请你把桌子擦一下，我再把这些书放到书架上。',
            pinyin: 'Qǐng nǐ bǎ zhuōzi cā yíxià, wǒ zài bǎ zhèxiē shū fàng dào shūjià shàng.',
            significado: 'Por favor dale una limpiada a la mesa, y yo luego pongo estos libros en el librero.'
          },
          {
            hanzi: '请你把门关一下，我再把椅子放到客厅里。',
            pinyin: 'Qǐng nǐ bǎ mén guān yíxià, wǒ zài bǎ yǐzi fàng dào kètīng lǐ.',
            significado: 'Por favor cierra la puerta un momento, y yo luego meto las sillas a la sala.'
          }
        ]
      },
      {
        consigna: 'Advierte con «别把…忘在…» y confirma una entrega con «把 + O + V + 给 + persona + 了». Observa que «别» va delante de «把» y «给» introduce al destinatario justo tras el verbo.',
        situacion: 'Vas saliendo de la oficina o de la casa con un compañero que suele distraerse con sus llaves o un paquete.',
        molde: '别把___忘在___，我已经把___给___了。',
        vocabulario: [
          { hanzi: '钥匙', pinyin: 'yàoshi', significado: 'llaves' },
          { hanzi: '忘', pinyin: 'wàng', significado: 'olvidar' },
          { hanzi: '送', pinyin: 'sòng', significado: 'entregar / regalar' },
          { hanzi: '发', pinyin: 'fā', significado: 'mandar / enviar' },
          { hanzi: '文件', pinyin: 'wénjiàn', significado: 'documento / archivo' },
          { hanzi: '同事', pinyin: 'tóngshì', significado: 'colega / compañero de trabajo' }
        ],
        modelos: [
          {
            hanzi: '别把钥匙忘在桌子上，我已经把文件发给同事了。',
            pinyin: 'Bié bǎ yàoshi wàng zài zhuōzi shàng, wǒ yǐjīng bǎ wénjiàn fā gěi tóngshì le.',
            significado: 'No vayas a olvidar las llaves en la mesa; yo ya le mandé el documento al colega.'
          },
          {
            hanzi: '别把护照忘在房间里，我已经把房卡交给前台了。',
            pinyin: 'Bié bǎ hùzhào wàng zài fángjiān lǐ, wǒ yǐjīng bǎ fángkǎ jiāo gěi qiántái le.',
            significado: 'No olvides el pasaporte en el cuarto; yo ya entregué la tarjeta de la habitación en recepción.'
          }
        ]
      },
      {
        consigna: 'Coordina una tarea exigente combinando auxiliar antes de «把» («得把 + O + V + 完/好») y advertencia de resultado indeseado («千万别把 + O + 弄 + adj + 了»). Aquí «弄» más adjetivo expresa «estropear/ensuciar/revolver».',
        situacion: 'En tu equipo están por entregar un reporte o empacar cosas frágiles antes de que pase el mensajero.',
        molde: '我们得在___以前把___，千万别把___弄___了。',
        vocabulario: [
          { hanzi: '以前', pinyin: 'yǐqián', significado: 'antes de' },
          { hanzi: '写完', pinyin: 'xiěwán', significado: 'terminar de escribir' },
          { hanzi: '准备好', pinyin: 'zhǔnbèihǎo', significado: 'dejar listo / preparado' },
          { hanzi: '千万', pinyin: 'qiānwàn', significado: 'por ningún motivo / pase lo que pase' },
          { hanzi: '弄', pinyin: 'nòng', significado: 'hacer / dejar (en cierto estado)' },
          { hanzi: '错', pinyin: 'cuò', significado: 'equivocado / mal' }
        ],
        modelos: [
          {
            hanzi: '我们得在五点以前把报告写完，千万别把名字弄错了。',
            pinyin: 'Wǒmen děi zài wǔ diǎn yǐqián bǎ bàogào xiěwán, qiānwàn bié bǎ míngzi nòngcuò le.',
            significado: 'Tenemos que terminar de escribir el reporte antes de las cinco; por nada del mundo vayan a poner mal los nombres.'
          },
          {
            hanzi: '我们得在出发以前把行李准备好，千万别把衣服弄脏了。',
            pinyin: 'Wǒmen děi zài chūfā yǐqián bǎ xíngli zhǔnbèihǎo, qiānwàn bié bǎ yīfu nòngzāng le.',
            significado: 'Tenemos que dejar listo el equipaje antes de salir; ten mucho cuidado de no ensuciar la ropa.'
          }
        ]
      }
    ]
  },

  /* ==================== 7 · 被 ==================== */
  {
    id: 'bei',
    tema: '被',
    titulo: '被 de voz pasiva',
    regla: '«Paciente + 被 + (agente) + V + complemento» forma la pasiva en chino y suele usarse para hechos inesperados, molestos o que alguien no controló. Como en «把», el verbo necesita ir acompañado de «了» o un complemento de resultado o dirección. Error típico de hispanohablante: usar «被» para cualquier oración pasiva neutra del español o dejar el verbo desnudo al final.',
    nota: 'Cuando no importa quién hizo la acción o no se sabe, omite el agente o usa «被人»: «我的自行车被偷走了». Las negaciones («没») van antes de «被».',
    fallos: [
      'Dejé el verbo solo sin 了 ni complemento de resultado',
      'Puse al que hace la acción antes de 被 en vez del objeto afectado',
      'Usé 被 en una frase positiva o neutra donde sobra',
      'Puse 没 después de 被 en lugar de antes',
      'Usé 是 en vez de 被'
    ],
    tareas: [
      {
        consigna: 'Reporta un contratiempo cotidiano con «S + 被 + agente + V + 走了 / 吃了 / 拿走了». El verbo compuesto de dirección o resultado cierra la pasiva de manera natural.',
        situacion: 'Llegas a la mesa de la oficina o de la cocina y notas que desapareció tu café, tu pan o tu paraguas.',
        molde: '糟糕，我的___被___了！',
        vocabulario: [
          { hanzi: '糟糕', pinyin: 'zāogāo', significado: 'qué mala pata / rayos' },
          { hanzi: '雨伞', pinyin: 'yǔsǎn', significado: 'paraguas' },
          { hanzi: '拿走', pinyin: 'názǒu', significado: 'llevarse' },
          { hanzi: '狗', pinyin: 'gǒu', significado: 'perro' },
          { hanzi: '吃掉', pinyin: 'chīdiào', significado: 'comerse por completo' },
          { hanzi: '别人', pinyin: 'biérén', significado: 'otra persona / alguien más' }
        ],
        modelos: [
          {
            hanzi: '糟糕，我的雨伞被别人拿走了！',
            pinyin: 'Zāogāo, wǒ de yǔsǎn bèi biérén názǒu le!',
            significado: '¡Qué mala pata, alguien se llevó mi paraguas!'
          },
          {
            hanzi: '糟糕，桌上的面包被小狗吃掉了！',
            pinyin: 'Zāogāo, zhuōshàng de miànbāo bèi xiǎogǒu chīdiào le!',
            significado: '¡Rayos, el perrito se comió el pan de la mesa!'
          }
        ]
      },
      {
        consigna: 'Tranquiliza a alguien negando una pérdida con «没被 + V + complemento» y explicando dónde terminó el objeto con «只是被 + V + 到…了». Aquí practicas colocar «没» antes de «被» y omitir el agente cuando no es necesario.',
        situacion: 'Un compañero entra en pánico porque no encuentra su carpeta en el escritorio o cree que borraron su archivo.',
        molde: '别担心，你的___没被___，只是被___到___了。',
        vocabulario: [
          { hanzi: '担心', pinyin: 'dānxīn', significado: 'preocuparse' },
          { hanzi: '扔', pinyin: 'rēng', significado: 'tirar (a la basura)' },
          { hanzi: '删掉', pinyin: 'shāndiào', significado: 'borrar / eliminar' },
          { hanzi: '放', pinyin: 'fàng', significado: 'poner / guardar' },
          { hanzi: '搬', pinyin: 'bān', significado: 'mover / cargar' },
          { hanzi: '旁边', pinyin: 'pángbiān', significado: 'al lado' }
        ],
        modelos: [
          {
            hanzi: '别担心，你的文件没被删掉，只是被放到别的文件夹里了。',
            pinyin: 'Bié dānxīn, nǐ de wénjiàn méi bèi shāndiào, zhǐshì bèi fàng dào biéde wénjiànjiā lǐ le.',
            significado: 'No te preocupes, tu archivo no se borró; nada más lo movieron a otra carpeta.'
          },
          {
            hanzi: '别担心，你的箱子没被扔掉，只是被搬到旁边的房间了。',
            pinyin: 'Bié dānxīn, nǐ de xiāngzi méi bèi rēngdiào, zhǐshì bèi bān dào pángbiān de fángjiān le.',
            significado: 'No te preocupes, no tiraron tu caja; solo la pasaron al cuarto de al lado.'
          }
        ]
      },
      {
        consigna: 'Explica una consecuencia laboral o de viaje usando «因为 + paciente + 被 + V + 了，所以…只好…». Combinar la causa pasiva sin agente obligatorio con «只好» (no quedó de otra que) da gran naturalidad.',
        situacion: 'Cuentas por qué tuvieron que cambiar de planes cuando cerraron la calle, cancelaron el vuelo o aplazaron la junta.',
        molde: '因为___被___了，所以我们只好___。',
        vocabulario: [
          { hanzi: '航班', pinyin: 'hángbān', significado: 'vuelo' },
          { hanzi: '取消', pinyin: 'qǔxiāo', significado: 'cancelar' },
          { hanzi: '会议', pinyin: 'huìyì', significado: 'junta / reunión' },
          { hanzi: '改', pinyin: 'gǎi', significado: 'cambiar / reprogramar' },
          { hanzi: '只好', pinyin: 'zhǐhǎo', significado: 'no quedar más remedio que' },
          { hanzi: '明天', pinyin: 'míngtiān', significado: 'mañana' }
        ],
        modelos: [
          {
            hanzi: '因为我们的航班被取消了，所以我们只好改坐明天早上的飞机。',
            pinyin: 'Yīnwèi wǒmen de hángbān bèi qǔxiāo le, suǒyǐ wǒmen zhǐhǎo gǎi zuò míngtiān zǎoshang de fēijī.',
            significado: 'Como cancelaron nuestro vuelo, no nos quedó de otra que cambiar al avión de mañana en la mañana.'
          },
          {
            hanzi: '因为那家餐厅被订满了，所以我们只好去旁边吃面条。',
            pinyin: 'Yīnwèi nà jiā cāntīng bèi dìngmǎn le, suǒyǐ wǒmen zhǐhǎo qù pángbiān chī miàntiáo.',
            significado: 'Como reservaron por completo ese restaurante, tuvimos que ir a comer fideos al de al lado.'
          }
        ]
      }
    ]
  },

  /* ==================== 8 · 得 ==================== */
  {
    id: 'de',
    tema: '得',
    titulo: '得 de complemento de grado o manera',
    regla: '«V + 得 + (adverbio de grado) + adjetivo» evalúa cómo alguien realiza una acción o cuál es su grado («corre rapidísimo», «habla muy claro»). Si el verbo lleva objeto, nunca metas el objeto entre el verbo y «得»: repite el verbo («说汉语说得很好») o pon el objeto al principio («汉语说得很好»). Error típico de hispanohablante: escribir «他说汉语得很好» o confundir «得» con «的».',
    nota: 'Para negar la evaluación, la negación va después de «得» («睡得不好», «写得不太清楚»), no antes del verbo principal.',
    fallos: [
      'Metí el objeto entre el verbo y 得 (说汉语得很好)',
      'Confundí 得 con 的',
      'Olvidé repetir el verbo cuando había objeto',
      'Puse 不 antes del verbo en vez de después de 得',
      'Faltó un adverbio como 很, 真 o 不太 antes del adjetivo'
    ],
    tareas: [
      {
        consigna: 'Elogia una habilidad visible usando «V + 得 + 真 / 很 + adjetivo» y un comentario breve. Si empiezas sin objeto directo después del verbo, puedes pasar directo a «得».',
        situacion: 'Pruebas la comida que preparó un amigo o escuchas a alguien hablar en público con mucha soltura.',
        molde: '他___得真___，大家都___。',
        vocabulario: [
          { hanzi: '跑', pinyin: 'pǎo', significado: 'correr' },
          { hanzi: '快', pinyin: 'kuài', significado: 'rápido' },
          { hanzi: '唱', pinyin: 'chàng', significado: 'cantar' },
          { hanzi: '好听', pinyin: 'hǎotīng', significado: 'agradable al oído' },
          { hanzi: '真', pinyin: 'zhēn', significado: 'realmente / de veras' },
          { hanzi: '喜欢', pinyin: 'xǐhuan', significado: 'gustar' }
        ],
        modelos: [
          {
            hanzi: '他唱得真好听，大家都很喜欢听他的歌。',
            pinyin: 'Tā chàng de zhēn hǎotīng, dàjiā dōu hěn xǐhuan tīng tā de gē.',
            significado: 'Canta padrísimo; a todos les gusta mucho escucharlo.'
          },
          {
            hanzi: '他跑得真快，大家都很佩服他。',
            pinyin: 'Tā pǎo de zhēn kuài, dàjiā dōu hěn pèifu tā.',
            significado: 'Corre rapidísimo; todos lo admiran mucho.'
          }
        ]
      },
      {
        consigna: 'Repite el verbo cuando hay objeto usando «V + O + V + 得 + 还不错 / 不太 + adj». Así resuelves la trampa principal de «得» al evaluar dos destrezas concretas como hablar, escribir o cocinar.',
        situacion: 'Un conocido te pregunta qué tal te va con el chino o cocinando platillos nuevos.',
        molde: '我___得还不错，可是___得不太___。',
        vocabulario: [
          { hanzi: '说', pinyin: 'shuō', significado: 'hablar' },
          { hanzi: '汉语', pinyin: 'Hànyǔ', significado: 'idioma chino' },
          { hanzi: '写', pinyin: 'xiě', significado: 'escribir' },
          { hanzi: '汉字', pinyin: 'Hànzì', significado: 'caracteres chinos' },
          { hanzi: '清楚', pinyin: 'qīngchu', significado: 'claro' },
          { hanzi: '流利', pinyin: 'liúlì', significado: 'fluido' }
        ],
        modelos: [
          {
            hanzi: '我说汉语说得还不错，可是写汉字写得不太快。',
            pinyin: 'Wǒ shuō Hànyǔ shuō de hái bú cuò, kěshì xiě Hànzì xiě de bú tài kuài.',
            significado: 'Hablo chino bastante bien, pero escribo los caracteres algo lento.'
          },
          {
            hanzi: '我做墨西哥菜做得还不错，可是做中餐做得不太好吃。',
            pinyin: 'Wǒ zuò Mòxīgē cài zuò de hái bú cuò, kěshì zuò Zhōngcān zuò de bú tài hǎochī.',
            significado: 'La comida mexicana me sale bastante bien, pero la comida china no me queda tan rica.'
          }
        ]
      },
      {
        consigna: 'Contrasta dos acciones recientes con «得» en negativo («得不好 / 得太晚») y grado alto («得特别 + adj»). Recuerda poner el adverbio negativo o intensificador justo después de «得».',
        situacion: 'Llegas cansado a la oficina o a clase y explicas por qué traes mala cara hoy.',
        molde: '昨晚我___得___，今天早上___得特别___。',
        vocabulario: [
          { hanzi: '昨晚', pinyin: 'zuówǎn', significado: 'anoche' },
          { hanzi: '睡', pinyin: 'shuì', significado: 'dormir' },
          { hanzi: '晚', pinyin: 'wǎn', significado: 'tarde' },
          { hanzi: '起', pinyin: 'qǐ', significado: 'levantarse' },
          { hanzi: '累', pinyin: 'lèi', significado: 'cansado' },
          { hanzi: '特别', pinyin: 'tèbié', significado: 'especialmente / muy' }
        ],
        modelos: [
          {
            hanzi: '昨晚我睡得不太好，今天早上起得特别晚。',
            pinyin: 'Zuówǎn wǒ shuì de bú tài hǎo, jīntiān zǎoshang qǐ de tèbié wǎn.',
            significado: 'Anoche no dormí nada bien y hoy en la mañana me levanté tardísimo.'
          },
          {
            hanzi: '昨晚我忙得太晚了，今天早上走得特别急。',
            pinyin: 'Zuówǎn wǒ máng de tài wǎn le, jīntiān zǎoshang zǒu de tèbié jí.',
            significado: 'Anoche estuve ocupado hasta muy tarde y hoy salí con muchísima prisa.'
          }
        ]
      }
    ]
  },

  /* ==================== 9 · 着/正在 ==================== */
  {
    id: 'zhe-zhengzai',
    tema: '着/正在',
    titulo: '着 y 正在 para acciones y estados en curso',
    regla: '«正在 / 在 + V (+ O) (+ 呢)» señala una acción dinámica ocurriendo en este instante («estoy cenando»). «V + 着» describe un estado quieto que permanece («la ventana está abierta», «trae puesta camisa blanca») o una acción secundaria simultánea («leer escuchando música»). Error típico de hispanohablante: usar «正在» para estados fijos («el foco está prendido») o negar «正在» con «不在» en lugar de «没(在)».',
    nota: 'No mezcles «正在» con «了» en la misma acción. La fórmula «V1 + 着 + V2» expresa «hacer V2 mientras se mantiene V1».',
    fallos: [
      'Usé 正在 para un estado quieto en lugar de 着',
      'Negué 正在 con 不在 en vez de 没(在)',
      'Mezclé 正在 y 了 juntos',
      'Usé 着 en verbos puntuales que no mantienen estado',
      'Orden equivocado en V1 + 着 + V2'
    ],
    tareas: [
      {
        consigna: 'Explica lo que estás haciendo ahorita con «正在 + V (+ O) + 呢» para pedir que te marquen o te vean un poco después. Cerrar con «呢» suaviza el tono hablado y refuerza que la acción sigue en marcha.',
        situacion: 'Te llaman por teléfono justo cuando estás en una junta, comiendo o manejando.',
        molde: '我现在正在___呢，过一会儿再___。',
        vocabulario: [
          { hanzi: '现在', pinyin: 'xiànzài', significado: 'ahora' },
          { hanzi: '开会', pinyin: 'kāihuì', significado: 'estar en junta' },
          { hanzi: '开车', pinyin: 'kāichē', significado: 'manejar' },
          { hanzi: '过一会儿', pinyin: 'guò yíhuìr', significado: 'al rato / en un momento' },
          { hanzi: '打', pinyin: 'dǎ', significado: 'marcar / llamar (teléfono)' },
          { hanzi: '聊', pinyin: 'liáo', significado: 'platicar' }
        ],
        modelos: [
          {
            hanzi: '我现在正在开会呢，过一会儿再给你回电话。',
            pinyin: 'Wǒ xiànzài zhèngzài kāihuì ne, guò yíhuìr zài gěi nǐ huí diànhuà.',
            significado: 'Ahorita estoy en junta, al rato te regreso la llamada.'
          },
          {
            hanzi: '我现在正在开车呢，过一会儿到了家再跟你聊。',
            pinyin: 'Wǒ xiànzài zhèngzài kāichē ne, guò yíhuìr dào le jiā zài gēn nǐ liáo.',
            significado: 'Ahorita voy manejando; en un rato que llegue a la casa platicamos.'
          }
        ]
      },
      {
        consigna: 'Describe cómo va vestida una persona y cómo está un objeto o puerta usando «V + 着» para estados permanentes. Recuerda que poner ropa («穿着»), cargar algo («拿着») o estar abierto («开着») llevan «着», nunca «正在».',
        situacion: 'Le ayudas a un compañero a ubicar a alguien en la entrada o le avisas cómo dejaste el salón.',
        molde: '那个___着___的人在___，门还___着呢。',
        vocabulario: [
          { hanzi: '穿', pinyin: 'chuān', significado: 'llevar puesto (ropa)' },
          { hanzi: '白', pinyin: 'bái', significado: 'blanco' },
          { hanzi: '拿', pinyin: 'ná', significado: 'sostener / traer en la mano' },
          { hanzi: '站', pinyin: 'zhàn', significado: 'estar de pie' },
          { hanzi: '开', pinyin: 'kāi', significado: 'abrir / estar abierto' },
          { hanzi: '门口', pinyin: 'ménkǒu', significado: 'entrada / puerta' }
        ],
        modelos: [
          {
            hanzi: '那个穿着白衬衫的人在门口等你，门还开着呢。',
            pinyin: 'Nàge chuānzhe bái chènshān de rén zài ménkǒu děng nǐ, mén hái kāizhe ne.',
            significado: 'La persona que trae camisa blanca te está esperando en la entrada; la puerta sigue abierta.'
          },
          {
            hanzi: '那个拿着黑包的人在教室里站着，灯还亮着呢。',
            pinyin: 'Nàge názhe hēi bāo de rén zài jiàoshì lǐ zhànzhe, dēng hái liàngzhe ne.',
            significado: 'La persona que trae la bolsa negra está parada en el salón; la luz sigue prendida.'
          }
        ]
      },
      {
        consigna: 'Niega una suposición con «没在 + V» y combina simultaneidad con «正 + V1 + 着 + O + V2 + 呢». Practicas al mismo tiempo la negación correcta del progresivo y una acción de fondo junto con la principal.',
        situacion: 'Alguien entra a tu cuarto y cree que estabas jugando o durmiendo, cuando en realidad estabas escuchando música mientras leías o limpiabas.',
        molde: '刚才我没在___，我正___着___呢。',
        vocabulario: [
          { hanzi: '玩', pinyin: 'wán', significado: 'jugar / distraerse' },
          { hanzi: '音乐', pinyin: 'yīnyuè', significado: 'música' },
          { hanzi: '看书', pinyin: 'kànshū', significado: 'leer' },
          { hanzi: '坐', pinyin: 'zuò', significado: 'sentarse' },
          { hanzi: '写', pinyin: 'xiě', significado: 'escribir' },
          { hanzi: '复习', pinyin: 'fùxí', significado: 'repasar' }
        ],
        modelos: [
          {
            hanzi: '刚才我没在玩手机，我正听着音乐看书呢。',
            pinyin: 'Gāngcái wǒ méi zài wán shǒujī, wǒ zhèng tīngzhe yīnyuè kànshū ne.',
            significado: 'Hace rato no estaba jugando con el celular, estaba leyendo mientras escuchaba música.'
          },
          {
            hanzi: '刚才我没在休息，我正坐着写作业、复习生词呢。',
            pinyin: 'Gāngcái wǒ méi zài xiūxi, wǒ zhèng zuòzhe xiě zuòyè, fùxí shēngcí ne.',
            significado: 'Hace rato no estaba descansando, estaba sentado haciendo tarea y repasando palabras nuevas.'
          }
        ]
      }
    ]
  },

  /* ==================== 10 · 才/就 ==================== */
  {
    id: 'cai-jiu',
    tema: '才/就',
    titulo: '才 (tarde/apenas) y 就 (pronto/enseguida)',
    regla: '«才» (cái) y «就» (jiù) van siempre justo delante del verbo para marcar la percepción del hablante: «才» indica que algo pasó más tarde, tardó más o fue menor de lo esperado; «就» indica que pasó temprano, rápido o fácilmente. Error típico de hispanohablante: poner «才» o «就» antes del sujeto, o agregar «了» al final cuando «才» significa «apenas/tarde» (con «才» de retraso no se pone «了»).',
    nota: 'También arman conectores clave: «一…就…» (en cuanto…, enseguida…) y «只有…才…» (solo si…, entonces…).',
    fallos: [
      'Puse 才 o 就 antes del sujeto en vez de antes del verbo',
      'Agregué 了 al final en una frase con 才 de retraso',
      'Invertí 才 (tarde/poco) y 就 (temprano/rápido)',
      'Olvidé la expresión de tiempo o duración antes de 才/就',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Contrasta dos horarios de llegada usando «S + hora + 就 + V + 了» (temprano) frente a «S + hora + 才 + V» (tarde, sin 了). Fíjate en que ambos adverbios van pegados al verbo y nunca delante del sujeto.',
        situacion: 'Quedaste de ver a un amigo para estudiar o desayunar, pero llegó bastante después que tú.',
        molde: '我___就___了，可是他___才___。',
        vocabulario: [
          { hanzi: '点', pinyin: 'diǎn', significado: 'hora (en punto)' },
          { hanzi: '到', pinyin: 'dào', significado: 'llegar' },
          { hanzi: '可是', pinyin: 'kěshì', significado: 'pero' },
          { hanzi: '起床', pinyin: 'qǐchuáng', significado: 'levantarse de la cama' },
          { hanzi: '出门', pinyin: 'chūmén', significado: 'salir de casa' },
          { hanzi: '半', pinyin: 'bàn', significado: 'media (hora)' }
        ],
        modelos: [
          {
            hanzi: '我七点半就到了，可是他九点才来。',
            pinyin: 'Wǒ qī diǎn bàn jiù dào le, kěshì tā jiǔ diǎn cái lái.',
            significado: 'Yo llegué desde las siete y media, pero él apenas vino a las nueve.'
          },
          {
            hanzi: '我六点就起床了，可是他八点半才出门。',
            pinyin: 'Wǒ liù diǎn jiù qǐchuáng le, kěshì tā bā diǎn bàn cái chūmén.',
            significado: 'Yo me levanté temprano a las seis, pero él salió de su casa hasta las ocho y media.'
          }
        ]
      },
      {
        consigna: 'Contrasta una duración corta habitual con «duración + 就 + V + 了» frente a una tardanza extraordinaria con «V + 了 + duración + 才 + V». Así dominas el contraste subjetivo entre rapidez y demora.',
        situacion: 'Llegas tarde por un embotellamiento fuerte o lluvia, cuando normalmente haces muy poco tiempo.',
        molde: '平时___就___了，今天我___才___。',
        vocabulario: [
          { hanzi: '平时', pinyin: 'píngshí', significado: 'normalmente / de costumbre' },
          { hanzi: '分钟', pinyin: 'fēnzhōng', significado: 'minutos' },
          { hanzi: '小时', pinyin: 'xiǎoshí', significado: 'hora (duración)' },
          { hanzi: '堵车', pinyin: 'dǔchē', significado: 'haber tráfico / embotellamiento' },
          { hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', significado: 'camión / autobús' },
          { hanzi: '下车', pinyin: 'xiàchē', significado: 'bajar del transporte' }
        ],
        modelos: [
          {
            hanzi: '平时二十分钟就到了，今天路上堵车，我坐了一个小时才到。',
            pinyin: 'Píngshí èrshí fēnzhōng jiù dào le, jīntiān lùshang dǔchē, wǒ zuò le yí gè xiǎoshí cái dào.',
            significado: 'Normalmente llego en veinte minutos, pero hoy hubo tráfico y tardé una hora en llegar.'
          },
          {
            hanzi: '平时十分钟就写完了，今天太难，我写了一个半小时才写完。',
            pinyin: 'Píngshí shí fēnzhōng jiù xiěwán le, jīntiān tài nán, wǒ xiě le yí gè bàn xiǎoshí cái xiěwán.',
            significado: 'Normalmente acabo en diez minutos, pero hoy estuvo difícil y tardé hora y media en terminar.'
          }
        ]
      },
      {
        consigna: 'Combina en una reflexión «一 + V1 + 就 + V2» (reacción automática) con «只有…才…» (condición única). Coloca «就» y «才» justo antes de sus respectivos verbos.',
        situacion: 'Cuentas cómo te organizas para rendir mejor en clase o en el trabajo sin distraerte.',
        molde: '我每天一___就___，觉得只有___才___。',
        vocabulario: [
          { hanzi: '每天', pinyin: 'měitiān', significado: 'todos los días' },
          { hanzi: '回家', pinyin: 'huíjiā', significado: 'volver a casa' },
          { hanzi: '只有', pinyin: 'zhǐyǒu', significado: 'solo si / únicamente' },
          { hanzi: '练习', pinyin: 'liànxí', significado: 'practicar' },
          { hanzi: '进步', pinyin: 'jìnbù', significado: 'progresar / avanzar' },
          { hanzi: '记', pinyin: 'jì', significado: 'recordar / memorizar' }
        ],
        modelos: [
          {
            hanzi: '我每天一回家就复习生词，觉得只有天天练习才会有进步。',
            pinyin: 'Wǒ měitiān yì huíjiā jiù fùxí shēngcí, juéde zhǐyǒu tiāntiān liànxí cái huì yǒu jìnbù.',
            significado: 'Todos los días en cuanto llego a casa repaso vocabulario; creo que solo practicando diario se progresa.'
          },
          {
            hanzi: '我每天一进办公室就先喝茶，觉得只有精神好才能把工作做好。',
            pinyin: 'Wǒ měitiān yí jìn bàngōngshì jiù xiān hē chá, juéde zhǐyǒu jīngshén hǎo cái néng bǎ gōngzuò zuòhǎo.',
            significado: 'Todos los días en cuanto entro a la oficina primero tomo té; siento que solo con buena energía se saca bien el trabajo.'
          }
        ]
      }
    ]
  },

  /* ==================== 11 · 因为…所以/虽然…但是 ==================== */
  {
    id: 'yinwei-suiran',
    tema: '因为…所以/虽然…但是',
    titulo: '因为…所以 y 虽然…但是',
    regla: '«因为…，所以…» enlaza causa y efecto («como…, por eso…»), mientras que «虽然…，但是…» une concesión y contraste («aunque…, sin embargo…»). En mandarín usar la pareja completa en la misma oración es natural y recomendable. Error típico de hispanohablante: suprimir «但是» al traducir «aunque…» porque en español «aunque…, pero…» es incorrecto, o invertir causa y efecto entre «因为» y «所以».',
    nota: 'Si ambas cláusulas comparten sujeto, «因为» y «虽然» pueden ir antes o después del sujeto («他虽然很累，但是…»); «所以» y «但是» abren siempre la segunda cláusula.',
    fallos: [
      'Invertí causa y consecuencia entre 因为 y 所以',
      'Mezclé 因为 con 但是 en lugar de 所以',
      'Puse 所以 o 但是 después del verbo en vez de al inicio de la segunda parte',
      'Omití el conector de cierre o rompí el orden del sujeto',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Justifica una ausencia o cambio de plan usando el par completo «因为…，所以…». Asegúrate de que la causa quede tras «因为» y el resultado arranque con «所以».',
        situacion: 'Le mandas mensaje a tu profesor o jefe avisando que no podrás ir hoy por lluvia, tráfico o enfermedad.',
        molde: '因为今天___，所以我___。',
        vocabulario: [
          { hanzi: '下雨', pinyin: 'xià yǔ', significado: 'llover' },
          { hanzi: '发烧', pinyin: 'fāshāo', significado: 'tener fiebre' },
          { hanzi: '请假', pinyin: 'qǐngjià', significado: 'pedir permiso / faltar con aviso' },
          { hanzi: '能', pinyin: 'néng', significado: 'poder' },
          { hanzi: '上课', pinyin: 'shàngkè', significado: 'ir a clase' },
          { hanzi: '迟到', pinyin: 'chídào', significado: 'llegar tarde' }
        ],
        modelos: [
          {
            hanzi: '因为今天发烧了，所以我得请假，不能去上课了。',
            pinyin: 'Yīnwèi jīntiān fāshāo le, suǒyǐ wǒ děi qǐngjià, bù néng qù shàngkè le.',
            significado: 'Como hoy tengo fiebre, tengo que pedir permiso y no podré ir a clase.'
          },
          {
            hanzi: '因为今天下大雨、路上堵车，所以我可能会迟到二十分钟。',
            pinyin: 'Yīnwèi jīntiān xià dà yǔ, lùshang dǔchē, suǒyǐ wǒ kěnéng huì chídào èrshí fēnzhōng.',
            significado: 'Como hoy está lloviendo fuerte y hay tráfico, es probable que llegue veinte minutos tarde.'
          }
        ]
      },
      {
        consigna: 'Evalúa algo equilibrando una ventaja y una desventaja con «虽然…，但是…». A diferencia del español, conserva tanto «虽然» como «但是» en la misma oración.',
        situacion: 'Recomiendas (o criticas con matices) un restaurante, un curso o un departamento que fuiste a conocer.',
        molde: '这家___虽然___，但是___。',
        vocabulario: [
          { hanzi: '饭馆', pinyin: 'fànguǎn', significado: 'restaurante / fonda' },
          { hanzi: '小', pinyin: 'xiǎo', significado: 'pequeño' },
          { hanzi: '菜', pinyin: 'cài', significado: 'platillos / comida' },
          { hanzi: '好吃', pinyin: 'hǎochī', significado: 'rico / delicioso' },
          { hanzi: '服务', pinyin: 'fúwù', significado: 'servicio' },
          { hanzi: '热情', pinyin: 'rèqíng', significado: 'amable / cálido' }
        ],
        modelos: [
          {
            hanzi: '这家饭馆虽然地方很小，但是菜特别好吃，服务也很热情。',
            pinyin: 'Zhè jiā fànguǎn suīrán dìfang hěn xiǎo, dànshì cài tèbié hǎochī, fúwù yě hěn rèqíng.',
            significado: 'Aunque esta fonda es chiquita, la comida está riquísima y el servicio es muy amable.'
          },
          {
            hanzi: '这家店虽然东西有点儿贵，但是质量真的不错。',
            pinyin: 'Zhè jiā diàn suīrán dōngxi yǒudiǎnr guì, dànshì zhìliàng zhēnde bú cuò.',
            significado: 'Aunque las cosas de esta tienda son algo caras, la calidad de verdad es buena.'
          }
        ]
      },
      {
        consigna: 'Anida concesión y causa en una decisión práctica usando «虽然…，但是因为…，所以我还是…». «还是» después del sujeto refuerza «de todos modos / aun así».',
        situacion: 'Decides ir a una reunión, tomar un curso o viajar a pesar de que el costo, el clima o la distancia juegan en contra.',
        molde: '虽然___，但是因为___，所以我还是___。',
        vocabulario: [
          { hanzi: '还是', pinyin: 'háishi', significado: 'de todos modos / aun así' },
          { hanzi: '决定', pinyin: 'juédìng', significado: 'decidir' },
          { hanzi: '远', pinyin: 'yuǎn', significado: 'lejos' },
          { hanzi: '重要', pinyin: 'zhòngyào', significado: 'importante' },
          { hanzi: '参加', pinyin: 'cānjiā', significado: 'asistir / participar' },
          { hanzi: '机会', pinyin: 'jīhuì', significado: 'oportunidad' }
        ],
        modelos: [
          {
            hanzi: '虽然那个学校有点儿远，但是因为老师教得很好，所以我还是决定去那里学习。',
            pinyin: 'Suīrán nàge xuéxiào yǒudiǎnr yuǎn, dànshì yīnwèi lǎoshī jiāo de hěn hǎo, suǒyǐ wǒ háishi juédìng qù nàlǐ xuéxí.',
            significado: 'Aunque esa escuela queda algo lejos, como los maestros enseñan muy bien, de todas formas decidí ir a estudiar ahí.'
          },
          {
            hanzi: '虽然明天工作很忙，但是因为这个机会很重要，所以我还是要去参加。',
            pinyin: 'Suīrán míngtiān gōngzuò hěn máng, dànshì yīnwèi zhège jīhuì hěn zhòngyào, suǒyǐ wǒ háishi yào qù cānjiā.',
            significado: 'Aunque mañana tendré mucho trabajo, como esta oportunidad es muy importante, aun así voy a asistir.'
          }
        ]
      }
    ]
  },

  /* ==================== 12 · 除了…以外 ==================== */
  {
    id: 'chule-yiwai',
    tema: '除了…以外',
    titulo: '除了…以外 (además de / excepto)',
    regla: '«除了 + X + 以外» cambia por completo según el adverbio que va en la segunda cláusula: con «还 / 也» significa «además de X, también…» (inclusión); con «都» o una negación significa «excepto X, todos / ninguno…» (exclusión). Error típico de hispanohablante: omitir «还 / 也» o «都» pensando que «除了» basta; sin ese adverbio de apoyo no queda claro si incluyes o excluyes X.',
    nota: 'En el habla cotidiana se puede omitir «以外» («除了咖啡，我还喝茶»), pero conservar el marco completo evita errores de corte.',
    fallos: [
      'Olvidé poner 还/也 (inclusión) o 都 (exclusión) en la segunda parte',
      'Confundí 还/也 con 都 y cambié el sentido de la frase',
      'Coloqué 以外 antes del elemento en vez de cerrarlo',
      'Puse un verbo antes de 除了 sin sujeto ni pausa',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Suma actividades o idiomas usando inclusión con «除了 + X + 以外，S + 还 / 也 + V». El adverbio «还» o «也» es obligatorio para indicar que X también entra en el grupo.',
        situacion: 'En una presentación personal cuentas qué otros idiomas estudias o qué deportes practicas además del principal.',
        molde: '除了___以外，我还___。',
        vocabulario: [
          { hanzi: '西班牙语', pinyin: 'Xībānyáyǔ', significado: 'español' },
          { hanzi: '英语', pinyin: 'Yīngyǔ', significado: 'inglés' },
          { hanzi: '说', pinyin: 'shuō', significado: 'hablar' },
          { hanzi: '打篮球', pinyin: 'dǎ lánqiú', significado: 'jugar basquetbol' },
          { hanzi: '游泳', pinyin: 'yóuyǒng', significado: 'nadar' },
          { hanzi: '跑步', pinyin: 'pǎobù', significado: 'correr / trotar' }
        ],
        modelos: [
          {
            hanzi: '除了西班牙语和英语以外，我还会说一点儿汉语。',
            pinyin: 'Chúle Xībānyáyǔ hé Yīngyǔ yǐwài, wǒ hái huì shuō yìdiǎnr Hànyǔ.',
            significado: 'Además de español e inglés, también sé hablar un poco de chino.'
          },
          {
            hanzi: '除了跑步以外，我还喜欢在周末游泳、打篮球。',
            pinyin: 'Chúle pǎobù yǐwài, wǒ hái xǐhuan zài zhōumò yóuyǒng, dǎ lánqiú.',
            significado: 'Además de correr, los fines de semana también me gusta nadar y jugar basquetbol.'
          }
        ]
      },
      {
        consigna: 'Marca una excepción clara usando «除了 + X + 以外，…都…». Aquí «都» indica que todo el resto del conjunto cumple la acción o comparte la regla, dejando fuera solo a X.',
        situacion: 'Pasas lista en una salida con amigos o avisas en un restaurante qué ingredientes o platillos sí comes.',
        molde: '除了___以外，___都___。',
        vocabulario: [
          { hanzi: '生病', pinyin: 'shēngbìng', significado: 'enfermarse' },
          { hanzi: '同学', pinyin: 'tóngxué', significado: 'compañero de clase' },
          { hanzi: '牛肉', pinyin: 'niúròu', significado: 'carne de res' },
          { hanzi: '海鲜', pinyin: 'hǎixiān', significado: 'mariscos' },
          { hanzi: '什么', pinyin: 'shénme', significado: 'cualquier cosa (con 都)' },
          { hanzi: '来', pinyin: 'lái', significado: 'venir' }
        ],
        modelos: [
          {
            hanzi: '除了小张生病了以外，别的同学都来了。',
            pinyin: 'Chúle Xiǎo Zhāng shēngbìng le yǐwài, biéde tóngxué dōu lái le.',
            significado: 'Excepto Xiao Zhang que se enfermó, todos los demás compañeros ya llegaron.'
          },
          {
            hanzi: '除了海鲜以外，什么菜我都吃。',
            pinyin: 'Chúle hǎixiān yǐwài, shénme cài wǒ dōu chī.',
            significado: 'Salvo mariscos, como cualquier platillo.'
          }
        ]
      },
      {
        consigna: 'Combina exclusión («除了…以外，其他…都…») con un dato adicional («而且…也…») para coordinar horarios o condiciones. Mantén «都» en la exclusión y «也» para añadir el detalle extra.',
        situacion: 'Están acordando qué día juntarse para estudiar o cerrar una entrega en equipo y aclaras tu disponibilidad.',
        molde: '除了___以外，其他时间我都___，而且___也___。',
        vocabulario: [
          { hanzi: '星期三', pinyin: 'Xīngqīsān', significado: 'miércoles' },
          { hanzi: '其他', pinyin: 'qítā', significado: 'otros / el resto' },
          { hanzi: '有空', pinyin: 'yǒukòng', significado: 'tener tiempo libre' },
          { hanzi: '地方', pinyin: 'dìfang', significado: 'lugar' },
          { hanzi: '安静', pinyin: 'ānjìng', significado: 'tranquilo' },
          { hanzi: '合适', pinyin: 'héshì', significado: 'adecuado / conveniente' }
        ],
        modelos: [
          {
            hanzi: '除了星期三下午以外，其他时间我都有空，而且图书馆也很安静。',
            pinyin: 'Chúle Xīngqīsān xiàwǔ yǐwài, qítā shíjiān wǒ dōu yǒukòng, érqiě túshūguǎn yě hěn ānjìng.',
            significado: 'Excepto el miércoles en la tarde, cualquier otro horario tengo libre, y además la biblioteca está muy tranquila.'
          },
          {
            hanzi: '除了这个星期五以外，其他时间我都能帮忙，而且地点也更合适。',
            pinyin: 'Chúle zhège Xīngqīwǔ yǐwài, qítā shíjiān wǒ dōu néng bāngmáng, érqiě dìdiǎn yě gèng héshì.',
            significado: 'Salvo este viernes, en cualquier otro horario puedo ayudar, y además el lugar queda más práctico.'
          }
        ]
      }
    ]
  }
]);
