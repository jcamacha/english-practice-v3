/* Gramática china · ampliación 2 (9 temas). Formato: ARQUITECTURA.md §5.4. */
App.contenido('gramatica-zh', [
  /* ==================== 1 · 越来越 / 越…越 ==================== */
  {
    id: 'yuelaiyue',
    tema: '越来越 / 越…越',
    titulo: '越来越 (cada vez más) y 越…越 (cuanto más… más…)',
    regla: '«越来越 + adjetivo / verbo psicológico» expresa un cambio progresivo en el tiempo («cada vez más…») y nunca lleva «很» ni «非常» antes del adjetivo. «越 A 越 B» expresa una relación proporcional («cuanto más A, más B»): si hay un solo sujeto va al principio («我越练越流利»), y si son dos sujetos distintos cada uno va delante de su «越» («我越急，钥匙越找不到»). Error típico de hispanohablante: meter «很» después de «越来越» («*越来越很好») o cambiar el segundo «越» por «更» («*越学更好»).',
    nota: '«越来越 + adjetivo» suele cerrar con «了» de cambio de estado («空气越来越干净了»). En «越 A 越 B», A suele ser un verbo o adjetivo y B el resultado que crece en paralelo.',
    fallos: [
      'Puse 很 o 非常 después de 越来越',
      'Usé 更 en lugar del segundo 越 en 越…越',
      'Coloqué el segundo sujeto después de 越 en vez de antes',
      'Usé 越来越 con un verbo de acción física simple sin grado',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Describe cómo ha cambiado un lugar últimamente usando «越来越 + adjetivo + 了». Recuerda dejar el adjetivo limpio sin «很» y cerrar la cláusula con «了» para marcar la evolución.',
        situacion: 'Platicas con un vecino en la parada del camión sobre cómo ha cambiado el barrio este año en precios o ambiente.',
        molde: '最近这里的___越来越___了，我觉得___。',
        vocabulario: [
          { hanzi: '最近', pinyin: 'zuìjìn', significado: 'últimamente' },
          { hanzi: '房租', pinyin: 'fángzū', significado: 'renta / alquiler' },
          { hanzi: '贵', pinyin: 'guì', significado: 'caro' },
          { hanzi: '空气', pinyin: 'kōngqì', significado: 'aire' },
          { hanzi: '干净', pinyin: 'gānjìng', significado: 'limpio' },
          { hanzi: '散步', pinyin: 'sànbù', significado: 'caminar / pasear' }
        ],
        modelos: [
          {
            hanzi: '最近这里的房租越来越贵了，我觉得有点儿受不了。',
            pinyin: 'Zuìjìn zhèlǐ de fángzū yuèláiyuè guì le, wǒ juéde yǒudiǎnr shòu bù liǎo.',
            significado: 'Últimamente la renta aquí está cada vez más cara; siento que ya cuesta aguantarla.'
          },
          {
            hanzi: '最近这里的空气越来越干净了，我觉得早上去公园散步很舒服。',
            pinyin: 'Zuìjìn zhèlǐ de kōngqì yuèláiyuè gānjìng le, wǒ juéde zǎoshang qù gōngyuán sànbù hěn shūfu.',
            significado: 'Últimamente el aire aquí está cada vez más limpio; siento que salir a caminar al parque en la mañana es muy a gusto.'
          }
        ]
      },
      {
        consigna: 'Cuenta una mejora o cambio personal con un solo sujeto usando «越 + verbo + 越 + adjetivo». Coloca el sujeto una sola vez al inicio y repite el mismo verbo después del primer «越».',
        situacion: 'Le cuentas a tu primo cómo te ha ido practicando natación o leyendo textos en voz alta estas últimas semanas.',
        molde: '最近我经常___，真是越___越___。',
        vocabulario: [
          { hanzi: '经常', pinyin: 'jīngcháng', significado: 'con frecuencia' },
          { hanzi: '游泳', pinyin: 'yóuyǒng', significado: 'nadar' },
          { hanzi: '轻松', pinyin: 'qīngsōng', significado: 'relajado / ligero' },
          { hanzi: '大声', pinyin: 'dàshēng', significado: 'en voz alta' },
          { hanzi: '课文', pinyin: 'kèwén', significado: 'texto / lección' },
          { hanzi: '流利', pinyin: 'liúlì', significado: 'fluido' }
        ],
        modelos: [
          {
            hanzi: '最近我经常游泳，真是越游越轻松。',
            pinyin: 'Zuìjìn wǒ jīngcháng yóuyǒng, zhēnshi yuè yóu yuè qīngsōng.',
            significado: 'Últimamente nado seguido y la verdad cuanto más nado, más ligero me siento.'
          },
          {
            hanzi: '最近我经常大声读课文，真是越读越流利。',
            pinyin: 'Zuìjìn wǒ jīngcháng dàshēng dú kèwén, zhēnshi yuè dú yuè liúlì.',
            significado: 'Últimamente leo las lecciones en voz alta seguido y de verdad cuanto más leo, más fluido sueno.'
          }
        ]
      },
      {
        consigna: 'Construye una relación causa-efecto con dos sujetos distintos usando «S1 + 越 + A，S2 + 越 + B». Asegúrate de poner cada sujeto antes de su «越» correspondiente y cierra con una propuesta.',
        situacion: 'Intentas salir con prisa o calmar a una mascota asustada y notas que entre más presionas, peor resulta.',
        molde: '___越___，___越___，咱们还是___吧。',
        vocabulario: [
          { hanzi: '着急', pinyin: 'zháojí', significado: 'tener prisa / desesperarse' },
          { hanzi: '钥匙', pinyin: 'yàoshi', significado: 'llaves' },
          { hanzi: '提前', pinyin: 'tíqián', significado: 'con anticipación' },
          { hanzi: '害怕', pinyin: 'hàipà', significado: 'tener miedo' },
          { hanzi: '轻轻地', pinyin: 'qīngqīng de', significado: 'suavemente / despacio' },
          { hanzi: '抱', pinyin: 'bào', significado: 'abrazar / cargar' }
        ],
        modelos: [
          {
            hanzi: '我越着急出门，钥匙越找不到，咱们还是提前五分钟准备吧。',
            pinyin: 'Wǒ yuè zháojí chūmén, yàoshi yuè zhǎo bú dào, zánmen háishi tíqián wǔ fēnzhōng zhǔnbèi ba.',
            significado: 'Cuanto más prisa tengo por salir, menos encuentro las llaves; mejor preparémonos con cinco minutos de anticipación.'
          },
          {
            hanzi: '你越跟小猫大声说话，它越害怕，咱们还是轻轻地抱它吧。',
            pinyin: 'Nǐ yuè gēn xiǎomāo dàshēng shuōhuà, tā yuè hàipà, zánmen háishi qīngqīng de bào tā ba.',
            significado: 'Cuanto más fuerte le hablas al gatito, más miedo le da; mejor carguémoslo despacito.'
          }
        ]
      }
    ]
  },

  /* ==================== 2 · 跟…一样 / 不如 / 没有 / 比 ==================== */
  {
    id: 'bijiao-matiz',
    tema: '跟…一样 / 不如 / 没有 / 比',
    titulo: 'Comparar con matiz: igualdad, inferioridad y cantidad',
    regla: 'Para matizar comparaciones no basta «比»: «A + 不如 + B (+ adj/V)» indica que A no llega al nivel de B; «A + 没有 + B + 这么/那么 + adj» atenúa diciendo «no tan… como esto/eso»; y «A + 比 + B + adj + cantidad» pone la diferencia exacta DESPUÉS del adjetivo. Para igualar un rasgo usa «A + 跟 + B + 一样 + adj». Error típico de hispanohablante: colocar la cantidad delante del adjetivo («*比我五岁大») o agregar «很» tras «不如».',
    nota: 'Usa «这么» cuando el punto de referencia está presente o cercano («这么方便») y «那么» cuando hablas de algo lejano, pasado o mencionado por otro («那么省时间»).',
    fallos: [
      'Puse la cantidad antes del adjetivo en A 比 B + adj + cantidad',
      'Agregué 很 o 非常 después de 不如',
      'Confundí 这么 (cercano) con 那么 (lejano)',
      'Metí 的 entre 一样 y el adjetivo en 跟…一样',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Expresa una diferencia medible usando «A + 比 + B + adjetivo + 了 + cantidad». Coloca el adjetivo primero y la cifra exacta después, sin intercalar «很».',
        situacion: 'Comparas estaturas y tallas con tu hermano mayor o revisas dos horarios y precios de tren en taquilla.',
        molde: '___比___ ___了___，可是___。',
        vocabulario: [
          { hanzi: '厘米', pinyin: 'límǐ', significado: 'centímetro' },
          { hanzi: '鞋', pinyin: 'xié', significado: 'zapato / tenis' },
          { hanzi: '号', pinyin: 'hào', significado: 'talla / número' },
          { hanzi: '高铁', pinyin: 'gāotiě', significado: 'tren de alta velocidad' },
          { hanzi: '票价', pinyin: 'piàojià', significado: 'precio del boleto' },
          { hanzi: '块', pinyin: 'kuài', significado: 'yuan (moneda, coloquial)' }
        ],
        modelos: [
          {
            hanzi: '我哥哥比我高了八厘米，可是穿的鞋只比我大一号。',
            pinyin: 'Wǒ gēge bǐ wǒ gāo le bā límǐ, kěshì chuān de xié zhǐ bǐ wǒ dà yí hào.',
            significado: 'Mi hermano mayor es ocho centímetros más alto que yo, pero calza solo un número más grande.'
          },
          {
            hanzi: '早上的高铁比下午的早了四十分钟，可是票价贵了三十块钱。',
            pinyin: 'Zǎoshang de gāotiě bǐ xiàwǔ de zǎo le sìshí fēnzhōng, kěshì piàojià guì le sānshí kuài qián.',
            significado: 'El tren de la mañana sale cuarenta minutos más temprano que el de la tarde, pero el boleto cuesta treinta yuanes más.'
          }
        ]
      },
      {
        consigna: 'Equilibra una desventaja con «A + 不如 + B + adjetivo» y una concesión con «B + 也没有 + A + 这么/那么 + adjetivo». Elige «这么» si hablas de algo que tienes a la vista o en la mano, y «那么» si es una idea más lejana.',
        situacion: 'Debates con una amiga si conviene más pedir comida a domicilio o cocinar, o si es mejor leer en papel o en libro electrónico.',
        molde: '我觉得___不如___，不过___也没有___这么/那么___。',
        vocabulario: [
          { hanzi: '点外卖', pinyin: 'diǎn wàimài', significado: 'pedir comida a domicilio' },
          { hanzi: '不如', pinyin: 'bùrú', significado: 'no ser tan bueno como' },
          { hanzi: '健康', pinyin: 'jiànkāng', significado: 'saludable' },
          { hanzi: '省时间', pinyin: 'shěng shíjiān', significado: 'ahorrar tiempo' },
          { hanzi: '电子书', pinyin: 'diànzǐshū', significado: 'libro electrónico' },
          { hanzi: '纸质书', pinyin: 'zhǐzhìshū', significado: 'libro en papel' }
        ],
        modelos: [
          {
            hanzi: '我觉得点外卖不如自己做健康，不过自己做也没有点外卖那么省时间。',
            pinyin: 'Wǒ juéde diǎn wàimài bùrú zìjǐ zuò jiànkāng, búguò zìjǐ zuò yě méiyǒu diǎn wàimài nàme shěng shíjiān.',
            significado: 'Creo que pedir comida a domicilio no es tan saludable como cocinar uno mismo, aunque cocinar tampoco ahorra tanto tiempo como pedir.'
          },
          {
            hanzi: '我觉得看电子书不如看纸质书舒服，不过纸质书也没有电子书这么方便带。',
            pinyin: 'Wǒ juéde kàn diànzǐshū bùrú kàn zhǐzhìshū shūfu, búguò zhǐzhìshū yě méiyǒu diànzǐshū zhème fāngbiàn dài.',
            significado: 'Creo que leer en pantalla no es tan cómodo como leer en papel, pero el papel tampoco es tan práctico de cargar como esto.'
          }
        ]
      },
      {
        consigna: 'Combina en una sola evaluación «跟…一样 + adjetivo», «比…cantidad» y «不如» para justificar una elección. Mantén el adjetivo pegado después de «一样» y la diferencia después del adjetivo en la cláusula con «比».',
        situacion: 'Comparas dos albercas o dos librerías del rumbo para decidir a cuál suscribirte o ir a estudiar.',
        molde: '这家___跟那家___一样___，不过___比那家___，而且___不如那家___。',
        vocabulario: [
          { hanzi: '游泳馆', pinyin: 'yóuyǒngguǎn', significado: 'alberca / centro acuático' },
          { hanzi: '门票', pinyin: 'ménpiào', significado: 'entrada / boleto' },
          { hanzi: '更衣室', pinyin: 'gēngyīshì', significado: 'vestidor' },
          { hanzi: '书店', pinyin: 'shūdiàn', significado: 'librería' },
          { hanzi: '面积', pinyin: 'miànjī', significado: 'superficie / tamaño' },
          { hanzi: '丰富', pinyin: 'fēngfù', significado: 'variado / abundante' }
        ],
        modelos: [
          {
            hanzi: '这家游泳馆跟那家离我家一样近，不过门票比那家便宜二十块，而且更衣室不如那家大。',
            pinyin: 'Zhè jiā yóuyǒngguǎn gēn nà jiā lí wǒ jiā yíyàng jìn, búguò ménpiào bǐ nà jiā piányi èrshí kuài, érqiě gēngyīshì bùrú nà jiā dà.',
            significado: 'Esta alberca queda igual de cerca de mi casa que aquella, aunque la entrada es veinte yuanes más barata y el vestidor no es tan grande.'
          },
          {
            hanzi: '这家书店跟以前那家一样安静，不过面积比那家小了一半，而且新书种类不如那家丰富。',
            pinyin: 'Zhè jiā shūdiàn gēn yǐqián nà jiā yíyàng ānjìng, búguò miànjī bǐ nà jiā xiǎo le yíbàn, érqiě xīnshū zhǒnglèi bùrú nà jiā fēngfù.',
            significado: 'Esta librería es igual de tranquila que la anterior, aunque mide la mitad y su variedad de novedades no es tan amplia.'
          }
        ]
      }
    ]
  },

  /* ==================== 3 · 一…就 / 一边…一边 ==================== */
  {
    id: 'yi-jiu-yibian',
    tema: '一…就 / 一边…一边',
    titulo: '一…就 (en cuanto…) y 一边…一边 (mientras…)',
    regla: '«一 + V1 + 就 + V2» enlaza dos hechos inmediatos o automáticos («en cuanto pasa V1, enseguida pasa V2»); si cambia el sujeto, el segundo sujeto va ANTES de «就» («老师一进来，大家就安静了»). «一边 + V1，一边 + V2» une dos acciones activas simultáneas hechas por la misma persona («mientras hace V1, hace V2»). Error típico de hispanohablante: poner el segundo sujeto después de «就» («*我一到，就他走了») o usar «一边…一边…» con dos sujetos distintos o con estados quietos.',
    nota: 'No pongas «了» justo después de «一 + V1»; si todo ocurrió ya, «了» va al final de la segunda acción. En habla coloquial, «一边…一边…» puede acortarse a «边…边…».',
    fallos: [
      'Puse el segundo sujeto después de 就 en lugar de antes',
      'Usé 一边…一边… con dos sujetos distintos',
      'Puse 了 después de 一 + V1',
      'Usé 一边…一边… con verbos de estado quieto o puntuales',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Describe una reacción automática tuya con un solo sujeto usando «S + 一 + V1 + 就 + V2». Recuerda no poner «了» tras el primer verbo.',
        situacion: 'Platicas con un amigo sobre qué te provoca emoción o antojo inmediato en el cine o al pasar por una panadería.',
        molde: '我一___就___，每次都___。',
        vocabulario: [
          { hanzi: '感人', pinyin: 'gǎnrén', significado: 'conmovedor' },
          { hanzi: '哭', pinyin: 'kū', significado: 'llorar' },
          { hanzi: '纸巾', pinyin: 'zhǐjīn', significado: 'pañuelo desechable' },
          { hanzi: '闻到', pinyin: 'wéndào', significado: 'oler / percibir un olor' },
          { hanzi: '香味', pinyin: 'xiāngwèi', significado: 'aroma / olor rico' },
          { hanzi: '忍不住', pinyin: 'rěnbúzhù', significado: 'no poder aguantarse / resistirse' }
        ],
        modelos: [
          {
            hanzi: '我一看感人的电影就想哭，每次都要准备纸巾。',
            pinyin: 'Wǒ yí kàn gǎnrén de diànyǐng jiù xiǎng kū, měicì dōu yào zhǔnbèi zhǐjīn.',
            significado: 'En cuanto veo una película conmovedora me dan ganas de llorar; siempre tengo que llevar pañuelos.'
          },
          {
            hanzi: '我一闻到烤面包的香味就觉得饿，每次都忍不住买一个。',
            pinyin: 'Wǒ yì wéndào kǎo miànbāo de xiāngwèi jiù juéde è, měicì dōu rěnbúzhù mǎi yí gè.',
            significado: 'En cuanto huelo el aroma del pan horneado me da hambre; siempre termino comprando uno sin poder evitarlo.'
          }
        ]
      },
      {
        consigna: 'Une dos actividades simultáneas que realiza la misma persona con «一边 + V1，一边 + V2». Elige dos acciones dinámicas que realmente puedan hacerse al mismo tiempo.',
        situacion: 'Cuentas cómo aprovechas los ratos de caminata o cocina sin que se te hagan pesados.',
        molde: '我喜欢一边___，一边___，这样___。',
        vocabulario: [
          { hanzi: '播客', pinyin: 'bōkè', significado: 'pódcast' },
          { hanzi: '既…又…', pinyin: 'jì…yòu…', significado: 'tanto… como…' },
          { hanzi: '锻炼', pinyin: 'duànliàn', significado: 'hacer ejercicio' },
          { hanzi: '听力', pinyin: 'tīnglì', significado: 'comprensión auditiva' },
          { hanzi: '做饭', pinyin: 'zuòfàn', significado: 'cocinar' },
          { hanzi: '室友', pinyin: 'shìyǒu', significado: 'compañero de cuarto' }
        ],
        modelos: [
          {
            hanzi: '我喜欢一边散步，一边听中文播客，这样既能锻炼又能练听力。',
            pinyin: 'Wǒ xǐhuan yìbiān sànbù, yìbiān tīng Zhōngwén bōkè, zhèyàng jì néng duànliàn yòu néng liàn tīnglì.',
            significado: 'Me gusta escuchar pódcast en chino mientras camino; así hago ejercicio y practico el oído al mismo tiempo.'
          },
          {
            hanzi: '我喜欢一边做饭，一边跟室友聊天，这样不会觉得累。',
            pinyin: 'Wǒ xǐhuan yìbiān zuòfàn, yìbiān gēn shìyǒu liáotiān, zhèyàng bú huì juéde lèi.',
            significado: 'Me gusta platicar con mi compañero de cuarto mientras cocino; así no se me hace pesado.'
          }
        ]
      },
      {
        consigna: 'Combina un cambio de sujeto en «S1 + 一 + V1，S2 + 就…» con dos acciones simultáneas en «一边…一边…». Coloca «S2» justo delante de «就», nunca después.',
        situacion: 'Describes una escena alegre cuando visitas a tu abuela o cuando deja de llover y salen los niños.',
        molde: '___一___，___就一边___，一边___。',
        vocabulario: [
          { hanzi: '走进', pinyin: 'zǒujìn', significado: 'entrar caminando' },
          { hanzi: '奶奶', pinyin: 'nǎinai', significado: 'abuela paterna' },
          { hanzi: '端上', pinyin: 'duānshàng', significado: 'servir / traer en charola o mano' },
          { hanzi: '停', pinyin: 'tíng', significado: 'parar / detenerse' },
          { hanzi: '欢呼', pinyin: 'huānhū', significado: 'gritar de alegría / vitorear' },
          { hanzi: '院子', pinyin: 'yuànzi', significado: 'patio' }
        ],
        modelos: [
          {
            hanzi: '我一走进奶奶家，她就一边笑，一边给我端上热茶。',
            pinyin: 'Wǒ yì zǒujìn nǎinai jiā, tā jiù yìbiān xiào, yìbiān gěi wǒ duānshàng rè chá.',
            significado: 'En cuanto entré a casa de mi abuela, ella me sirvió té caliente mientras sonreía.'
          },
          {
            hanzi: '雨一停，孩子们就一边欢呼，一边跑到院子里玩。',
            pinyin: 'Yǔ yì tíng, háizimen jiù yìbiān huānhū, yìbiān pǎodào yuànzi lǐ wán.',
            significado: 'En cuanto paró la lluvia, los niños salieron corriendo al patio a jugar mientras gritaban de alegría.'
          }
        ]
      }
    ]
  },

  /* ==================== 4 · 存在句 ==================== */
  {
    id: 'cunzai-ju',
    tema: '存在句',
    titulo: 'Oraciones existenciales (lugar + verbo + 着/了 + sustantivo)',
    regla: 'La oración existencial sigue el orden fijo «Lugar + verbo + 着/了 + cantidad + sustantivo» para presentar qué hay ubicado en un lugar o qué acaba de aparecer o salir ahí. Como el lugar es el sujeto, NO lleva «在» al principio. Se usa «着» para estados quietos que permanecen («墙上挂着一幅画») y «了» para aparición o salida reciente («院子里跑进来了一只猫»). Error típico de hispanohablante: empezar con «在 + lugar» («*在桌子上放着书») o poner algo definido con «这/那» al final.',
    nota: 'No confundas «桌子上放着一本书» (qué hay en la mesa: elemento nuevo e indefinido) con «那本书在桌子上» (dónde está el libro conocido).',
    fallos: [
      'Puse 在 delante del lugar al inicio de la oración',
      'Usé 有 en lugar del verbo de postura o colocación con 着',
      'Puse 这 o 那 en el sustantivo final en vez de una cantidad indefinida',
      'Invertí el orden y puse el sustantivo antes del verbo',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Describe cómo están colocados los objetos en una pared o escritorio usando «Lugar + V + 着 + cantidad + sustantivo». Empieza directo con el lugar, sin «在».',
        situacion: 'Le cuentas por mensaje a un amigo cómo quedó decorada la sala o cómo acomodaste tu escritorio de estudio.',
        molde: '___上___着___，旁边还___着___。',
        vocabulario: [
          { hanzi: '客厅', pinyin: 'kètīng', significado: 'sala (de la casa)' },
          { hanzi: '挂', pinyin: 'guà', significado: 'colgar' },
          { hanzi: '风景画', pinyin: 'fēngjǐnghuà', significado: 'cuadro de paisaje' },
          { hanzi: '摆', pinyin: 'bǎi', significado: 'colocar / acomodar' },
          { hanzi: '绿植', pinyin: 'lǜzhí', significado: 'planta verde' },
          { hanzi: '台灯', pinyin: 'táidēng', significado: 'lámpara de escritorio' }
        ],
        modelos: [
          {
            hanzi: '客厅的墙上挂着一幅风景画，旁边还摆着两盆绿植。',
            pinyin: 'Kètīng de qiángshang guàzhe yì fú fēngjǐnghuà, pángbiān hái bǎizhe liǎng pén lǜzhí.',
            significado: 'En la pared de la sala hay colgado un cuadro de paisaje, y al lado hay dos macetas con plantas.'
          },
          {
            hanzi: '书桌上放着一盏台灯，旁边还摆着三本字典。',
            pinyin: 'Shūzhuō shang fàngzhe yì zhǎn táidēng, pángbiān hái bǎizhe sān běn zìdiǎn.',
            significado: 'Sobre el escritorio hay puesta una lámpara, y al lado hay acomodados tres diccionarios.'
          }
        ]
      },
      {
        consigna: 'Reporta una aparición o partida inesperada en un sitio usando «Lugar + verbo de movimiento + 了 + cantidad + sustantivo». Deja el sustantivo indefinido al final.',
        situacion: 'Estás en el patio o asomado a la ventana y explicas qué animal entró o qué vehículo acaba de irse de la calle.',
        molde: '刚才___ ___了___，原来是___。',
        vocabulario: [
          { hanzi: '跑进来', pinyin: 'pǎo jìnlái', significado: 'entrar corriendo' },
          { hanzi: '小橘猫', pinyin: 'xiǎo júmāo', significado: 'gatito naranja' },
          { hanzi: '邻居', pinyin: 'línjū', significado: 'vecino' },
          { hanzi: '开走', pinyin: 'kāizǒu', significado: 'irse manejando / arrancar' },
          { hanzi: '货车', pinyin: 'huòchē', significado: 'camión de carga / mudanza' },
          { hanzi: '搬走', pinyin: 'bānzǒu', significado: 'mudarse / irse de la casa' }
        ],
        modelos: [
          {
            hanzi: '刚才院子里跑进来了一只小橘猫，原来是邻居家养的。',
            pinyin: 'Gāngcái yuànzi lǐ pǎo jìnlái le yì zhī xiǎo júmāo, yuánlái shì línjū jiā yǎng de.',
            significado: 'Hace un momento entró corriendo un gatito naranja al patio; resulta que es el que crían los vecinos.'
          },
          {
            hanzi: '刚才楼下开走了一辆搬家货车，原来是三楼的邻居搬走了。',
            pinyin: 'Gāngcái lóuxià kāizǒu le yí liàng bānjiā huòchē, yuánlái shì sānlóu de línjū bānzǒu le.',
            significado: 'Hace rato salió de abajo una camioneta de mudanza; resulta que se mudó el vecino del tercer piso.'
          }
        ]
      },
      {
        consigna: 'Combina en una misma escena dos estados fijos con «Lugar + V + 着» y una aparición repentina con «V + 了». Cuida que ningún lugar inicial lleve «在» y que todas las cantidades sean indefinidas.',
        situacion: 'Describes el ambiente tranquilo de una casa de té o una biblioteca justo cuando llega alguien nuevo.',
        molde: '___里___着___，___上___着___；忽然从___ ___了___。',
        vocabulario: [
          { hanzi: '茶馆', pinyin: 'cháguǎn', significado: 'casa de té' },
          { hanzi: '贴', pinyin: 'tiē', significado: 'pegar (en pared)' },
          { hanzi: '吉他', pinyin: 'jítā', significado: 'guitarra' },
          { hanzi: '读者', pinyin: 'dúzhě', significado: 'lector' },
          { hanzi: '铺', pinyin: 'pū', significado: 'extender / cubrir (alfombra)' },
          { hanzi: '走廊', pinyin: 'zǒuláng', significado: 'pasillo' }
        ],
        modelos: [
          {
            hanzi: '茶馆里坐着几位老人，墙上贴着几张老照片；忽然从外面走进来了一位背着吉他的年轻人。',
            pinyin: 'Cháguǎn lǐ zuòzhe jǐ wèi lǎorén, qiángshang tiēzhe jǐ zhāng lǎo zhàopiàn; hūrán cóng wàimiàn zǒu jìnlái le yí wèi bēizhe jítā de niánqīngrén.',
            significado: 'En la casa de té había sentados unos señores mayores y en la pared había pegadas unas fotos antiguas; de pronto entró desde afuera un joven cargando una guitarra.'
          },
          {
            hanzi: '图书馆里坐着不少读者，地上铺着一层红地毯；忽然从走廊走过来了两位抱着书的学生。',
            pinyin: 'Túshūguǎn lǐ zuòzhe bùshǎo dúzhě, dìshang pūzhe yì céng hóng dìtǎn; hūrán cóng zǒuláng zǒu guòlái le liǎng wèi bàozhe shū de xuésheng.',
            significado: 'En la biblioteca había varios lectores sentados y en el piso había extendida una alfombra roja; de pronto llegaron por el pasillo dos estudiantes cargando libros.'
          }
        ]
      }
    ]
  },

  /* ==================== 5 · 让 / 请 / 叫 / 派 / 使 ==================== */
  {
    id: 'shiyi-shiyi',
    tema: '让 / 请 / 叫 / 派 / 使',
    titulo: 'Verbos causativos (pedir, mandar, invitar, asignar, hacer sentir)',
    regla: 'Estas estructuras pivotales siguen el orden «S1 + 让/请/叫/派/使 + persona + V2 (+ O)», donde la persona intermedia es objeto del primer verbo y sujeto del segundo. «请» pide con cortesía o invita; «让» permite o pide en tono neutro; «叫» manda o llama (coloquial); «派» envía o asigna una comisión; «使» expresa que un hecho provoca un efecto o emoción (más formal). Error típico de hispanohablante: intentar traducir «que» o poner «不» delante del primer verbo cuando se quiere prohibir la segunda acción («让孩子别玩» ≠ «不让孩子玩»).',
    nota: 'Para indicar que alguien NO haga la segunda acción usa «别» o «不要» justo delante del segundo verbo («叫他别忘»). «使» suele combinarse con adjetivos o verbos emocionales («使我感动»).',
    fallos: [
      'Invertí el orden de la persona y el segundo verbo',
      'Negué el primer verbo cuando quería prohibir la segunda acción con 别',
      'Confundí 派 (enviar/asignar) o 使 (provocar emoción) con 请',
      'Agregué una partícula innecesaria para traducir «que»',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Encadena una petición amable con «请 + persona + V» y otra acción delegada con «让 + persona + V». Coloca cada verbo directamente después de la persona que lo ejecuta.',
        situacion: 'Recibes visitas en casa o atiendes a alguien en la recepción de un hotel mientras coordinas el servicio.',
        molde: '请___先___，再让___ ___。',
        vocabulario: [
          { hanzi: '客人', pinyin: 'kèrén', significado: 'invitado / huésped' },
          { hanzi: '阿姨', pinyin: 'āyí', significado: 'señora (trato amable / empleada)' },
          { hanzi: '倒', pinyin: 'dào', significado: 'servir / verter (líquido)' },
          { hanzi: '表格', pinyin: 'biǎogé', significado: 'formulario' },
          { hanzi: '前台', pinyin: 'qiántái', significado: 'recepción' },
          { hanzi: '房卡', pinyin: 'fángkǎ', significado: 'tarjeta de habitación' }
        ],
        modelos: [
          {
            hanzi: '请客人先在客厅坐一会儿，再让阿姨倒两杯热茶过来。',
            pinyin: 'Qǐng kèrén xiān zài kètīng zuò yíhuìr, zài ràng āyí dào liǎng bēi rè chá guòlái.',
            significado: 'Por favor inviten al huésped a sentarse un momento en la sala y luego díganle a la señora que traiga dos tazas de té caliente.'
          },
          {
            hanzi: '请你先帮我把表格填好，再让前台给你发房卡。',
            pinyin: 'Qǐng nǐ xiān bāng wǒ bǎ biǎogé tiánhǎo, zài ràng qiántái gěi nǐ fā fángkǎ.',
            significado: 'Por favor ayúdame primero a llenar el formulario y luego haz que recepción te entregue la tarjeta del cuarto.'
          }
        ]
      },
      {
        consigna: 'Asigna un encargo con «派 + persona + 去 + V» y agrega una advertencia negativa usando «叫 + persona + 别 + V2». Recuerda que «别» va delante de la segunda acción, no antes de «叫».',
        situacion: 'En la oficina envían a un compañero a recoger a un cliente, o en casa mandan a tu hermano por un mandado.',
        molde: '___派___去___，还叫他/她别___。',
        vocabulario: [
          { hanzi: '派', pinyin: 'pài', significado: 'enviar / asignar' },
          { hanzi: '机场', pinyin: 'jīchǎng', significado: 'aeropuerto' },
          { hanzi: '接', pinyin: 'jiē', significado: 'recoger (a alguien)' },
          { hanzi: '千万', pinyin: 'qiānwàn', significado: 'por nada del mundo / sin falta' },
          { hanzi: '酱油', pinyin: 'jiàngyóu', significado: 'salsa de soya' },
          { hanzi: '光顾着', pinyin: 'guāng gùzhe', significado: 'estar distraído solo en' }
        ],
        modelos: [
          {
            hanzi: '经理派小李去机场接客户，还叫他千万别忘了带公司牌子。',
            pinyin: 'Jīnglǐ pài Xiǎo Lǐ qù jīchǎng jiē kèhù, hái jiào tā qiānwàn bié wàng le dài gōngsī páizi.',
            significado: 'El gerente mandó a Xiao Li al aeropuerto a recoger al cliente y también le dijo que por nada se le olvidara llevar el letrero de la empresa.'
          },
          {
            hanzi: '妈妈派弟弟去超市买酱油，还叫他路上别光顾着看手机。',
            pinyin: 'Māma pài dìdi qù chāoshì mǎi jiàngyóu, hái jiào tā lùshang bié guāng gùzhe kàn shǒujī.',
            significado: 'Mi mamá mandó a mi hermano menor al súper por salsa de soya y además le dijo que en el camino no fuera nada más viendo el celular.'
          }
        ]
      },
      {
        consigna: 'Contrasta el efecto emocional de un suceso con «使 + persona + adjetivo» y la decisión que tomas con «请» o «让». Usa una causa concreta como sujeto de «使».',
        situacion: 'Explicas cómo unas palabras de ánimo o un buen resultado en equipo te motivaron a pedir apoyo o dar un descanso.',
        molde: '___使___很/非常___，所以___就请/让___。',
        vocabulario: [
          { hanzi: '耐心', pinyin: 'nàixīn', significado: 'paciente / con paciencia' },
          { hanzi: '鼓励', pinyin: 'gǔlì', significado: 'animar / alentar' },
          { hanzi: '感动', pinyin: 'gǎndòng', significado: 'conmoverse' },
          { hanzi: '同桌', pinyin: 'tóngzhuō', significado: 'compañero de pupitre' },
          { hanzi: '比赛', pinyin: 'bǐsài', significado: 'competencia / partido' },
          { hanzi: '兴奋', pinyin: 'xīngfèn', significado: 'emocionado / entusiasmado' }
        ],
        modelos: [
          {
            hanzi: '老师耐心鼓励我的话使我非常感动，所以我就请同桌每天陪我一起练发音。',
            pinyin: 'Lǎoshī nàixīn gǔlì wǒ de huà shǐ wǒ fēicháng gǎndòng, suǒyǐ wǒ jiù qǐng tóngzhuō měitiān péi wǒ yìqǐ liàn fāyīn.',
            significado: 'Las palabras con que el profesor me animó con paciencia me conmovieron mucho, así que le pedí a mi compañero de banca que practicara pronunciación conmigo todos los días.'
          },
          {
            hanzi: '这次比赛拿到好成绩使大家都很兴奋，所以教练就让大家早点儿回去休息。',
            pinyin: 'Zhè cì bǐsài nádào hǎo chéngjì shǐ dàjiā dōu hěn xīngfèn, suǒyǐ jiàoliàn jiù ràng dàjiā zǎodiǎnr huíqù xiūxi.',
            significado: 'Obtener un buen resultado en esta competencia emocionó mucho a todos, así que el entrenador dejó que todos volvieran temprano a descansar.'
          }
        ]
      }
    ]
  },

  /* ==================== 6 · 给 / 送 / 教 / 问 ==================== */
  {
    id: 'shuangbinyu',
    tema: '给 / 送 / 教 / 问',
    titulo: 'Doble objeto (verbo + persona + cosa)',
    regla: 'Verbos como «给» (dar), «送» (regalar), «教» (enseñar), «问» (preguntar), «借» (prestar) y «还» (devolver) toman dos objetos seguidos SIN preposición en medio: «S + V + persona + cosa». El destinatario SIEMPRE va primero y la cosa va después. Error típico de hispanohablante: meter «给» o «对» entre el verbo y la persona («*我问给老师一个问题») o invertir el orden como en español («*我送一本书朋友»).',
    nota: 'Verbos como «买» o «带» NO aceptan doble objeto directo tras el verbo: con ellos debes anteponer «给 + persona» antes del verbo («给他买了一杯咖啡»).',
    fallos: [
      'Puse la cosa antes que la persona',
      'Metí 给 o 对 entre el verbo y la persona',
      'Usé doble objeto con un verbo que exige 给 + persona antes del verbo (como 买)',
      'Olvidé el clasificador del segundo objeto',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Practica el orden estricto persona-antes-que-cosa usando «送了 + persona + regalo» y «给了 + persona + detalle». No agregues ninguna preposición entre el verbo y la persona.',
        situacion: 'Es cumpleaños de tu abuela o vuelves de viaje y repartes recuerdos a quien comparte departamento contigo.',
        molde: '今天我送了___ ___，还给了___ ___。',
        vocabulario: [
          { hanzi: '送', pinyin: 'sòng', significado: 'regalar / obsequiar' },
          { hanzi: '丝巾', pinyin: 'sījīn', significado: 'mascada de seda' },
          { hanzi: '手写', pinyin: 'shǒuxiě', significado: 'escrito a mano' },
          { hanzi: '生日卡', pinyin: 'shēngrìkǎ', significado: 'tarjeta de cumpleaños' },
          { hanzi: '点心', pinyin: 'diǎnxin', significado: 'bocadillo / pastelito' },
          { hanzi: '明信片', pinyin: 'míngxìnpiàn', significado: 'postal' }
        ],
        modelos: [
          {
            hanzi: '今天我送了奶奶一条丝巾，还给了她一张手写的生日卡。',
            pinyin: 'Jīntiān wǒ sòng le nǎinai yì tiáo sījīn, hái gěi le tā yì zhāng shǒuxiě de shēngrìkǎ.',
            significado: 'Hoy le regalé a mi abuela una mascada de seda y también le di una tarjeta de cumpleaños escrita a mano.'
          },
          {
            hanzi: '今天我送了室友两盒点心，还给了他一套明信片。',
            pinyin: 'Jīntiān wǒ sòng le shìyǒu liǎng hé diǎnxin, hái gěi le tā yí tào míngxìnpiàn.',
            significado: 'Hoy le regalé a mi compañero de cuarto dos cajas de pastelitos y también le di un paquete de postales.'
          }
        ]
      },
      {
        consigna: 'Combina consulta y aprendizaje con «问了 + persona + duda» y «教了 + persona + tema». Recuerda que «教» se pronuncia en primer tono (jiāo) cuando significa enseñar una habilidad.',
        situacion: 'En un intercambio de idiomas o en la biblioteca resuelves una duda y recibes un consejo práctico.',
        molde: '我问了___一个___，他/她也教了我___。',
        vocabulario: [
          { hanzi: '语言伙伴', pinyin: 'yǔyán huǒbàn', significado: 'compañero de intercambio' },
          { hanzi: '声调', pinyin: 'shēngdiào', significado: 'tono (del chino)' },
          { hanzi: '问题', pinyin: 'wèntí', significado: 'pregunta / duda' },
          { hanzi: '顺口溜', pinyin: 'shùnkǒuliū', significado: 'trabalenguas / rima' },
          { hanzi: '机器', pinyin: 'jīqì', significado: 'máquina / terminal' },
          { hanzi: '续借', pinyin: 'xùjiè', significado: 'renovar un préstamo' }
        ],
        modelos: [
          {
            hanzi: '我问了语言伙伴一个关于声调的问题，她也教了我几个顺口溜。',
            pinyin: 'Wǒ wèn le yǔyán huǒbàn yí gè guānyú shēngdiào de wèntí, tā yě jiāo le wǒ jǐ gè shùnkǒuliū.',
            significado: 'Le hice a mi compañera de intercambio una pregunta sobre los tonos y también me enseñó varios trabalenguas.'
          },
          {
            hanzi: '我问了图书馆阿姨一个借书的问题，她也教了我怎么在机器上续借。',
            pinyin: 'Wǒ wèn le túshūguǎn āyí yí gè jièshū de wèntí, tā yě jiāo le wǒ zěnme zài jīqì shang xùjiè.',
            significado: 'Le hice a la señora de la biblioteca una pregunta sobre cómo sacar libros y también me enseñó a renovarlos en la máquina.'
          }
        ]
      },
      {
        consigna: 'Contrasta verbos de doble objeto («还» devolver, «借» prestar) con «给 + persona + 买/带» (donde el beneficiario va antes del verbo). Cuida pronunciar «还» como «huán» al devolver algo.',
        situacion: 'Le regresas algo prestado a un amigo o colega y además le llevas un detalle en agradecimiento.',
        molde: '我昨天还了___ ___，顺便给他/她___了___，以前他/她也借过我___。',
        vocabulario: [
          { hanzi: '还', pinyin: 'huán', significado: 'devolver' },
          { hanzi: '借', pinyin: 'jiè', significado: 'prestar / pedir prestado' },
          { hanzi: '顺便', pinyin: 'shùnbiàn', significado: 'de paso / aprovechando' },
          { hanzi: '乐谱', pinyin: 'yuèpǔ', significado: 'partitura' },
          { hanzi: '充电宝', pinyin: 'chōngdiànbǎo', significado: 'batería portátil' },
          { hanzi: '雨伞', pinyin: 'yǔsǎn', significado: 'paraguas' }
        ],
        modelos: [
          {
            hanzi: '我昨天还了室友那把吉他，顺便给他买了一杯冰美式，以前他也借过我很多乐谱。',
            pinyin: 'Wǒ zuótiān huán le shìyǒu nà bǎ jítā, shùnbiàn gěi tā mǎi le yì bēi bīng Měishì, yǐqián tā yě jiè guo wǒ hěn duō yuèpǔ.',
            significado: 'Ayer le devolví la guitarra a mi compañero de cuarto y de paso le compré un americano frío; antes él también me había prestado muchas partituras.'
          },
          {
            hanzi: '我昨天还了同事那个充电宝，顺便给他带了一份水果，以前他也借过我雨伞。',
            pinyin: 'Wǒ zuótiān huán le tóngshì nàge chōngdiànbǎo, shùnbiàn gěi tā dài le yí fèn shuǐguǒ, yǐqián tā yě jiè guo wǒ yǔsǎn.',
            significado: 'Ayer le devolví la batería portátil a mi colega y de paso le llevé una porción de fruta; antes él también me había prestado un paraguas.'
          }
        ]
      }
    ]
  },

  /* ==================== 7 · 难道…吗 / 不是…吗 / 谁 / 哪儿 ==================== */
  {
    id: 'fanwen',
    tema: '难道…吗 / 不是…吗 / 谁 / 哪儿',
    titulo: 'Preguntas retóricas para enfatizar o recordar',
    regla: 'Las preguntas retóricas afirman o niegan con fuerza usando forma de pregunta: su sentido es el opuesto a la superficie. Con «难道…吗？» («¿acaso…?») una frase afirmativa equivale a negar («难道你打算走路去吗？» = ¡no deberías!), y una negativa equivale a afirmar («难道你忘了吗？» = ¡cómo olvidarlo!). «不是…吗？» recuerda un hecho obvio («¿que no…?»), mientras «谁…？» («¿quién…?» = nadie) y «哪儿…？» («¿cómo voy a…?» = para nada) rechazan por completo. Error típico de hispanohablante: invertir el «不/没» en «难道…吗？» o contestar literal «sí/no» a «不是…吗？».',
    nota: '«哪儿» aquí no pregunta por un lugar: delante de un verbo modal o psicológico («哪儿知道», «哪儿敢») significa «de ningún modo / cómo voy a…».',
    fallos: [
      'Invertí la polaridad positiva o negativa en 难道…吗？',
      'Usé 哪儿 esperando un lugar en vez de negación enfática',
      'Omití 吗 al cerrar 难道 o 不是',
      'Respondí literalmente sí/no a 不是…吗？',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Recuerda un acuerdo o un dato obvio usando «不是…吗？» seguido de «你怎么…？». El sentido de «不是…吗？» siempre confirma que ese dato sí era conocido.',
        situacion: 'Un amigo llega tarde a una cita o sale sin abrigo a pesar del aviso del clima.',
        molde: '___不是___吗？你怎么___？',
        vocabulario: [
          { hanzi: '说好', pinyin: 'shuōhǎo', significado: 'quedar de acuerdo' },
          { hanzi: '出发', pinyin: 'chūfā', significado: 'salir / partir' },
          { hanzi: '天气预报', pinyin: 'tiānqì yùbào', significado: 'pronóstico del clima' },
          { hanzi: '降温', pinyin: 'jiàngwēn', significado: 'bajar la temperatura' },
          { hanzi: '薄', pinyin: 'báo', significado: 'delgado (tela/ropa)' },
          { hanzi: '衬衫', pinyin: 'chènshān', significado: 'camisa' }
        ],
        modelos: [
          {
            hanzi: '今天不是说好七点半在车站见吗？你怎么八点才出发？',
            pinyin: 'Jīntiān búshì shuōhǎo qī diǎn bàn zài chēzhàn jiàn ma? Nǐ zěnme bā diǎn cái chūfā?',
            significado: '¿Que no habíamos quedado de vernos hoy a las siete y media en la estación? ¿Cómo es que saliste hasta las ocho?'
          },
          {
            hanzi: '天气预报不是说今天晚上会降温吗？你怎么只穿了一件薄衬衫？',
            pinyin: 'Tiānqì yùbào búshì shuō jīntiān wǎnshang huì jiàngwēn ma? Nǐ zěnme zhǐ chuān le yí jiàn báo chènshān?',
            significado: '¿Que no dijo el pronóstico que hoy en la noche bajaría la temperatura? ¿Por qué solo traes puesta una camisa delgada?'
          }
        ]
      },
      {
        consigna: 'Expresa incredulidad o reproche con «难道…吗？». Si quieres decir que alguien NO debería hacerlo, formula la pregunta en afirmativo; si reprochas que aún NO lo hace, incluye «还没» o «不».',
        situacion: 'Un amigo quiere caminar bajo un aguacero o todavía no empieza un trabajo que se entrega mañana.',
        molde: '___，难道你___吗？',
        vocabulario: [
          { hanzi: '难道', pinyin: 'nándào', significado: '¿acaso…?' },
          { hanzi: '打算', pinyin: 'dǎsuàn', significado: 'planear / pensar hacer' },
          { hanzi: '走路', pinyin: 'zǒulù', significado: 'ir caminando' },
          { hanzi: '交', pinyin: 'jiāo', significado: 'entregar (tarea/trabajo)' },
          { hanzi: '论文', pinyin: 'lùnwén', significado: 'tesis / ensayo' },
          { hanzi: '字', pinyin: 'zì', significado: 'palabra / carácter' }
        ],
        modelos: [
          {
            hanzi: '外面雨下得这么大，难道你还打算走路去学校吗？',
            pinyin: 'Wàimiàn yǔ xià de zhème dà, nándào nǐ hái dǎsuàn zǒulù qù xuéxiào ma?',
            significado: 'Está lloviendo fortísimo afuera, ¿acaso piensas irte caminando a la escuela?'
          },
          {
            hanzi: '明天就要交论文了，难道你到现在一个字还没写吗？',
            pinyin: 'Míngtiān jiù yào jiāo lùnwén le, nándào nǐ dào xiànzài yí gè zì hái méi xiě ma?',
            significado: 'Mañana ya se entrega el ensayo, ¿me vas a decir que hasta ahorita no has escrito ni una palabra?'
          }
        ]
      },
      {
        consigna: 'Rechaza una petición imposible combinando «我哪儿…呀？», un recordatorio con «不是…吗？» y un cierre rotundo con «谁能…！». Cuida que «哪儿» vaya justo antes del verbo o auxiliar.',
        situacion: 'Alguien te pide arreglar una computadora descompuesta o adivinar una contraseña que nunca te compartieron.',
        molde: '我哪儿___呀？再说___不是___吗？谁能___！',
        vocabulario: [
          { hanzi: '哪儿', pinyin: 'nǎr', significado: 'cómo voy a / de ningún modo (retórico)' },
          { hanzi: '再说', pinyin: 'zàishuō', significado: 'además / por si fuera poco' },
          { hanzi: '修', pinyin: 'xiū', significado: 'reparar / arreglar' },
          { hanzi: '专门', pinyin: 'zhuānmén', significado: 'especializado / dedicado' },
          { hanzi: '密码', pinyin: 'mìmǎ', significado: 'contraseña' },
          { hanzi: '猜', pinyin: 'cāi', significado: 'adivinar' }
        ],
        modelos: [
          {
            hanzi: '我哪儿会修电脑呀？再说公司不是有专门的技术部吗？谁能自己随便拆机器！',
            pinyin: 'Wǒ nǎr huì xiū diànnǎo ya? Zàishuō gōngsī búshì yǒu zhuānmén de jìshùbù ma? Shéi néng zìjǐ suíbiàn chāi jīqì!',
            significado: '¿Cómo voy a saber arreglar computadoras? Además, ¿que no hay un departamento técnico en la empresa? ¡Nadie puede andar abriendo los equipos así nada más!'
          },
          {
            hanzi: '我哪儿知道密码呀？再说这个账户不是你昨天刚改的吗？谁能猜得到！',
            pinyin: 'Wǒ nǎr zhīdào mìmǎ ya? Zàishuō zhège zhànghù búshì nǐ zuótiān gāng gǎi de ma? Shéi néng cāi de dào!',
            significado: '¿De dónde voy a saber la contraseña? Además, ¿que no cambiaste tú esa cuenta ayer? ¡Quién va a poder adivinarla!'
          }
        ]
      }
    ]
  },

  /* ==================== 8 · 着（持续状态） ==================== */
  {
    id: 'zhe-zhuangtai',
    tema: '着（持续状态）',
    titulo: '着 de estado que dura frente a 正在 (acción en curso)',
    regla: '«V + 着» describe el estado quieto resultante que permanece («门开着» = la puerta está abierta; «墙上挂着» = está colgado; «他坐着» = está sentado), mientras que «正在 + V» enfoca la acción dinámica ocurriendo ahorita («他正在开门» = la está abriendo en este instante). Un mismo verbo cambia por completo: «正在戴» (poniéndose los lentes) frente a «戴着» (trayéndolos puestos). Error típico de hispanohablante: usar «正在» para estados fijos («*空调正在开») o confundir la negación de estado («没 + V + 着») con la de proceso («没在 + V»).',
    nota: 'En negación el contraste se mantiene: «门没开着» (la puerta no está abierta) frente a «他没在开门» (él no está abriendo la puerta ahorita).',
    fallos: [
      'Usé 正在 para un estado quieto en lugar de V + 着',
      'Usé V + 着 cuando la acción seguía en movimiento con 正在',
      'Mezclé 正在 y 着 en el mismo verbo de estado fijo',
      'Confundí la negación 没在 + V con 没 + V + 着',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Reporta cómo quedaron cerrados o encendidos varios elementos usando solo «V + 着» de estado que dura. No uses «正在» porque no hay nadie moviéndolos en este instante.',
        situacion: 'Das el último recorrido por la oficina o la casa antes de dormir y avisas cómo está cada espacio.',
        molde: '___的门___着，___还___着，___上___着___。',
        vocabulario: [
          { hanzi: '锁', pinyin: 'suǒ', significado: 'cerrar con llave' },
          { hanzi: '空调', pinyin: 'kōngtiáo', significado: 'aire acondicionado' },
          { hanzi: '备用', pinyin: 'bèiyòng', significado: 'de repuesto' },
          { hanzi: '阳台', pinyin: 'yángtái', significado: 'balcón / terraza' },
          { hanzi: '关', pinyin: 'guān', significado: 'apagar / cerrar' },
          { hanzi: '摆', pinyin: 'bǎi', significado: 'acomodar / estar puesto' }
        ],
        modelos: [
          {
            hanzi: '办公室的大门锁着，可是里面空调还开着，墙上挂着一串备用钥匙。',
            pinyin: 'Bàngōngshì de dàmén suǒzhe, kěshì lǐmiàn kōngtiáo hái kāizhe, qiángshang guàzhe yí chuàn bèiyòng yàoshi.',
            significado: 'La puerta principal de la oficina está cerrada con llave, pero adentro el aire acondicionado sigue prendido y en la pared está colgado un juego de llaves de repuesto.'
          },
          {
            hanzi: '阳台的门开着，客厅的灯还关着，桌子上摆着几杯没喝完的水。',
            pinyin: 'Yángtái de mén kāizhe, kètīng de dēng hái guānzhe, zhuōzi shang bǎizhe jǐ bēi méi hēwán de shuǐ.',
            significado: 'La puerta del balcón está abierta, la luz de la sala sigue apagada y sobre la mesa hay varios vasos de agua sin terminar.'
          }
        ]
      },
      {
        consigna: 'Contrasta en la misma escena una acción en proceso («正在 + V») frente a dos estados o posturas quietas («V + 着»). Fíjate en que «正在» marca movimiento activo y «着» marca permanencia.',
        situacion: 'Describes una foto familiar o lo que ves al asomarte a la sala el domingo en la tarde.',
        molde: '你看，___正在___，___在___着___，___上/里还___着___。',
        vocabulario: [
          { hanzi: '往', pinyin: 'wǎng', significado: 'hacia (dirección)' },
          { hanzi: '沙发', pinyin: 'shāfā', significado: 'sofá' },
          { hanzi: '茶几', pinyin: 'chájī', significado: 'mesa de centro' },
          { hanzi: '戴', pinyin: 'dài', significado: 'ponerse / usar (lentes, sombrero)' },
          { hanzi: '躺', pinyin: 'tǎng', significado: 'acostarse / estar acostado' },
          { hanzi: '扇子', pinyin: 'shànzi', significado: 'abanico' }
        ],
        modelos: [
          {
            hanzi: '你看，爸爸正在往墙上挂照片，妈妈在沙发上坐着，茶几上还摆着刚切好的西瓜。',
            pinyin: 'Nǐ kàn, bàba zhèngzài wǎng qiángshang guà zhàopiàn, māma zài shāfā shang zuòzhe, chájī shang hái bǎizhe gāng qiēhǎo de xīguā.',
            significado: 'Mira, mi papá está colgando una foto en la pared ahorita, mi mamá está sentada en el sofá y en la mesita está acomodada la sandía recién partida.'
          },
          {
            hanzi: '你看，妹妹正在戴眼镜，爷爷在摇椅上躺着看报纸，手里还拿着一把扇子。',
            pinyin: 'Nǐ kàn, mèimei zhèngzài dài yǎnjìng, yéye zài yáoyǐ shang tǎngzhe kàn bàozhǐ, shǒulǐ hái názhe yì bǎ shànzi.',
            significado: 'Mira, mi hermana menor se está poniendo los lentes ahorita, mi abuelo está acostado en la mecedora leyendo el periódico y en la mano trae un abanico.'
          }
        ]
      },
      {
        consigna: 'Aclara un malentendido negando tanto una acción en curso («没在 + V») como un estado («没 + V + 着»), y cierra con el estado real usando «V + 着呢». Mantén cada negación en su forma exacta.',
        situacion: 'Alguien entra al cuarto y cree que estabas esculcando su mochila o que dejaron la tele prendida.',
        molde: '别误会，___没在___，___也没___着；___在___着呢。',
        vocabulario: [
          { hanzi: '误会', pinyin: 'wùhuì', significado: 'malentendido / malinterpretar' },
          { hanzi: '翻', pinyin: 'fān', significado: 'revolver / esculcar' },
          { hanzi: '柜门', pinyin: 'guìmén', significado: 'puerta del clóset o mueble' },
          { hanzi: '笔记本', pinyin: 'bǐjìběn', significado: 'cuaderno / libreta' },
          { hanzi: '电视', pinyin: 'diànshì', significado: 'televisión' },
          { hanzi: '闭', pinyin: 'bì', significado: 'cerrar (los ojos)' }
        ],
        modelos: [
          {
            hanzi: '别误会，我刚才没在翻你的包，柜门也没开着；你的笔记本一直好好地在桌上放着呢。',
            pinyin: 'Bié wùhuì, wǒ gāngcái méi zài fān nǐ de bāo, guìmén yě méi kāizhe; nǐ de bǐjìběn yìzhí hǎohāo de zài zhuōshang fàngzhe ne.',
            significado: 'No malinterpretes, hace rato no estaba esculcando tu mochila y la puerta del mueble tampoco estaba abierta; tu cuaderno sigue puesto intacto en la mesa.'
          },
          {
            hanzi: '别误会，叔叔没在修电视，电视也没开着；他只是在客厅里闭着眼睛休息呢。',
            pinyin: 'Bié wùhuì, shūshu méi zài xiū diànshì, diànshì yě méi kāizhe; tā zhǐshì zài kètīng lǐ bìzhe yǎnjing xiūxi ne.',
            significado: 'No malinterpretes, mi tío no está arreglando la tele y la tele tampoco está prendida; solo está descansando en la sala con los ojos cerrados.'
          }
        ]
      }
    ]
  },

  /* ==================== 9 · 过 / 了 ==================== */
  {
    id: 'guo-vs-le',
    tema: '过 / 了',
    titulo: '过 (experiencia vivida) frente a 了 (acción completada o cambio)',
    regla: '«过» mira una acción como experiencia de vida ya terminada («他去过日本» = fue alguna vez a Japón y ya regresó), mientras que «了» marca un evento completado o un resultado vigente hoy («他去了成都» = se fue a Chengdú y sigue allá o en viaje). En negación la diferencia es tajante: para negar un hecho reciente dices «没 + V» SIN «了» («今天没做饭»), pero para negar una experiencia dices «没 + V + 过» conservando «过» («从没滑过雪»). Error típico de hispanohablante: usar «了» para vivencias generales o quitar «过» al negar con «没».',
    nota: 'Con el mismo verbo, «V + 了» suele necesitar cantidad, objeto delimitado o continuación («买了一套房子»), mientras que «V + 过» basta para preguntar o afirmar experiencia («买过房子»).',
    fallos: [
      'Usé 了 cuando hablaba de una experiencia pasada ya cerrada (correspondía 过)',
      'Usé 过 cuando el resultado o ausencia sigue vigente hoy (correspondía 了)',
      'Borré 过 al negar una experiencia con 没',
      'Dejé 了 junto con 没 en una negación de evento reciente',
      'Vocabulario o tonos'
    ],
    tareas: [
      {
        consigna: 'Contrasta una experiencia pasada ya cerrada («V + 过») con una acción reciente cuyo resultado sigue vigente («V + 了»). Observa cómo cambia el sentido aunque uses verbos parecidos.',
        situacion: 'Explicas en la oficina por qué no está tu jefe esta semana o cuentas cómo cambió de vivienda un conocido.',
        molde: '以前他___过___，但是___他又/他___了___，所以___。',
        vocabulario: [
          { hanzi: '出差', pinyin: 'chūchāi', significado: 'salir de viaje de trabajo' },
          { hanzi: '成都', pinyin: 'Chéngdū', significado: 'Chengdú (ciudad)' },
          { hanzi: '租', pinyin: 'zū', significado: 'rentar / alquilar' },
          { hanzi: '公寓', pinyin: 'gōngyù', significado: 'departamento' },
          { hanzi: '上个月', pinyin: 'shàng gè yuè', significado: 'el mes pasado' },
          { hanzi: '搬家', pinyin: 'bānjiā', significado: 'mudarse de casa' }
        ],
        modelos: [
          {
            hanzi: '以前他去过一次日本出差，但是昨天他又去了成都，所以这周不在公司。',
            pinyin: 'Yǐqián tā qù guo yí cì Rìběn chūchāi, dànshì zuótiān tā yòu qù le Chéngdū, suǒyǐ zhè zhōu bú zài gōngsī.',
            significado: 'Antes fue una vez de viaje de trabajo a Japón, pero ayer se fue a Chengdú, así que esta semana no está en la oficina.'
          },
          {
            hanzi: '以前他租过两年公寓，但是上个月他买了一套小房子，所以不用再搬家了。',
            pinyin: 'Yǐqián tā zū guo liǎng nián gōngyù, dànshì shàng gè yuè tā mǎi le yí tào xiǎo fángzi, suǒyǐ búyòng zài bānjiā le.',
            significado: 'Antes rentó un departamento durante dos años, pero el mes pasado compró una casa chica, así que ya no tiene que volverse a mudar.'
          }
        ]
      },
      {
        consigna: 'Contrasta las dos negaciones: «没 + V + 过» (sin experiencia en la vida) frente a «没 + V» sin «了» (no haber hecho algo hoy o estos días). No sueltes «过» en la primera ni agregues «了» en la segunda.',
        situacion: 'Platicas con un amigo sobre qué deporte o platillo nunca has intentado y qué dejaste de hacer esta semana.',
        molde: '我一直没___过___，而且___我也没___，因为___。',
        vocabulario: [
          { hanzi: '一直', pinyin: 'yìzhí', significado: 'todo el tiempo / hasta ahora' },
          { hanzi: '滑雪', pinyin: 'huáxuě', significado: 'esquiar' },
          { hanzi: '健身房', pinyin: 'jiànshēnfáng', significado: 'gimnasio' },
          { hanzi: '膝盖', pinyin: 'xīgài', significado: 'rodilla' },
          { hanzi: '四川菜', pinyin: 'Sìchuāncài', significado: 'comida de Sichuan' },
          { hanzi: '下班', pinyin: 'xiàbān', significado: 'salir del trabajo' }
        ],
        modelos: [
          {
            hanzi: '我一直没滑过雪，而且这几天我也没去健身房，因为膝盖有点儿疼。',
            pinyin: 'Wǒ yìzhí méi huá guo xuě, érqiě zhè jǐ tiān wǒ yě méi qù jiànshēnfáng, yīnwèi xīgài yǒudiǎnr téng.',
            significado: 'Hasta ahora nunca he esquiado, y además estos días tampoco he ido al gimnasio porque me duele un poco la rodilla.'
          },
          {
            hanzi: '我一直没做过四川菜，而且今天晚上我也没做饭，因为下班太晚了。',
            pinyin: 'Wǒ yìzhí méi zuò guo Sìchuāncài, érqiě jīntiān wǎnshang wǒ yě méi zuòfàn, yīnwèi xiàbān tài wǎn le.',
            significado: 'Nunca he preparado comida de Sichuan, y además hoy en la noche tampoco cociné porque salí muy tarde del trabajo.'
          }
        ]
      },
      {
        consigna: 'Marca el paso de cero experiencia a primera vez lograda combinando «从来没 + V + 过» con «终于 + V + 了». Mantén «过» en la parte negativa y cierra la acción cumplida con «了 + cantidad».',
        situacion: 'Celebras haber logrado por primera vez viajar solo en tren largo o redactar una carta completa en chino.',
        molde: '以前我从来没___过___，___我终于___了___，觉得___。',
        vocabulario: [
          { hanzi: '长途', pinyin: 'chángtú', significado: 'larga distancia' },
          { hanzi: '终于', pinyin: 'zhōngyú', significado: 'por fin / finalmente' },
          { hanzi: '买票', pinyin: 'mǎipiào', significado: 'comprar boleto' },
          { hanzi: '封', pinyin: 'fēng', significado: 'clasificador para cartas' },
          { hanzi: '其实', pinyin: 'qíshí', significado: 'en realidad' },
          { hanzi: '成就感', pinyin: 'chéngjiùgǎn', significado: 'sensación de logro' }
        ],
        modelos: [
          {
            hanzi: '以前我从来没一个人坐过长途火车，这次我终于自己买票坐了一次，觉得其实没那么难。',
            pinyin: 'Yǐqián wǒ cónglái méi yí gè rén zuò guo chángtú huǒchē, zhè cì wǒ zhōngyú zìjǐ mǎipiào zuò le yí cì, juéde qíshí méi nàme nán.',
            significado: 'Antes nunca había viajado solo en tren de larga distancia; esta vez por fin compré mi boleto y lo hice una vez, y sentí que en realidad no es tan difícil.'
          },
          {
            hanzi: '以前我从来没用中文写过长信，今天我终于给北京的朋友写了一封，心里特别有成就感。',
            pinyin: 'Yǐqián wǒ cónglái méi yòng Zhōngwén xiě guo cháng xìn, jīntiān wǒ zhōngyú gěi Běijīng de péngyou xiě le yì fēng, xīnlǐ tèbié yǒu chéngjiùgǎn.',
            significado: 'Antes nunca había escrito una carta larga en chino; hoy por fin le escribí una a mi amigo de Pekín y me dio una gran sensación de logro.'
          }
        ]
      }
    ]
  }
]);
