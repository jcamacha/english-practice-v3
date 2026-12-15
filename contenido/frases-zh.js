/*
 * Contenido · Frases de chino (actividad "frases-zh").
 * 40 frases completas repartidas en cinco funciones (8 de cada una):
 * pedir, disculparse, opinar, quedar y cerrar.
 * Formato campo por campo: ARQUITECTURA.md §5.2 y §5.5.
 */
App.contenido('frases-zh', [
  /* ==================== 1 · PEDIR (8) ==================== */
  {
    id: 'mafan-ni-bang-wo-yi-xia',
    texto: '麻烦你帮我一下',
    pinyin: 'Máfan nǐ bāng wǒ yíxià',
    significado: 'Disculpa la molestia, ¿me echas la mano un momento?',
    funcion: 'pedir',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro y muy cotidiano. Con mayores, jefes o desconocidos a quienes quieres tratar de usted cambia «你» (nǐ) por «您» (nín): «麻烦您帮我一下» (Máfan nín bāng wǒ yíxià).',
      situacion: 'Cuando necesitas ayuda rápida en el momento: sostener una puerta, mover algo pesado o resolver un trámite sencillo.',
      conQuienSi: 'Compañeros de escuela o trabajo, vecinos, personal de recepción, desconocidos en la calle.',
      conQuienNo: 'Con amigos de muchísima confianza para algo mínimo puede sonar ceremonioso; ahí basta un «帮我一下» (Bāng wǒ yíxià).'
    },
    porQue: 'En chino casi nunca se pide un favor empezando con «请» (qǐng, «por favor») entre conocidos porque suena a instrucción. En su lugar se usa «麻烦» («causar molestia»): reconoces de entrada que le quitas un momento al otro, y «一下» al final reduce el peso de la petición a algo breve.',
    descomposicion: [
      { hanzi: '麻烦', pinyin: 'máfan', significado: 'molestar / causar molestia' },
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú / a ti' },
      { hanzi: '帮', pinyin: 'bāng', significado: 'ayudar' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo / me' },
      { hanzi: '一下', pinyin: 'yíxià', significado: 'un momento (suaviza el verbo)' }
    ],
    contexto: [
      {
        titulo: 'En la entrada del edificio',
        lineas: [
          {
            quien: 'A',
            texto: '你好，我手里拿着两个箱子，[[麻烦你帮我一下]]，开一下门。',
            pinyin: 'Nǐ hǎo, wǒ shǒulǐ názhe liǎng gè xiāngzi, [[máfan nǐ bāng wǒ yíxià]], kāi yíxià mén.',
            significado: 'Hola, traigo dos cajas en las manos; disculpa la molestia, ¿me ayudas un momento a abrir la puerta?'
          },
          {
            quien: 'B',
            texto: '没问题，请进。',
            pinyin: 'Méi wèntí, qǐng jìn.',
            significado: 'Sin problema, adelante.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Una mesa del salón está muy pesada. Pídele a un compañero que te ayude un momento a moverla adentro del aula.',
        estructura: 'Objeto + 太重了，麻烦你帮我一下，+ acción concreta。',
        modelo: '这张桌子太重了，麻烦你帮我一下，一起搬到教室里吧。',
        modeloPinyin: 'Zhè zhāng zhuōzi tài zhòng le, máfan nǐ bāng wǒ yíxià, yìqǐ bān dào jiàoshì lǐ ba.',
        modeloSignificado: 'Esta mesa está muy pesada; ¿me echas la mano un momento para meterla juntos al salón?'
      }
    ],
    relacionados: ['fangbian-bang-wo-kan-yi-xia-ma', 'gei-nin-tian-mafan-le']
  },
  {
    id: 'neng-bu-neng-deng-wo-ji-fenzhong',
    texto: '能不能等我几分钟？',
    pinyin: 'Néng bù néng děng wǒ jǐ fēnzhōng?',
    significado: '¿Podrías esperarme unos minutos?',
    funcion: 'pedir',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro. En situaciones formales conviene anteponer una disculpa y usar trato respetuoso: «抱歉，您能不能稍等几分钟？».',
      situacion: 'Cuando la otra persona ya está lista para salir o empezar, pero te falta terminar un detalle rápido.',
      conQuienSi: 'Amigos, compañeros de clase, colegas de equipo, conductores de taxi o repartidores.',
      conQuienNo: 'En una junta formal con directivos o clientes que ya te están esperando; ahí avisa exactamente cuántos minutos tardas y discúlpate primero.'
    },
    porQue: 'La pregunta alternativa «能不能» (literalmente «¿puedes o no puedes?») no presiona como parece al traducirla palabra por palabra: en mandarín hablado es la manera estándar y amable de dejar abierta la opción del «no» sin usar «吗» al final.',
    descomposicion: [
      { hanzi: '能', pinyin: 'néng', significado: 'poder' },
      { hanzi: '不能', pinyin: 'bù néng', significado: 'no poder (forma la pregunta)' },
      { hanzi: '等', pinyin: 'děng', significado: 'esperar' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' },
      { hanzi: '几', pinyin: 'jǐ', significado: 'unos cuantos / algunos' },
      { hanzi: '分钟', pinyin: 'fēnzhōng', significado: 'minutos' }
    ],
    contexto: [
      {
        titulo: 'Antes de salir de los dormitorios',
        lineas: [
          {
            quien: 'A',
            texto: '我已经到宿舍楼下了，你好了吗？',
            pinyin: 'Wǒ yǐjīng dào sùshè lóuxià le, nǐ hǎo le ma?',
            significado: 'Ya estoy abajo del edificio de dormitorios, ¿ya estás listo?'
          },
          {
            quien: 'B',
            texto: '我在找雨伞，[[能不能等我几分钟]]？我马上就到。',
            pinyin: 'Wǒ zài zhǎo yǔsǎn, [[néng bù néng děng wǒ jǐ fēnzhōng]]? Wǒ mǎshàng jiù dào.',
            significado: 'Estoy buscando el paraguas, ¿podrías esperarme unos minutos? Ya bajo ahorita.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tus amigos ya se van a comer, pero la impresora todavía está sacando tu documento. Pídeles que te esperen unos minutos.',
        estructura: 'Motivo breve + ，能不能等我几分钟？',
        modelo: '打印机还在打印文件，能不能等我几分钟？',
        modeloPinyin: 'Dǎyìnjī hái zài dǎyìn wénjiàn, néng bù néng děng wǒ jǐ fēnzhōng?',
        modeloSignificado: 'La impresora todavía está imprimiendo el documento, ¿podrían esperarme unos minutos?'
      }
    ],
    relacionados: ['bu-haoyisi-rang-ni-jiudeng-le']
  },
  {
    id: 'neng-zai-shuo-yi-bian-ma',
    texto: '能再说一遍吗？',
    pinyin: 'Néng zài shuō yí biàn ma?',
    significado: '¿Podrías repetirlo una vez más?',
    funcion: 'pedir',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro. En contextos formales añade «请问» o «麻烦您»: «麻烦您能再说一遍吗？» (Máfan nín néng zài shuō yí biàn ma?).',
      situacion: 'Cuando no alcanzaste a oír un número, un nombre o una instrucción por ruido, mala señal o velocidad al hablar.',
      conQuienSi: 'Profesores, operadores telefónicos, empleados de mostrador, compañeros y amigos.',
      conQuienNo: 'Sola y en tono seco puede sonar brusca si no explicas antes por qué no escuchaste; acompáñala de «不好意思» o del motivo.'
    },
    porQue: 'Combina dos piezas clave del mandarín: «再» (zài) indica una repetición hacia el futuro —a diferencia de «又» (yòu), que mira al pasado—, y el clasificador «遍» (biàn) cuenta una acción completa de principio a fin, no solo un intento suelto como «次» (cì).',
    descomposicion: [
      { hanzi: '能', pinyin: 'néng', significado: 'poder' },
      { hanzi: '再', pinyin: 'zài', significado: 'otra vez / de nuevo (hacia adelante)' },
      { hanzi: '说', pinyin: 'shuō', significado: 'decir' },
      { hanzi: '一', pinyin: 'yí', significado: 'una' },
      { hanzi: '遍', pinyin: 'biàn', significado: 'vez completa (de principio a fin)' },
      { hanzi: '吗', pinyin: 'ma', significado: 'partícula de pregunta cerrada' }
    ],
    contexto: [
      {
        titulo: 'Llamada del repartidor de paquetería',
        lineas: [
          {
            quien: 'A',
            texto: '您的取件码是八零三六。',
            pinyin: 'Nín de qǔjiànmǎ shì bā líng sān liù.',
            significado: 'Su código para recoger el paquete es ocho, cero, tres, seis.'
          },
          {
            quien: 'B',
            texto: '信号不太好，[[能再说一遍吗]]？',
            pinyin: 'Xìnhào bú tài hǎo, [[néng zài shuō yí biàn ma]]?',
            significado: 'La señal no está muy buena, ¿podría repetirlo una vez más?'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Había mucho ruido afuera del salón y no escuchaste bien la dirección que dijo un compañero. Pídele que la repita.',
        estructura: 'Motivo por el que no oíste + ，能再说一遍吗？',
        modelo: '刚才外面太吵了，没听清楚，能再说一遍吗？',
        modeloPinyin: 'Gāngcái wàimiàn tài chǎo le, méi tīng qīngchu, néng zài shuō yí biàn ma?',
        modeloSignificado: 'Hace un momento había mucho ruido afuera y no escuché bien, ¿podrías repetirlo una vez más?'
      }
    ],
    relacionados: ['mafan-ni-bang-wo-yi-xia']
  },
  {
    id: 'fangbian-bang-wo-kan-yi-xia-ma',
    texto: '方便帮我看一下吗？',
    pinyin: 'Fāngbiàn bāng wǒ kàn yíxià ma?',
    significado: '¿Te queda bien echarle un ojo por mí? / ¿Tienes chance de revisarlo?',
    funcion: 'pedir',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro y cortés. Para un superior o profesor usa «您现在方便帮我看一下吗？»; en confianza total basta «帮我看一眼» (Bāng wǒ kàn yì yǎn, «échale un ojo»).',
      situacion: 'Cuando quieres que alguien revise un texto, un problema técnico o un documento, dándole salida fácil si está ocupado.',
      conQuienSi: 'Compañeros de trabajo, amigos nativos, tutores, técnicos o colegas de otra área.',
      conQuienNo: 'En urgencias reales donde necesitas acción inmediata, porque preguntar si «es conveniente» invita a posponerlo.'
    },
    porQue: 'En español «conveniente» suena frío o calculador, pero en chino «方便» (fāngbiàn) es la palabra clave de la cortesía cotidiana: pregunta si el momento no incomoda ni interrumpe al otro antes de pedirle el favor.',
    descomposicion: [
      { hanzi: '方便', pinyin: 'fāngbiàn', significado: 'venir bien / ser buen momento' },
      { hanzi: '帮', pinyin: 'bāng', significado: 'ayudar' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' },
      { hanzi: '看', pinyin: 'kàn', significado: 'ver / revisar' },
      { hanzi: '一下', pinyin: 'yíxià', significado: 'un momento / rápidamente' },
      { hanzi: '吗', pinyin: 'ma', significado: 'partícula interrogativa' }
    ],
    contexto: [
      {
        titulo: 'Revisando una carta de solicitud',
        lineas: [
          {
            quien: 'A',
            texto: '我写了一封求职信，你现在[[方便帮我看一下吗]]？',
            pinyin: 'Wǒ xiě le yì fēng qiúzhíxìn, nǐ xiànzài [[fāngbiàn bāng wǒ kàn yíxià ma]]?',
            significado: 'Escribí una carta para pedir trabajo, ¿tienes chance ahorita de revisarla un momento?'
          },
          {
            quien: 'B',
            texto: '方便，你发到我邮箱吧。',
            pinyin: 'Fāngbiàn, nǐ fā dào wǒ yóuxiāng ba.',
            significado: 'Claro, mándala a mi correo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu computadora se quedó sin sonido de repente antes de una exposición. Pregúntale a una compañera que sabe de soporte si tiene chance de revisarla.',
        estructura: 'Problema concreto + ，你方便帮我看一下吗？',
        modelo: '我的电脑突然没声音了，你方便帮我看一下吗？',
        modeloPinyin: 'Wǒ de diànnǎo tūrán méi shēngyīn le, nǐ fāngbiàn bāng wǒ kàn yíxià ma?',
        modeloSignificado: 'Mi computadora se quedó sin sonido de repente, ¿tienes chance de revisarla un momento?'
      }
    ],
    relacionados: ['mafan-ni-bang-wo-yi-xia', 'ni-shenme-shihou-fangbian']
  },
  {
    id: 'wo-xiang-xiang-nin-qingjiao-yi-ge-wenti',
    texto: '我想向您请教一个问题',
    pinyin: 'Wǒ xiǎng xiàng nín qǐngjiào yí gè wèntí',
    significado: 'Quisiera consultarle una duda',
    funcion: 'pedir',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal y respetuoso. En un registro coloquial entre pares se dice «我想问你一件事» (Wǒ xiǎng wèn nǐ yí jiàn shì) o «问你个问题».',
      situacion: 'Al acercarte o escribirle a un profesor, asesor de tesis o especialista para pedir orientación sobre un tema que domina.',
      conQuienSi: 'Profesores, jefes, ponentes en un congreso, colegas con mucha más experiencia.',
      conQuienNo: 'Entre amigos cercanos o para preguntar datos triviales como la hora o el precio de un café: suena exageradamente solemne.'
    },
    porQue: 'Decir «我问你一个问题» («te pregunto algo») a un superior suena a interrogatorio. El verbo «请教» une «请» (pedir con respeto) y «教» (enseñar): literalmente pides que el otro te instruya, reconociendo su experiencia.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '想', pinyin: 'xiǎng', significado: 'querer / desear' },
      { hanzi: '向', pinyin: 'xiàng', significado: 'hacia / a' },
      { hanzi: '您', pinyin: 'nín', significado: 'usted' },
      { hanzi: '请教', pinyin: 'qǐngjiào', significado: 'consultar / pedir orientación' },
      { hanzi: '一个', pinyin: 'yí gè', significado: 'uno / una' },
      { hanzi: '问题', pinyin: 'wèntí', significado: 'pregunta / duda' }
    ],
    contexto: [
      {
        titulo: 'En el cubículo de una profesora',
        lineas: [
          {
            quien: 'A',
            texto: '林老师，[[我想向您请教一个问题]]，关于毕业论文的题目。',
            pinyin: 'Lín lǎoshī, [[wǒ xiǎng xiàng nín qǐngjiào yí gè wèntí]], guānyú bìyè lùnwén de tímù.',
            significado: 'Profesora Lin, quisiera consultarle una duda sobre el tema de la tesis de licenciatura.'
          },
          {
            quien: 'B',
            texto: '请坐，你尽管说。',
            pinyin: 'Qǐng zuò, nǐ jǐnguǎn shuō.',
            significado: 'Toma asiento, dime con toda confianza.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Escríbele al coordinador Chen para consultarle cómo debes corregir un reporte técnico.',
        estructura: 'Apellido + 主任/老师，我想向您请教一个问题，+ la duda concreta？',
        modelo: '陈主任，我想向您请教一个问题，这份报告应该怎么修改？',
        modeloPinyin: 'Chén zhǔrèn, wǒ xiǎng xiàng nín qǐngjiào yí gè wèntí, zhè fèn bàogào yīnggāi zěnme xiūgǎi?',
        modeloSignificado: 'Coordinador Chen, quisiera consultarle una duda: ¿cómo debería corregir este reporte?'
      }
    ],
    relacionados: ['baoqian-darao-nin-yi-xia']
  },
  {
    id: 'shunbian-bang-wo-dai-yi-xia-ba',
    texto: '顺便帮我带一下吧',
    pinyin: 'Shùnbiàn bāng wǒ dài yíxià ba',
    significado: 'De paso tráeme el mío, ¿no?',
    funcion: 'pedir',
    registro: 'informal',
    nivel: 'HSK4',
    uso: {
      registro: 'Informal. Si necesitas pedir lo mismo con más cortesía en la oficina, usa «如果顺路的话，麻烦帮我带一下» (Rúguǒ shùnlù de huà, máfan bāng wǒ dài yíxià).',
      situacion: 'Cuando alguien ya va a salir a la tienda, a la cafetería o a recoger paquetes y aprovechas su vuelta para pedirle un encargo.',
      conQuienSi: 'Compañeros de departamento, amigos, colegas con los que almuerzas a diario, familiares.',
      conQuienNo: 'Si el encargo implica desviarse lejos o cargar mucho peso: ya no es «de paso» y usar «顺便» suena abusivo.'
    },
    porQue: '«顺便» significa literalmente «siguiendo la comodidad del camino»: aclara que no estás mandando al otro a hacer un viaje exclusivo para ti. La partícula final «吧» convierte el imperativo en una sugerencia amistosa.',
    descomposicion: [
      { hanzi: '顺便', pinyin: 'shùnbiàn', significado: 'de paso / aprovechando la vuelta' },
      { hanzi: '帮', pinyin: 'bāng', significado: 'ayudar' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' },
      { hanzi: '带', pinyin: 'dài', significado: 'traer / llevar encima' },
      { hanzi: '一下', pinyin: 'yíxià', significado: 'un momento (suavizador)' },
      { hanzi: '吧', pinyin: 'ba', significado: 'partícula que suaviza una petición' }
    ],
    contexto: [
      {
        titulo: 'Con tu compañero de departamento',
        lineas: [
          {
            quien: 'A',
            texto: '我下楼拿外卖，你有东西在门口吗？',
            pinyin: 'Wǒ xià lóu ná wàimài, nǐ yǒu dōngxi zài ménkǒu ma?',
            significado: 'Voy abajo por mi comida a domicilio, ¿tienes algo en la entrada?'
          },
          {
            quien: 'B',
            texto: '正好我也有一个快递到了，[[顺便帮我带一下吧]]。',
            pinyin: 'Zhènghǎo wǒ yě yǒu yí gè kuàidì dào le, [[shùnbiàn bāng wǒ dài yíxià ba]].',
            significado: 'Justo me llegó un paquete también, de paso tráemelo, ¿no?'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu amigo va al supermercado a comprar leche. Pídele que de paso te traiga una y dile que le transfieres el dinero.',
        estructura: 'Si vas a + lugar/acción + ，顺便帮我带一下吧，+ ofrecimiento de pago。',
        modelo: '你去超市买牛奶的话，顺便帮我带一下吧，我把钱转给你。',
        modeloPinyin: 'Nǐ qù chāoshì mǎi niúnǎi de huà, shùnbiàn bāng wǒ dài yíxià ba, wǒ bǎ qián zhuǎn gěi nǐ.',
        modeloSignificado: 'Si vas al súper a comprar leche, de paso tráeme una, ¿no? Ahorita te transfiero el dinero.'
      }
    ],
    relacionados: ['mafan-ni-bang-wo-yi-xia']
  },
  {
    id: 'zhe-jian-shi-jiu-baituo-ni-le',
    texto: '这件事就拜托你了',
    pinyin: 'Zhè jiàn shì jiù bàituō nǐ le',
    significado: 'Te encargo mucho este asunto / Lo dejo en tus manos',
    funcion: 'pedir',
    registro: 'neutro',
    nivel: 'HSK4',
    uso: {
      registro: 'Neutro a semiformal. Con alguien de mayor jerarquía cambia «你» por «您»: «这件事就拜托您了»; entre jóvenes en tono ligero a veces se dice solo «拜托啦» (Bàituō la).',
      situacion: 'Cuando delegas una responsabilidad importante o cierras una petición que el otro ya aceptó, expresando confianza y agradecimiento.',
      conQuienSi: 'Colegas, vecinos de confianza, compañeros de proyecto, amigos que te cubren en una ausencia.',
      conQuienNo: 'Antes de saber si la otra persona puede ayudarte: si aún no acepta, suena a que ya le endilgaste la tarea.'
    },
    porQue: 'Equivale muy de cerca al «te lo encargo mucho» de México. «拜托» combina un gesto antiguo de respeto («拜») con «托» («encomendar»), y el adverbio «就» cierra el trato: «entonces queda bajo tu cuidado».',
    descomposicion: [
      { hanzi: '这', pinyin: 'zhè', significado: 'este / esta' },
      { hanzi: '件', pinyin: 'jiàn', significado: 'clasificador de asuntos' },
      { hanzi: '事', pinyin: 'shì', significado: 'asunto / encargo' },
      { hanzi: '就', pinyin: 'jiù', significado: 'entonces / precisamente' },
      { hanzi: '拜托', pinyin: 'bàituō', significado: 'encargar / encomendar con cortesía' },
      { hanzi: '你', pinyin: 'nǐ', significado: 'a ti' },
      { hanzi: '了', pinyin: 'le', significado: 'marca la situación acordada' }
    ],
    contexto: [
      {
        titulo: 'Antes de salir de viaje de trabajo',
        lineas: [
          {
            quien: 'A',
            texto: '放心去出差吧，我每天晚上去你家喂猫。',
            pinyin: 'Fàngxīn qù chūchāi ba, wǒ měitiān wǎnshang qù nǐ jiā wèi māo.',
            significado: 'Vete tranquilo al viaje de trabajo, yo voy todas las noches a tu casa a darle de comer al gato.'
          },
          {
            quien: 'B',
            texto: '太感谢了，[[这件事就拜托你了]]。',
            pinyin: 'Tài gǎnxiè le, [[zhè jiàn shì jiù bàituō nǐ le]].',
            significado: 'Muchísimas gracias, te encargo mucho eso entonces.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Mañana tienes revisión médica temprano y una compañera aceptó recibir a los alumnos de nuevo ingreso por ti. Agradécele y encárgaselo.',
        estructura: 'Motivo de tu ausencia + ，encargo concreto + ，这件事就拜托你了。',
        modelo: '明天我得去医院检查，明早接待新同学，这件事就拜托你了。',
        modeloPinyin: 'Míngtiān wǒ děi qù yīyuàn jiǎnchá, míngzǎo jiēdài xīn tóngxué, zhè jiàn shì jiù bàituō nǐ le.',
        modeloSignificado: 'Mañana tengo que ir al hospital a una revisión; recibir temprano a los compañeros nuevos te lo encargo mucho.'
      }
    ],
    relacionados: ['gei-nin-tian-mafan-le']
  },
  {
    id: 'qing-tiqian-gaosu-wo-yi-sheng',
    texto: '请提前告诉我一声',
    pinyin: 'Qǐng tíqián gàosu wǒ yì shēng',
    significado: 'Por favor avísame con tiempo',
    funcion: 'pedir',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal a neutro, ideal por escrito o en acuerdos laborales. En charla informal entre amigos quita «请» y usa «跟我说一声»: «提前跟我说一声» (Tíqián gēn wǒ shuō yì shēng).',
      situacion: 'Para dejar claro que necesitas aviso previo si cambia una cita, el número de asistentes o una entrega.',
      conQuienSi: 'Clientes, arrendadores, compañeros de trabajo, organizadores de eventos, huéspedes.',
      conQuienNo: 'Después de que el cambio ya ocurrió sin aviso; ahí sonaría a regaño tardío.'
    },
    porQue: '«一声» significa literalmente «un sonido» o «una voz». Añadido tras verbos como «告诉» o «说», indica que no pides un informe largo, sino apenas un aviso breve —igual que decir en México «échame un grito» o «avísame aunque sea con un mensaje».',
    descomposicion: [
      { hanzi: '请', pinyin: 'qǐng', significado: 'por favor' },
      { hanzi: '提前', pinyin: 'tíqián', significado: 'con anticipación / por adelantado' },
      { hanzi: '告诉', pinyin: 'gàosu', significado: 'avisar / decir' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' },
      { hanzi: '一', pinyin: 'yì', significado: 'un' },
      { hanzi: '声', pinyin: 'shēng', significado: 'sonido / aviso breve' }
    ],
    contexto: [
      {
        titulo: 'Confirmando una sala de juntas',
        lineas: [
          {
            quien: 'A',
            texto: '会议室已经帮您预约好了，在三楼东侧。',
            pinyin: 'Huìyìshì yǐjīng bāng nín yùyuē hǎo le, zài sān lóu dōngcè.',
            significado: 'Ya quedó reservada la sala de juntas para usted, en el tercer piso del lado oriente.'
          },
          {
            quien: 'B',
            texto: '好的。如果需要调整，有什么规定吗？',
            pinyin: 'Hǎo de. Rúguǒ xūyào tiáozhěng, yǒu shénme guīdìng ma?',
            significado: 'Perfecto. Si hace falta algún ajuste, ¿hay alguna regla?'
          },
          {
            quien: 'A',
            texto: '如果要更改人数，[[请提前告诉我一声]]。',
            pinyin: 'Rúguǒ yào gēnggǎi rénshù, [[qǐng tíqián gàosu wǒ yì shēng]].',
            significado: 'Si va a cambiar el número de personas, por favor avíseme con tiempo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Vas a recoger a un profesor visitante en el aeropuerto. Pídele que te avise con tiempo si cambia el horario de su vuelo.',
        estructura: '如果 + condición + ，请提前告诉我一声，+ para qué。',
        modelo: '如果航班时间有变化，请提前告诉我一声，我好去机场接您。',
        modeloPinyin: 'Rúguǒ hángbān shíjiān yǒu biànhuà, qǐng tíqián gàosu wǒ yì shēng, wǒ hǎo qù jīchǎng jiē nín.',
        modeloSignificado: 'Si hay algún cambio en el horario del vuelo, por favor avíseme con tiempo para ir a recogerlo al aeropuerto.'
      }
    ],
    relacionados: ['zhuyi-anquan-dao-jia-gaosu-wo-yi-sheng', 'wo-gen-nin-queren-yi-xia-mingtian-de-shijian']
  },

  /* ==================== 2 · DISCULPARSE (8) ==================== */
  {
    id: 'bu-haoyisi-rang-ni-jiudeng-le',
    texto: '不好意思，让你久等了',
    pinyin: 'Bù hǎoyìsi, ràng nǐ jiǔděng le',
    significado: 'Perdón por hacerte esperar tanto',
    funcion: 'disculparse',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro. En citas formales o con clientes usa «非常抱歉，让您久等了» (Fēicháng bàoqiàn, ràng nín jiǔděng le).',
      situacion: 'Lo primero que dices al llegar tarde a una cita o al volver al mostrador después de tardarte.',
      conQuienSi: 'Amigos, compañeros, colegas, citas, entrevistadores (cambiando a «您»).',
      conQuienNo: 'Si llegaste una hora tarde y arruinaste un compromiso serio: ahí «不好意思» se queda corto y hace falta «非常抱歉» o «真对不起».'
    },
    porQue: 'En vez de centrarse en tu culpa («llegué tarde»), el chino pone el foco en lo que sufrió el otro: «让你久等了» significa literalmente «te hice esperar largo rato». Además, «不好意思» expresa pena ligera sin el dramatismo de «对不起».',
    descomposicion: [
      { hanzi: '不好意思', pinyin: 'bù hǎoyìsi', significado: 'qué pena / disculpa' },
      { hanzi: '让', pinyin: 'ràng', significado: 'hacer que / causar que' },
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú' },
      { hanzi: '久', pinyin: 'jiǔ', significado: 'mucho tiempo' },
      { hanzi: '等', pinyin: 'děng', significado: 'esperar' },
      { hanzi: '了', pinyin: 'le', significado: 'marca el hecho consumado' }
    ],
    contexto: [
      {
        titulo: 'Llegando a una casa de té',
        lineas: [
          {
            quien: 'A',
            texto: '[[不好意思，让你久等了]]，二环路今天特别堵。',
            pinyin: '[[Bù hǎoyìsi, ràng nǐ jiǔděng le]], Èrhuánlù jīntiān tèbié dǔ.',
            significado: 'Perdón por hacerte esperar tanto, hoy el Segundo Anillo estaba pesadísimo de tráfico.'
          },
          {
            quien: 'B',
            texto: '没事，我也刚坐下，刚点了一壶茶。',
            pinyin: 'Méi shì, wǒ yě gāng zuòxià, gāng diǎn le yì hú chá.',
            significado: 'No pasa nada, yo también me acabo de sentar y apenas pedí una tetera.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Saliste del supermercado diez minutos tarde porque había mucha fila en la caja y tu amigo te esperaba afuera. Discúlpate.',
        estructura: '不好意思，让你久等了，+ motivo breve。',
        modelo: '不好意思，让你久等了，刚才在收银台排队的人太多了。',
        modeloPinyin: 'Bù hǎoyìsi, ràng nǐ jiǔděng le, gāngcái zài shōuyíntái páiduì de rén tài duō le.',
        modeloSignificado: 'Perdón por hacerte esperar tanto, hace rato había demasiada gente formada en la caja.'
      }
    ],
    relacionados: ['neng-bu-neng-deng-wo-ji-fenzhong', 'wo-cai-kandao-shouji-bu-haoyisi']
  },
  {
    id: 'baoqian-darao-nin-yi-xia',
    texto: '抱歉，打扰您一下',
    pinyin: 'Bàoqiàn, dǎrǎo nín yíxià',
    significado: 'Disculpe que lo interrumpa un momento',
    funcion: 'disculparse',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal y educado. En ambientes más relajados o con desconocidos de tu edad se usa «不好意思，打扰一下» (Bù hǎoyìsi, dǎrǎo yíxià).',
      situacion: 'Al tocar la puerta de una oficina, interrumpir a alguien concentrado o abordar a una persona mayor para preguntar algo.',
      conQuienSi: 'Jefes, profesores, personal administrativo, adultos mayores, desconocidos en lugares silenciosos.',
      conQuienNo: 'Con tu mejor amigo o tus hermanos en casa: «抱歉» y «您» suenan distantes y fríos en familia.'
    },
    porQue: '«抱歉» significa literalmente «guardar pesar en el pecho» y pertenece a un registro más cuidado que «不好意思». Combinado con «打扰» («perturbar la tranquilidad») y «一下», pide permiso antes de tomar la palabra.',
    descomposicion: [
      { hanzi: '抱歉', pinyin: 'bàoqiàn', significado: 'disculpe / lo lamento' },
      { hanzi: '打扰', pinyin: 'dǎrǎo', significado: 'interrumpir / molestar' },
      { hanzi: '您', pinyin: 'nín', significado: 'usted' },
      { hanzi: '一下', pinyin: 'yíxià', significado: 'un momento' }
    ],
    contexto: [
      {
        titulo: 'Entrando a la coordinación académica',
        lineas: [
          {
            quien: 'A',
            texto: '王主任，[[抱歉，打扰您一下]]，这份申请表需要您签字。',
            pinyin: 'Wáng zhǔrèn, [[bàoqiàn, dǎrǎo nín yíxià]], zhè fèn shēnqǐngbiǎo xūyào nín qiānzì.',
            significado: 'Coordinadora Wang, disculpe que la interrumpa un momento; este formato de solicitud necesita su firma.'
          },
          {
            quien: 'B',
            texto: '递给我吧，我现在就签。',
            pinyin: 'Dì gěi wǒ ba, wǒ xiànzài jiù qiān.',
            significado: 'Pásamelo, ahorita mismo lo firmo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'En el autobús necesitas preguntarle a un señor mayor en qué parada debes bajar para ir al museo de ciencias.',
        estructura: '抱歉，打扰您一下，请问 + tu pregunta？',
        modelo: '抱歉，打扰您一下，请问去科技馆应该在哪一站下车？',
        modeloPinyin: 'Bàoqiàn, dǎrǎo nín yíxià, qǐngwèn qù kējìguǎn yīnggāi zài nǎ yí zhàn xiàchē?',
        modeloSignificado: 'Disculpe que lo interrumpa un momento, ¿en qué parada debo bajar para ir al museo de ciencia y tecnología?'
      }
    ],
    relacionados: ['na-wo-jiu-bu-darao-nin-le', 'wo-xiang-xiang-nin-qingjiao-yi-ge-wenti']
  },
  {
    id: 'zhen-baoqian-wo-ba-shijian-jicuo-le',
    texto: '真抱歉，我把时间记错了',
    pinyin: 'Zhēn bàoqiàn, wǒ bǎ shíjiān jìcuò le',
    significado: 'Qué pena, anoté mal la hora / confundí el horario',
    funcion: 'disculparse',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro a formal. Entre amigos cercanos suele cambiarse «真抱歉» por «真不好意思» o «哎呀，我把时间搞错了».',
      situacion: 'Cuando llegas a destiempo a una cita, clase o llamada porque confundiste la hora o el día.',
      conQuienSi: 'Instructores, médicos, colegas, compañeros de estudio, anfitriones.',
      conQuienNo: 'Si en realidad solo te quedaste dormido y el otro sabe que no fue confusión de horario; ahí es mejor reconocerlo sin rodeos.'
    },
    porQue: 'Usa dos recursos muy productivos: la estructura con «把» coloca el objeto («时间», la hora) antes del verbo para mostrar qué alteraste, y el complemento «错» pegado a «记» («recordar») expresa en una sola palabra «recordar de forma equivocada».',
    descomposicion: [
      { hanzi: '真', pinyin: 'zhēn', significado: 'de verdad / qué' },
      { hanzi: '抱歉', pinyin: 'bàoqiàn', significado: 'apenas / lo siento' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '把', pinyin: 'bǎ', significado: 'marca el objeto afectado' },
      { hanzi: '时间', pinyin: 'shíjiān', significado: 'hora / horario' },
      { hanzi: '记错', pinyin: 'jìcuò', significado: 'recordar o anotar mal' },
      { hanzi: '了', pinyin: 'le', significado: 'marca el cambio o hecho ocurrido' }
    ],
    contexto: [
      {
        titulo: 'En la recepción del gimnasio',
        lineas: [
          {
            quien: 'A',
            texto: '今天的体验课四点就开始了，现在已经快结束了。',
            pinyin: 'Jīntiān de tǐyànkè sì diǎn jiù kāishǐ le, xiànzài yǐjīng kuài jiéshù le.',
            significado: 'La clase de prueba de hoy empezó desde las cuatro; ahorita ya casi termina.'
          },
          {
            quien: 'B',
            texto: '[[真抱歉，我把时间记错了]]，还以为是五点开始呢。',
            pinyin: '[[Zhēn bàoqiàn, wǒ bǎ shíjiān jìcuò le]], hái yǐwéi shì wǔ diǎn kāishǐ ne.',
            significado: 'Qué pena, confundí la hora; juraba que empezaba a las cinco.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Confundiste la hora de una asesoría y la perdiste. Discúlpate y pregunta si pueden reagendar para el próximo martes a la misma hora.',
        estructura: '真抱歉，我把时间记错了，我们能不能改约 + nueva fecha？',
        modelo: '真抱歉，我把时间记错了，我们能不能改约下周二的同一时间？',
        modeloPinyin: 'Zhēn bàoqiàn, wǒ bǎ shíjiān jìcuò le, wǒmen néng bù néng gǎiyuē xià zhōu\'èr de tóngyī shíjiān?',
        modeloSignificado: 'Qué pena, confundí el horario; ¿podríamos reagendar para el próximo martes a la misma hora?'
      }
    ],
    relacionados: ['shijian-gai-dao-mingtian-keyi-ma']
  },
  {
    id: 'wo-cai-kandao-shouji-bu-haoyisi',
    texto: '我才看到手机，不好意思',
    pinyin: 'Wǒ cái kàndào shǒujī, bù hǎoyìsi',
    significado: 'Apenas vi el celular, perdón',
    funcion: 'disculparse',
    registro: 'informal',
    nivel: 'HSK2',
    uso: {
      registro: 'Informal a neutro, muy común en mensajes de texto y notas de voz. En el trabajo con un cliente conviene algo más formal: «抱歉回复晚了，刚才在开会» («Disculpe la demora al responder, estaba en junta»).',
      situacion: 'Cuando contestas tarde llamadas perdidas o mensajes porque tenías el teléfono guardado o en silencio.',
      conQuienSi: 'Familiares, amigos, pareja, compañeros de escuela o de oficina.',
      conQuienNo: 'Si pasaron tres días: nadie tarda tres días en mirar el celular y sonará a pretexto poco creíble.'
    },
    porQue: 'El adverbio «才» (cái) antes del verbo indica que algo ocurrió más tarde de lo debido («apenas hasta ahorita»), a diferencia de «就» (jiù), que indica prontitud. Poner «不好意思» al final imita el ritmo natural de una respuesta rápida al desbloquear el teléfono.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '才', pinyin: 'cái', significado: 'apenas / hasta este momento' },
      { hanzi: '看到', pinyin: 'kàndào', significado: 'alcanzar a ver' },
      { hanzi: '手机', pinyin: 'shǒujī', significado: 'celular' },
      { hanzi: '不好意思', pinyin: 'bù hǎoyìsi', significado: 'perdón / qué pena' }
    ],
    contexto: [
      {
        titulo: 'Saliendo de una práctica de química',
        lineas: [
          {
            quien: 'A',
            texto: '我给你打了三个电话，怎么一直没人接？',
            pinyin: 'Wǒ gěi nǐ dǎ le sān gè diànhuà, zěnme yìzhí méi rén jiē?',
            significado: 'Te marqué tres veces, ¿por qué nadie contestaba?'
          },
          {
            quien: 'B',
            texto: '刚才在实验室做实验，[[我才看到手机，不好意思]]。',
            pinyin: 'Gāngcái zài shíyànshì zuò shíyàn, [[wǒ cái kàndào shǒujī, bù hǎoyìsi]].',
            significado: 'Hace rato estaba en el laboratorio haciendo una práctica; apenas vi el celular, perdón.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Acabas de bajar del avión, prendiste los datos y viste varios mensajes preocupados de tu mamá. Respóndele.',
        estructura: 'Qué acabas de hacer + ，我才看到手机，不好意思，+ frase tranquilizadora。',
        modelo: '刚下飞机打开网络，我才看到手机，不好意思，让你担心了。',
        modeloPinyin: 'Gāng xià fēijī dǎkāi wǎngluò, wǒ cái kàndào shǒujī, bù hǎoyìsi, ràng nǐ dānxīn le.',
        modeloSignificado: 'Acabo de bajar del avión y conectar la red; apenas vi el celular, perdón por preocuparte.'
      }
    ],
    relacionados: ['bu-haoyisi-rang-ni-jiudeng-le']
  },
  {
    id: 'wo-de-cuo-xiaci-yiding-zhuyi',
    texto: '我的错，下次一定注意',
    pinyin: 'Wǒ de cuò, xià cì yídìng zhùyì',
    significado: 'Fue mi error, para la próxima me fijo bien',
    funcion: 'disculparse',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal y directo. Frente a un jefe o en un correo formal cámbialo por «这次是我的失误，以后一定多加注意» («Esta vez fue un descuido mío, en adelante pondré mucha más atención»).',
      situacion: 'Para asumir sin pretextos un descuido práctico en equipo o en casa y cortar la discusión con compromiso de mejora.',
      conQuienSi: 'Compañeros de equipo, roomies, amigos, colegas de tu mismo nivel.',
      conQuienNo: 'En errores graves con consecuencias económicas o académicas serias, donde «我的错» («mala mía») suena demasiado ligero.'
    },
    porQue: 'En la cultura laboral y estudiantil china se valora mucho aceptar el fallo sin dar largas excusas y prometer cuidado futuro («下次一定注意»). Es el equivalente natural de «mala mía, no vuelve a pasar».',
    descomposicion: [
      { hanzi: '我的', pinyin: 'wǒ de', significado: 'mío / mi' },
      { hanzi: '错', pinyin: 'cuò', significado: 'error / falta' },
      { hanzi: '下', pinyin: 'xià', significado: 'próxima / siguiente' },
      { hanzi: '次', pinyin: 'cì', significado: 'vez' },
      { hanzi: '一定', pinyin: 'yídìng', significado: 'sin falta / seguro' },
      { hanzi: '注意', pinyin: 'zhùyì', significado: 'poner atención / tener cuidado' }
    ],
    contexto: [
      {
        titulo: 'Editando una hoja de cálculo compartida',
        lineas: [
          {
            quien: 'A',
            texto: '共享表格里第三列的数据怎么不见了？',
            pinyin: 'Gòngxiǎng biǎogé lǐ dì-sān liè de shùjù zěnme bújiàn le?',
            significado: '¿Por qué desaparecieron los datos de la tercera columna en la tabla compartida?'
          },
          {
            quien: 'B',
            texto: '是我刚才不小心删掉了。[[我的错，下次一定注意]]，我马上恢复。',
            pinyin: 'Shì wǒ gāngcái bù xiǎoxīn shāndiào le. [[Wǒ de cuò, xià cì yídìng zhùyì]], wǒ mǎshàng huīfù.',
            significado: 'La borré yo hace rato sin querer. Fue mi error, para la próxima me fijo bien; ahorita mismo la restauro.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Saliste con prisa del departamento y olvidaste apagar el aire acondicionado. Admite el descuido ante tu compañero de cuarto.',
        estructura: 'Qué olvidaste + ，我的错，下次一定注意。',
        modelo: '出门太急忘了关空调，我的错，下次一定注意。',
        modeloPinyin: 'Chūmén tài jí wàng le guān kōngtiáo, wǒ de cuò, xià cì yídìng zhùyì.',
        modeloSignificado: 'Salí con mucha prisa y olvidé apagar el aire acondicionado; fue mi error, para la próxima me fijo bien.'
      }
    ],
    relacionados: ['ni-bie-shengqi-wo-bu-shi-guyi-de']
  },
  {
    id: 'gei-nin-tian-mafan-le',
    texto: '给您添麻烦了',
    pinyin: 'Gěi nín tiān máfan le',
    significado: 'Disculpe las molestias que le causé',
    funcion: 'disculparse',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal y muy cortés. Con personas de tu edad o vecinos cercanos basta cambiar «您» por «你»: «给你添麻烦了» (Gěi nǐ tiān máfan le).',
      situacion: 'Cuando alguien tuvo que hacer un esfuerzo extra, desplazarse o resolver un contratiempo provocado por ti.',
      conQuienSi: 'Caseros, anfitriones, médicos, personal de hotel, suegros, profesores o colegas de otra área.',
      conQuienNo: 'Cuando nadie hizo nada especial por ti o apenas saludaste; usada sin motivo suena exagerada.'
    },
    porQue: 'Combina disculpa y agradecimiento en una sola fórmula. «添» significa «añadir»: reconoces que la otra persona ya tenía sus ocupaciones y tú le sumaste trabajo extra. Decir «对不起» en esa situación sonaría a que cometiste una falta moral, mientras que «给您添麻烦了» valora su ayuda.',
    descomposicion: [
      { hanzi: '给', pinyin: 'gěi', significado: 'a / para' },
      { hanzi: '您', pinyin: 'nín', significado: 'usted' },
      { hanzi: '添', pinyin: 'tiān', significado: 'añadir / sumar' },
      { hanzi: '麻烦', pinyin: 'máfan', significado: 'molestia / trabajo extra' },
      { hanzi: '了', pinyin: 'le', significado: 'marca la situación producida' }
    ],
    contexto: [
      {
        titulo: 'Dejaste las llaves adentro en domingo',
        lineas: [
          {
            quien: 'A',
            texto: '备用钥匙给你送来了，以后出门记得检查一下背包。',
            pinyin: 'Bèiyòng yàoshi gěi nǐ sòng lái le, yǐhòu chūmén jìde jiǎnchá yíxià bēibāo.',
            significado: 'Ya te traje la llave de repuesto; para la otra acuérdate de revisar tu mochila al salir.'
          },
          {
            quien: 'B',
            texto: '周日还让您专门跑一趟，真是[[给您添麻烦了]]。',
            pinyin: 'Zhōurì hái ràng nín zhuānmén pǎo yí tàng, zhēn shì [[gěi nín tiān máfan le]].',
            significado: 'Hacerlo darse una vuelta especial en domingo... de verdad disculpe las molestias que le causé.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'La asistente de un congreso te ayudó tarde por la noche a cambiar tu boleto de avión. Agradécele disculpándote por la molestia.',
        estructura: 'Circunstancia + 还请您帮忙 + acción + ，给您添麻烦了。',
        modelo: '这么晚还请您帮忙改机票，给您添麻烦了。',
        modeloPinyin: 'Zhème wǎn hái qǐng nín bāngmáng gǎi jīpiào, gěi nín tiān máfan le.',
        modeloSignificado: 'Pedirle todavía tan noche que me ayudara a cambiar el boleto de avión... disculpe las molestias que le causé.'
      }
    ],
    relacionados: ['mafan-ni-bang-wo-yi-xia', 'zhe-jian-shi-jiu-baituo-ni-le']
  },
  {
    id: 'feichang-baoqian-wo-jintian-linshi-you-shi',
    texto: '非常抱歉，我今天临时有事',
    pinyin: 'Fēicháng bàoqiàn, wǒ jīntiān línshí yǒu shì',
    significado: 'Lo siento muchísimo, hoy me surgió un imprevisto',
    funcion: 'disculparse',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal a neutro. Con amigos cercanos se suaviza a «不好意思啊，我今天临时有点事» (Bù hǎoyìsi a, wǒ jīntiān línshí yǒudiǎn shì).',
      situacion: 'Para cancelar un compromiso el mismo día por una urgencia laboral, médica o familiar que no estaba prevista.',
      conQuienSi: 'Profesores, clientes, exalumnos, colegas, organizadores de una actividad.',
      conQuienNo: 'Sin añadir una breve explicación o una propuesta para reagendar; dejar «临时有事» a secas puede sonar a excusa vacía.'
    },
    porQue: '«临时» significa «justo al llegar el momento», es decir, de último minuto. En chino «临时有事» es la expresión idiomática exacta para «me salió un imprevisto», sin tener que dar detalles íntimos si no corresponde.',
    descomposicion: [
      { hanzi: '非常', pinyin: 'fēicháng', significado: 'sumamente / muchísimo' },
      { hanzi: '抱歉', pinyin: 'bàoqiàn', significado: 'lamentarlo / disculparse' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '今天', pinyin: 'jīntiān', significado: 'hoy' },
      { hanzi: '临时', pinyin: 'línshí', significado: 'de último momento / imprevisto' },
      { hanzi: '有', pinyin: 'yǒu', significado: 'tener / surgir' },
      { hanzi: '事', pinyin: 'shì', significado: 'asunto' }
    ],
    contexto: [
      {
        titulo: 'Cancelando una charla con un exalumno',
        lineas: [
          {
            quien: 'A',
            texto: '张学长，[[非常抱歉，我今天临时有事]]，公司突然通知开会，下午不能去见您了。',
            pinyin: 'Zhāng xuézhǎng, [[fēicháng bàoqiàn, wǒ jīntiān línshí yǒu shì]], gōngsī tūrán tōngzhī kāihuì, xiàwǔ bù néng qù jiàn nín le.',
            significado: 'Estimado Zhang, lo siento muchísimo, hoy me surgió un imprevisto: en la empresa avisaron de repente de una junta y en la tarde no podré ir a verlo.'
          },
          {
            quien: 'B',
            texto: '没关系，工作要紧，我们下周再约。',
            pinyin: 'Méi guānxi, gōngzuò yàojǐn, wǒmen xià zhōu zài yuē.',
            significado: 'No te preocupes, el trabajo es primero; nos ponemos de acuerdo la próxima semana.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tienes que acompañar a un familiar al hospital y no podrás asistir a la conferencia de esta noche. Escríbele al organizador para disculparte.',
        estructura: '非常抱歉，我今天临时有事，+ motivo breve + ，+ evento al que no podrás asistir。',
        modelo: '非常抱歉，我今天临时有事，得陪家人去医院，今晚的讲座不能参加了。',
        modeloPinyin: 'Fēicháng bàoqiàn, wǒ jīntiān línshí yǒu shì, děi péi jiārén qù yīyuàn, jīnwǎn de jiǎngzuò bù néng cānjiā le.',
        modeloSignificado: 'Lo siento muchísimo, hoy me surgió un imprevisto: tengo que acompañar a un familiar al hospital y no podré asistir a la conferencia de esta noche.'
      }
    ],
    relacionados: ['women-gaitian-zai-yue-ba']
  },
  {
    id: 'ni-bie-shengqi-wo-bu-shi-guyi-de',
    texto: '你别生气，我不是故意的',
    pinyin: 'Nǐ bié shēngqì, wǒ bú shì gùyì de',
    significado: 'No te enojes, no lo hice a propósito',
    funcion: 'disculparse',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal y cercano. En un entorno profesional nunca pidas «no se enoje»; usa «实在抱歉，刚才纯属无意» («Una disculpa sincera, fue totalmente sin intención»).',
      situacion: 'Cuando provocas un accidente menor o haces una broma que cayó mal y quieres calmar a alguien de confianza de inmediato.',
      conQuienSi: 'Amigos cercanos, pareja, hermanos, compañeros de cuarto o de banca.',
      conQuienNo: 'Con profesores, jefes o desconocidos: decirle a un extraño «你别生气» suele enojarlo más.'
    },
    porQue: '«生气» significa literalmente «generar aire o vapor interno», la imagen china del enojo. La segunda mitad usa la construcción «不是…的» para aclarar la intención detrás de un acto que ya ocurrió: el accidente sí pasó, pero no fue adrede («故意»).',
    descomposicion: [
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú' },
      { hanzi: '别', pinyin: 'bié', significado: 'no (imperativo negativo)' },
      { hanzi: '生气', pinyin: 'shēngqì', significado: 'enojarse' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '不是', pinyin: 'bú shì', significado: 'no fue que' },
      { hanzi: '故意', pinyin: 'gùyì', significado: 'a propósito / adrede' },
      { hanzi: '的', pinyin: 'de', significado: 'cierra el énfasis sobre el modo' }
    ],
    contexto: [
      {
        titulo: 'Accidente en la mesa de estudio',
        lineas: [
          {
            quien: 'A',
            texto: '哎呀，我的茶杯被你的书包碰倒了，笔记本都湿了！',
            pinyin: 'Āiyā, wǒ de chábēi bèi nǐ de shūbāo pèngdǎo le, bǐjìběn dōu shī le!',
            significado: '¡Híjole, tu mochila tiró mi taza de té y ya se mojó todo mi cuaderno!'
          },
          {
            quien: 'B',
            texto: '[[你别生气，我不是故意的]]，我快拿纸巾帮你擦干净。',
            pinyin: '[[Nǐ bié shēngqì, wǒ bú shì gùyì de]], wǒ kuài ná zhǐjīn bāng nǐ cā gānjìng.',
            significado: 'No te enojes, no lo hice a propósito; deja saco pañuelos rápido para ayudarte a secarlo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Hiciste una broma pesada hace un momento y notaste que tu amigo se quedó serio. Discúlpate aclarando que no fue con mala intención.',
        estructura: 'Reconocer qué hiciste + ，你别生气，我不是故意的。',
        modelo: '刚才开玩笑说得太过了，你别生气，我不是故意的。',
        modeloPinyin: 'Gāngcái kāi wánxiào shuō de tài guò le, nǐ bié shēngqì, wǒ bú shì gùyì de.',
        modeloSignificado: 'Hace rato me pasé con la broma; no te enojes, no lo dije con mala intención.'
      }
    ],
    relacionados: ['wo-de-cuo-xiaci-yiding-zhuyi']
  },

  /* ==================== 3 · OPINAR (8) ==================== */
  {
    id: 'ni-juede-zheyang-zuo-xing-bu-xing',
    texto: '你觉得这样做行不行？',
    pinyin: 'Nǐ juéde zhèyàng zuò xíng bù xíng?',
    significado: '¿Cómo ves si lo hacemos así? / ¿Crees que funcione hacerlo de esta manera?',
    funcion: 'opinar',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro y práctico. En una presentación formal ante supervisores cambia «行不行» por «是否可行»: «您看这样做是否可行？».',
      situacion: 'Después de proponer una solución concreta en un trabajo o proyecto, para pedir el visto bueno de los demás.',
      conQuienSi: 'Compañeros de taller, colegas de oficina, amigos organizando un viaje, pareja.',
      conQuienNo: 'Cuando preguntas por gustos estéticos (una película o un platillo): «行不行» evalúa si un plan sirve o es viable, no si algo es bonito.'
    },
    porQue: 'Mientras «好不好» pregunta si algo agrada, «行不行» (de «行», xíng, «caminar / funcionar») pregunta si una propuesta realmente marcha en la práctica. Equivale al «¿cómo ves, jala o no?» cuando resuelves algo en equipo.',
    descomposicion: [
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú' },
      { hanzi: '觉得', pinyin: 'juéde', significado: 'opinar / parecerte' },
      { hanzi: '这样', pinyin: 'zhèyàng', significado: 'así / de esta manera' },
      { hanzi: '做', pinyin: 'zuò', significado: 'hacer' },
      { hanzi: '行', pinyin: 'xíng', significado: 'funcionar / estar bien' },
      { hanzi: '不行', pinyin: 'bù xíng', significado: 'no funcionar (cierra la pregunta)' }
    ],
    contexto: [
      {
        titulo: 'Armando una maqueta de arquitectura',
        lineas: [
          {
            quien: 'A',
            texto: '纸板太软了，我们换成硬木板做底座，[[你觉得这样做行不行]]？',
            pinyin: 'Zhǐbǎn tài ruǎn le, wǒmen huànchéng yìng mùbǎn zuò dǐzuò, [[nǐ juéde zhèyàng zuò xíng bù xíng]]?',
            significado: 'El cartón está muy blando; si lo cambiamos por madera dura para la base, ¿crees que funcione hacerlo así?'
          },
          {
            quien: 'B',
            texto: '行，硬木板更稳，我去工具房找一下。',
            pinyin: 'Xíng, yìng mùbǎn gèng wěn, wǒ qù gōngjùfáng zhǎo yíxià.',
            significado: 'Va, la madera dura queda más firme; voy al cuarto de herramientas a buscar una.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Propón a tu equipo mandar primero la encuesta al grupo de chat para juntar opiniones y pregúntales cómo ven la idea.',
        estructura: '我们先把 + objeto + acción + ，你觉得这样做行不行？',
        modelo: '我们先把调查问卷发到群里收集意见，你觉得这样做行不行？',
        modeloPinyin: 'Wǒmen xiān bǎ diàochá wènjuàn fā dào qúnlǐ shōují yìjiàn, nǐ juéde zhèyàng zuò xíng bù xíng?',
        modeloSignificado: 'Si mandamos primero el cuestionario al grupo para juntar opiniones, ¿cómo ves que lo hagamos así?'
      }
    ],
    relacionados: ['wo-geren-juede-bu-tai-heshi']
  },
  {
    id: 'shuo-shihua-wo-ye-zheme-juede',
    texto: '说实话，我也这么觉得',
    pinyin: 'Shuō shíhuà, wǒ yě zhème juéde',
    significado: 'La verdad, yo también pienso lo mismo',
    funcion: 'opinar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal a neutro. En una junta formal evita «说实话» y usa «我完全同意您的看法» (Wǒ wánquán tóngyì nín de kànfǎ).',
      situacion: 'Cuando alguien se anima a decir una crítica sincera o una impresión honesta y tú estabas pensando exactamente igual.',
      conQuienSi: 'Amigos, compañeros de clase, colegas en charla de pasillo, familiares.',
      conQuienNo: 'En textos académicos o actas formales, donde «la verdad» suena coloquial.'
    },
    porQue: '«说实话» («hablando con palabras sinceras») crea complicidad inmediata, igual que «la verdad» o «siendo honestos». Después, «这么觉得» («sentirlo así») evita repetir toda la oración anterior.',
    descomposicion: [
      { hanzi: '说', pinyin: 'shuō', significado: 'decir / hablar' },
      { hanzi: '实话', pinyin: 'shíhuà', significado: 'la verdad / palabras sinceras' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '也', pinyin: 'yě', significado: 'también' },
      { hanzi: '这么', pinyin: 'zhème', significado: 'así / de este modo' },
      { hanzi: '觉得', pinyin: 'juéde', significado: 'pensar / sentir' }
    ],
    contexto: [
      {
        titulo: 'Saliendo de una exposición en el museo',
        lineas: [
          {
            quien: 'A',
            texto: '最后一个展厅的灯光太暗了，说明牌上的字都看不清。',
            pinyin: 'Zuìhòu yí gè zhǎntīng de dēngguāng tài àn le, shuōmíngpái shàng de zì dōu kàn bù qīng.',
            significado: 'La iluminación de la última sala estaba oscurísima, ni se alcanzaban a leer las fichas.'
          },
          {
            quien: 'B',
            texto: '[[说实话，我也这么觉得]]，第一部分的布置清楚多了。',
            pinyin: '[[Shuō shíhuà, wǒ yě zhème juéde]], dì-yī bùfen de bùzhì qīngchu duō le.',
            significado: 'La verdad, yo también pienso lo mismo; el montaje de la primera parte estaba mucho más claro.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo comenta que un restaurante famoso está muy caro para lo poco que sirven. Coincide con él y añade ese detalle.',
        estructura: '说实话，我也这么觉得，+ tu observación concreta。',
        modelo: '说实话，我也这么觉得，那家餐厅价格很贵，但菜量太少了。',
        modeloPinyin: 'Shuō shíhuà, wǒ yě zhème juéde, nà jiā cāntīng jiàgé hěn guì, dàn càiliàng tài shǎo le.',
        modeloSignificado: 'La verdad, yo también pienso lo mismo: ese restaurante es muy caro, pero las porciones son pequeñísimas.'
      }
    ],
    relacionados: ['wo-wanquan-tongyi-ni-de-kanfa']
  },
  {
    id: 'zhe-jian-shi-hai-zhen-bu-hao-shuo',
    texto: '这件事还真不好说',
    pinyin: 'Zhè jiàn shì hái zhēn bù hǎo shuō',
    significado: 'Eso sí está difícil de asegurar / Todavía no se sabe',
    funcion: 'opinar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal a neutro. En un reporte profesional exprésalo como «目前还很难确定» (Mùqián hái hěn nán quèdìng, «Por ahora aún es difícil determinarlo»).',
      situacion: 'Cuando te piden pronosticar algo que depende de variables fuera de tu control y prefieres no comprometerte.',
      conQuienSi: 'Colegas, amigos, compañeros de laboratorio, familiares.',
      conQuienNo: 'Si tú eres el responsable directo de entregar el dato: ahí suena a evasiva.'
    },
    porQue: 'Traducir «不好说» como «no es bueno decirlo» engaña. En chino, «好» delante de un verbo suele significar «fácil de»: «好找» es «fácil de encontrar» y «不好说» es «difícil de afirmar con certeza». «还真» le añade el matiz conversacional de «la verdad sí que...».',
    descomposicion: [
      { hanzi: '这', pinyin: 'zhè', significado: 'este / esta' },
      { hanzi: '件', pinyin: 'jiàn', significado: 'clasificador de asuntos' },
      { hanzi: '事', pinyin: 'shì', significado: 'asunto' },
      { hanzi: '还', pinyin: 'hái', significado: 'incluso / sí que' },
      { hanzi: '真', pinyin: 'zhēn', significado: 'de verdad' },
      { hanzi: '不好', pinyin: 'bù hǎo', significado: 'difícil de' },
      { hanzi: '说', pinyin: 'shuō', significado: 'decir / asegurar' }
    ],
    contexto: [
      {
        titulo: 'Plática en el comedor de la oficina',
        lineas: [
          {
            quien: 'A',
            texto: '听说公司明年要在南方开新分店，你觉得能成吗？',
            pinyin: 'Tīngshuō gōngsī míngnián yào zài nánfāng kāi xīn fēndiàn, nǐ juéde néng chéng ma?',
            significado: 'Oí que la empresa quiere abrir una sucursal nueva en el sur el año que entra, ¿crees que se arme?'
          },
          {
            quien: 'B',
            texto: '[[这件事还真不好说]]，还得看今年第四季度的预算。',
            pinyin: '[[Zhè jiàn shì hái zhēn bù hǎo shuō]], hái děi kàn jīnnián dì-sì jìdù de yùsuàn.',
            significado: 'Eso sí está difícil de asegurar; todavía falta ver el presupuesto del cuarto trimestre de este año.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Te preguntan qué lado ganará la final de un torneo universitario. Responde que está difícil saberlo porque ambos tienen muy buen nivel.',
        estructura: 'Pregunta o tema + ，这件事还真不好说，+ razón por la que está parejo。',
        modelo: '决赛哪一边能赢，这件事还真不好说，两边水平都很高。',
        modeloPinyin: 'Juésài nǎ yì biān néng yíng, zhè jiàn shì hái zhēn bù hǎo shuō, liǎng biān shuǐpíng dōu hěn gāo.',
        modeloSignificado: 'Qué lado va a ganar la final sí está difícil de asegurar; los dos traen un nivel altísimo.'
      }
    ],
    relacionados: ['na-ke-bu-yiding']
  },
  {
    id: 'na-ke-bu-yiding',
    texto: '那可不一定',
    pinyin: 'Nà kě bù yídìng',
    significado: 'Eso está por verse / No necesariamente',
    funcion: 'opinar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal y muy vivo al hablar. En contextos formales cámbialo por «那倒未必» (Nà dào wèibì, «No necesariamente es así»).',
      situacion: 'Cuando alguien da por sentado algo demasiado rápido y quieres cuestionar su suposición sin pelear.',
      conQuienSi: 'Amigos, compañeros de clase, colegas de confianza, familiares.',
      conQuienNo: 'Con un jefe o cliente que acaba de afirmar algo en público: puede sonar retador si no cuidas el tono.'
    },
    porQue: 'Aquí «可» (kě) no significa «poder» ni «pero»: es un adverbio enfático del chino hablado que avisa «ojo, fíjate que...». Junto con «不一定» («no es seguro»), desmonta una generalización con ligereza.',
    descomposicion: [
      { hanzi: '那', pinyin: 'nà', significado: 'eso' },
      { hanzi: '可', pinyin: 'kě', significado: 'énfasis («fíjate que / pues»)' },
      { hanzi: '不', pinyin: 'bù', significado: 'no' },
      { hanzi: '一定', pinyin: 'yídìng', significado: 'seguro / necesariamente' }
    ],
    contexto: [
      {
        titulo: 'Decidiendo si reservar mesa',
        lineas: [
          {
            quien: 'A',
            texto: '今天才周二，那家新开的咖啡店晚上肯定没什么人。',
            pinyin: 'Jīntiān cái zhōu\'èr, nà jiā xīn kāi de kāfēidiàn wǎnshang kěndìng méi shénme rén.',
            significado: 'Apenas es martes; esa cafetería nueva seguro va a estar vacía en la noche.'
          },
          {
            quien: 'B',
            texto: '[[那可不一定]]，网上到处都是他们的推荐视频，最好提前订位。',
            pinyin: '[[Nà kě bù yídìng]], wǎngshàng dàochù dōu shì tāmen de tuījiàn shìpín, zuìhǎo tíqián dìngwèi.',
            significado: 'Eso está por verse; en internet salen videos recomendándola por todos lados, mejor reservemos con tiempo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Alguien dice que las cosas baratas siempre salen malas. Rebate esa idea contando que unos zapatos económicos te han durado tres años.',
        estructura: 'Suposición del otro？那可不一定，+ tu contraejemplo。',
        modelo: '你以为便宜的东西质量就差？那可不一定，这双鞋我穿了三年了。',
        modeloPinyin: 'Nǐ yǐwéi piányi de dōngxi zhìliàng jiù chà? Nà kě bù yídìng, zhè shuāng xié wǒ chuān le sān nián le.',
        modeloSignificado: '¿Crees que lo barato siempre sale de mala calidad? No necesariamente: estos zapatos ya los usé tres años.'
      }
    ],
    relacionados: ['zhe-jian-shi-hai-zhen-bu-hao-shuo', 'qishi-ge-you-ge-de-youdian']
  },
  {
    id: 'wo-geren-juede-bu-tai-heshi',
    texto: '我个人觉得不太合适',
    pinyin: 'Wǒ gèrén juéde bú tài héshì',
    significado: 'En lo personal siento que no es muy apropiado',
    funcion: 'opinar',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal a neutro. En un entorno relajado con amigos se dice simplemente «我觉得不太好吧» (Wǒ juéde bú tài hǎo ba) o «不太妥吧».',
      situacion: 'Cuando quieres expresar desacuerdo con una propuesta laboral, un gasto o una decisión de grupo sin atacar a quien la propuso.',
      conQuienSi: 'Jefes, colegas, clientes, comités escolares o familiares en temas delicados.',
      conQuienNo: 'Si la otra persona te pide elegir entre dos camisas o dos sabores de helado: «合适» ahí suena demasiado serio, salvo que hables de talla o protocolo.'
    },
    porQue: 'En chino rechazar de frente con «不对» o «不行» cierra el diálogo y hace perder cara al otro. Anteponer «我个人觉得» («yo en lo personal siento») deja claro que es solo tu perspectiva, y «不太合适» («no tan apropiado») suaviza el rechazo con elegancia.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '个人', pinyin: 'gèrén', significado: 'en lo personal / individuo' },
      { hanzi: '觉得', pinyin: 'juéde', significado: 'opinar / sentir' },
      { hanzi: '不', pinyin: 'bú', significado: 'no' },
      { hanzi: '太', pinyin: 'tài', significado: 'muy / demasiado' },
      { hanzi: '合适', pinyin: 'héshì', significado: 'apropiado / adecuado' }
    ],
    contexto: [
      {
        titulo: 'En la sala de juntas',
        lineas: [
          {
            quien: 'A',
            texto: '如果我们把预算全部花在广告上，下个月怎么发奖金？',
            pinyin: 'Rúguǒ wǒmen bǎ yùsuàn quánbù huā zài guǎnggào shàng, xià gè yuè zěnme fā jiǎngjīn?',
            significado: 'Si nos gastamos todo el presupuesto en publicidad, ¿cómo vamos a pagar los bonos el mes que viene?'
          },
          {
            quien: 'B',
            texto: '[[我个人觉得不太合适]]，还是留一半作为备用资金比较好。',
            pinyin: '[[Wǒ gèrén juéde bú tài héshì]], háishi liú yíbàn zuòwéi bèiyòng zījīn bǐjiào hǎo.',
            significado: 'En lo personal siento que no es muy apropiado; mejor dejamos la mitad como fondo de reserva.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un colega propone citar a un cliente el sábado a las ocho de la noche. Explica con tacto que no te parece apropiado porque es fin de semana.',
        estructura: 'Propuesta + ，我个人觉得不太合适，+ razón breve。',
        modelo: '周六晚上八点约客户开会，我个人觉得不太合适，周末大家都在休息。',
        modeloPinyin: 'Zhōuliù wǎnshang bā diǎn yuē kèhù kāihuì, wǒ gèrén juéde bú tài héshì, zhōumò dàjiā dōu zài xiūxi.',
        modeloSignificado: 'Citar al cliente a junta el sábado a las ocho de la noche... en lo personal siento que no es muy apropiado; el fin de semana todos están descansando.'
      }
    ],
    relacionados: ['ni-juede-zheyang-zuo-xing-bu-xing', 'shuo-shihua-wo-ye-zheme-juede']
  },
  {
    id: 'wo-wanquan-tongyi-ni-de-kanfa',
    texto: '我完全同意你的看法',
    pinyin: 'Wǒ wánquán tóngyì nǐ de kànfǎ',
    significado: 'Estoy totalmente de acuerdo con tu punto de vista',
    funcion: 'opinar',
    registro: 'neutro',
    nivel: 'HSK4',
    uso: {
      registro: 'Neutro a formal. Con un profesor o directivo cambia «你» por «您»: «我完全同意您的看法». Entre amigos cercanos basta «我也是这么想的» (Wǒ yě shì zhème xiǎng de).',
      situacion: 'Para respaldar con firmeza el argumento de alguien en una discusión, una clase o una junta de trabajo.',
      conQuienSi: 'Compañeros de equipo, profesores, colegas, conocidos en una plática seria.',
      conQuienNo: 'Para confirmar planes sencillos como dónde ir a comer; ahí basta un «好啊» o «行».'
    },
    porQue: '«看法» une el verbo «看» (mirar) con «法» (manera): literalmente es «tu manera de mirar las cosas». Combinado con «完全» («por completo»), valida tanto la idea como el criterio de la otra persona.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '完全', pinyin: 'wánquán', significado: 'totalmente / por completo' },
      { hanzi: '同意', pinyin: 'tóngyì', significado: 'estar de acuerdo' },
      { hanzi: '你的', pinyin: 'nǐ de', significado: 'tu / tuyo' },
      { hanzi: '看法', pinyin: 'kànfǎ', significado: 'punto de vista / opinión' }
    ],
    contexto: [
      {
        titulo: 'Planeando la presentación del equipo',
        lineas: [
          {
            quien: 'A',
            texto: '我觉得这一页文字太多了，换成图表大家更容易看懂。',
            pinyin: 'Wǒ juéde zhè yí yè wénzì tài duō le, huànchéng túbiǎo dàjiā gèng róngyì kàndǒng.',
            significado: 'Siento que esta diapositiva tiene demasiado texto; si la cambiamos por gráficas la gente la va a entender más fácil.'
          },
          {
            quien: 'B',
            texto: '[[我完全同意你的看法]]，这样重点会清楚很多。',
            pinyin: '[[Wǒ wánquán tóngyì nǐ de kànfǎ]], zhèyàng zhòngdiǎn huì qīngchu hěn duō.',
            significado: 'Estoy totalmente de acuerdo con tu punto de vista; así los puntos clave se van a notar mucho más claros.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Una compañera comenta que aprender caracteres chinos requiere escribirlos a mano y no solo teclearlos en el celular. Respalda su opinión.',
        estructura: '我完全同意你的看法，+ argumento que la refuerza。',
        modelo: '我完全同意你的看法，光用手机打字很容易忘记笔画。',
        modeloPinyin: 'Wǒ wánquán tóngyì nǐ de kànfǎ, guāng yòng shǒujī dǎzì hěn róngyì wàngjì bǐhuà.',
        modeloSignificado: 'Estoy totalmente de acuerdo con tu punto de vista: escribiendo solo en el celular se olvidan bien fácil los trazos.'
      }
    ],
    relacionados: ['shuo-shihua-wo-ye-zheme-juede', 'wo-juede-zheyang-geng-hao']
  },
  {
    id: 'qishi-ge-you-ge-de-youdian',
    texto: '其实各有各的优点',
    pinyin: 'Qíshí gè yǒu gè de yōudiǎn',
    significado: 'En realidad cada uno tiene sus ventajas',
    funcion: 'opinar',
    registro: 'neutro',
    nivel: 'HSK4',
    uso: {
      registro: 'Neutro. En un análisis escrito más formal suele usarse «两者各有千秋» (liǎngzhě gè yǒu qiānqiū) o «各有利弊» («cada uno tiene pros y contras»).',
      situacion: 'Cuando te piden elegir un favorito entre dos opciones válidas (ciudades, métodos de estudio, herramientas) y prefieres dar una respuesta equilibrada.',
      conQuienSi: 'Amigos indecisos, colegas comparando opciones, compañeros de clase, conocidos.',
      conQuienNo: 'Si la otra persona espera una recomendación concreta y urgente porque tiene que decidir ya.'
    },
    porQue: 'La repetición «各有各的…» («cada uno tiene lo suyo») es un patrón muy idiomático del chino para no tomar partido de forma tajante. «其实» («en realidad») abre la puerta a matizar una comparación que parecía blanco o negro.',
    descomposicion: [
      { hanzi: '其实', pinyin: 'qíshí', significado: 'en realidad / de hecho' },
      { hanzi: '各', pinyin: 'gè', significado: 'cada uno' },
      { hanzi: '有', pinyin: 'yǒu', significado: 'tener' },
      { hanzi: '各的', pinyin: 'gè de', significado: 'sus propios' },
      { hanzi: '优点', pinyin: 'yōudiǎn', significado: 'ventaja / punto fuerte' }
    ],
    contexto: [
      {
        titulo: 'Eligiendo dónde rentar departamento',
        lineas: [
          {
            quien: 'A',
            texto: '住市中心上班方便，可是房租贵；住郊区安静，就是路上太远，真难选。',
            pinyin: 'Zhù shìzhōngxīn shàngbān fāngbiàn, kěshì fángzū guì; zhù jiāoqū ānjìng, jiùshì lùshang tài yuǎn, zhēn nán xuǎn.',
            significado: 'Vivir en el centro queda práctico para el trabajo, pero la renta es cara; en las afueras es tranquilo, solo que queda lejísimos, qué difícil elegir.'
          },
          {
            quien: 'B',
            texto: '[[其实各有各的优点]]，主要看你平时更在意时间还是环境。',
            pinyin: '[[Qíshí gè yǒu gè de yōudiǎn]], zhǔyào kàn nǐ píngshí gèng zàiyì shíjiān háishi huánjìng.',
            significado: 'En realidad cada uno tiene sus ventajas; depende más bien de si valoras más el tiempo o el ambiente.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Un amigo te pregunta si es mejor estudiar en la biblioteca o en una cafetería. Responde que cada lugar tiene sus ventajas según el día.',
        estructura: 'Opción A 和 Opción B + 其实各有各的优点，+ cuándo conviene cada una。',
        modelo: '图书馆和咖啡馆其实各有各的优点，需要安静的时候去图书馆，想放松就去咖啡馆。',
        modeloPinyin: 'Túshūguǎn hé kāfēiguǎn qíshí gè yǒu gè de yōudiǎn, xūyào ānjìng de shíhou qù túshūguǎn, xiǎng fàngsōng jiù qù kāfēiguǎn.',
        modeloSignificado: 'La biblioteca y la cafetería en realidad tienen cada una sus ventajas: cuando necesitas silencio vas a la biblioteca, y si quieres relajarte, a la cafetería.'
      }
    ],
    relacionados: ['na-ke-bu-yiding', 'zhe-jian-shi-hai-zhen-bu-hao-shuo']
  },
  {
    id: 'wo-juede-zheyang-geng-hao',
    texto: '我觉得这样更好',
    pinyin: 'Wǒ juéde zhèyàng gèng hǎo',
    significado: 'Creo que así queda mejor / Me parece mejor así',
    funcion: 'opinar',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro y directo. Con jefes o clientes conviene suavizarlo como sugerencia: «我觉得这样做可能会更好一些» («Creo que hacerlo así podría quedar un poco mejor»).',
      situacion: 'Al comparar una versión nueva frente a la anterior: un cambio en un diseño, un acomodo de muebles o un ajuste de horario.',
      conQuienSi: 'Compañeros de equipo, amigos, pareja, familia, colegas cercanos.',
      conQuienNo: 'Si el otro no ha pedido opinión sobre algo personal o ya terminó el trabajo y no puede cambiarlo.'
    },
    porQue: '«更» (gèng) no significa simplemente «más» en cantidad, sino «todavía más / mejor que antes» al comparar implícitamente con la opción previa. Con solo cinco palabras das aprobación entusiasta a un cambio.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '觉得', pinyin: 'juéde', significado: 'creer / parecer' },
      { hanzi: '这样', pinyin: 'zhèyàng', significado: 'así / de esta manera' },
      { hanzi: '更', pinyin: 'gèng', significado: 'todavía más' },
      { hanzi: '好', pinyin: 'hǎo', significado: 'bien / bueno' }
    ],
    contexto: [
      {
        titulo: 'Acomodando el cartel de un evento',
        lineas: [
          {
            quien: 'A',
            texto: '我把标题放大了一点，放在最上面，你看行吗？',
            pinyin: 'Wǒ bǎ biāotí fàngdà le yìdiǎn, fàng zài zuì shàngmian, nǐ kàn xíng ma?',
            significado: 'Agrandé un poco el título y lo puse hasta arriba, ¿cómo ves?'
          },
          {
            quien: 'B',
            texto: '[[我觉得这样更好]]，路过的人一眼就能看清楚。',
            pinyin: '[[Wǒ juéde zhèyàng gèng hǎo]], lùguò de rén yìyǎn jiù néng kàn qīngchu.',
            significado: 'Creo que así queda mejor; la gente que pasa lo alcanza a leer de volada.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero de departamento movió la mesa de té junto a la ventana. Dile que crees que así queda mejor porque entra más luz.',
        estructura: 'Cambio que hizo + ，我觉得这样更好，+ resultado positivo。',
        modelo: '你把茶桌搬到窗户旁边，我觉得这样更好，屋里亮多了。',
        modeloPinyin: 'Nǐ bǎ cházhuō bān dào chuānghu pángbiān, wǒ juéde zhèyàng gèng hǎo, wūlǐ liàng duō le.',
        modeloSignificado: 'Moviste la mesa de té junto a la ventana; creo que así queda mejor, el cuarto se ve mucho más iluminado.'
      }
    ],
    relacionados: ['ni-juede-zheyang-zuo-xing-bu-xing', 'wo-wanquan-tongyi-ni-de-kanfa']
  },

  /* ==================== 4 · QUEDAR (8) ==================== */
  {
    id: 'ni-shenme-shihou-fangbian',
    texto: '你什么时候方便？',
    pinyin: 'Nǐ shénme shíhou fāngbiàn?',
    significado: '¿Cuándo te queda bien? / ¿A qué hora puedes?',
    funcion: 'quedar',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro y cortés. Para un profesor, cliente o persona mayor usa «您什么时候方便？» (Nín shénme shíhou fāngbiàn?).',
      situacion: 'Cuando quieres agendar una llamada, una entrega o una reunión sin imponer tu propio horario primero.',
      conQuienSi: 'Colegas, clientes, profesores, repartidores, amigos con agenda apretada.',
      conQuienNo: 'Si tú eres quien necesita proponer opciones concretas porque el otro ya te preguntó cuándo puedes tú.'
    },
    porQue: 'En español preguntamos «¿cuándo puedes?», pero en chino preguntar «什么时候方便» («¿en qué momento te es cómodo?») evita poner presión sobre la agenda ajena y le da control al interlocutor.',
    descomposicion: [
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú' },
      { hanzi: '什么时候', pinyin: 'shénme shíhou', significado: 'cuándo / en qué momento' },
      { hanzi: '方便', pinyin: 'fāngbiàn', significado: 'quedar bien / ser buen momento' }
    ],
    contexto: [
      {
        titulo: 'Coordinando una llamada de trabajo',
        lineas: [
          {
            quien: 'A',
            texto: '关于下周活动的安排，我想跟你电话沟通一下，[[你什么时候方便]]？',
            pinyin: 'Guānyú xià zhōu huódòng de ānpái, wǒ xiǎng gēn nǐ diànhuà gōutōng yíxià, [[nǐ shénme shíhou fāngbiàn]]?',
            significado: 'Sobre la organización del evento de la próxima semana quiero platicar contigo por teléfono, ¿cuándo te queda bien?'
          },
          {
            quien: 'B',
            texto: '今天下午三点以后我都有空，你那时候打过来就行。',
            pinyin: 'Jīntiān xiàwǔ sān diǎn yǐhòu wǒ dōu yǒu kòng, nǐ nà shíhou dǎ guòlái jiù xíng.',
            significado: 'Hoy después de las tres de la tarde estoy libre; márcame a esa hora y con eso.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Necesitas pasar a recoger un libro que le prestaste a un compañero. Pregúntale cuándo le queda bien.',
        estructura: 'Motivo + ，你什么时候方便？',
        modelo: '我想去拿回那本课本，你什么时候方便？',
        modeloPinyin: 'Wǒ xiǎng qù náhuí nà běn kèběn, nǐ shénme shíhou fāngbiàn?',
        modeloSignificado: 'Quiero pasar por aquel libro de texto, ¿cuándo te queda bien?'
      }
    ],
    relacionados: ['fangbian-bang-wo-kan-yi-xia-ma', 'zhoumo-ni-you-kong-ma']
  },
  {
    id: 'wo-gen-nin-queren-yi-xia-mingtian-de-shijian',
    texto: '我跟您确认一下明天的时间',
    pinyin: 'Wǒ gēn nín quèrèn yíxià míngtiān de shíjiān',
    significado: 'Le confirmo el horario de mañana',
    funcion: 'quedar',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal y profesional. Con amigos o compañeros de confianza basta «明天还是几点见来着？» o «跟你确认一下明天的时间».',
      situacion: 'Un día antes de una cita, junta o asesoría, para asegurarte de que no hubo cambios de última hora.',
      conQuienSi: 'Profesores, clientes, médicos, entrevistadores, proveedores, directivos.',
      conQuienNo: 'Si la cita quedó fijada hace diez minutos: volver a confirmarla tan pronto suena ansioso.'
    },
    porQue: '«确认» significa «verificar con certeza». Acompañado de «跟您» («con usted») y el suavizador «一下», convierte la verificación en un gesto de profesionalismo y consideración, no de desconfianza.',
    descomposicion: [
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '跟', pinyin: 'gēn', significado: 'con' },
      { hanzi: '您', pinyin: 'nín', significado: 'usted' },
      { hanzi: '确认', pinyin: 'quèrèn', significado: 'confirmar / verificar' },
      { hanzi: '一下', pinyin: 'yíxià', significado: 'un momento' },
      { hanzi: '明天的', pinyin: 'míngtiān de', significado: 'de mañana' },
      { hanzi: '时间', pinyin: 'shíjiān', significado: 'hora / horario' }
    ],
    contexto: [
      {
        titulo: 'Mensaje previo a una asesoría',
        lineas: [
          {
            quien: 'A',
            texto: '李教授您好，[[我跟您确认一下明天的时间]]，我们还是上午十点在办公室见面吗？',
            pinyin: 'Lǐ jiàoshòu nín hǎo, [[wǒ gēn nín quèrèn yíxià míngtiān de shíjiān]], wǒmen háishi shàngwǔ shí diǎn zài bàngōngshì jiànmiàn ma?',
            significado: 'Buenas tardes profesor Li, le confirmo el horario de mañana: ¿seguimos quedando a las diez de la mañana en su oficina?'
          },
          {
            quien: 'B',
            texto: '对的，十点准时见，别忘了带实验记录。',
            pinyin: 'Duì de, shí diǎn zhǔnshí jiàn, bié wàng le dài shíyàn jìlù.',
            significado: 'Sí, nos vemos puntuales a las diez; no olvides traer la bitácora del experimento.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Escríbele al gerente Chen para confirmar que la videollamada de mañana sigue en pie a las dos y media de la tarde.',
        estructura: 'Saludo formal + ，我跟您确认一下明天的时间，+ hora y formato + 可以吗？',
        modelo: '陈经理您好，我跟您确认一下明天的时间，下午两点半视频会议可以吗？',
        modeloPinyin: 'Chén jīnglǐ nín hǎo, wǒ gēn nín quèrèn yíxià míngtiān de shíjiān, xiàwǔ liǎng diǎn bàn shìpín huìyì kěyǐ ma?',
        modeloSignificado: 'Buenas tardes gerente Chen, le confirmo el horario de mañana: ¿está bien la videollamada a las dos y media de la tarde?'
      }
    ],
    relacionados: ['qing-tiqian-gaosu-wo-yi-sheng', 'shijian-gai-dao-mingtian-keyi-ma']
  },
  {
    id: 'shijian-gai-dao-mingtian-keyi-ma',
    texto: '时间改到明天可以吗？',
    pinyin: 'Shíjiān gǎi dào míngtiān kěyǐ ma?',
    significado: '¿Podemos cambiar la cita para mañana?',
    funcion: 'quedar',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro. En contextos formales añade primero «不好意思» o «抱歉» y especifica la hora: «抱歉，请问能把时间改到明天吗？».',
      situacion: 'Cuando surge un imprevisto y necesitas recorrer un encuentro, entrega o cita al día siguiente.',
      conQuienSi: 'Recepcionistas, compañeros de estudio, colegas, amigos, clientes habituales.',
      conQuienNo: 'En reservaciones con penalización estricta sin preguntar antes cuáles son las políticas de cambio.'
    },
    porQue: 'En chino el verbo «改» («cambiar / corregir») se enlaza directamente con «到» («hasta») para indicar la nueva fecha de destino: «改到明天» es literalmente «mover el cambio hasta mañana», sin necesidad de preposiciones largas.',
    descomposicion: [
      { hanzi: '时间', pinyin: 'shíjiān', significado: 'horario / cita' },
      { hanzi: '改', pinyin: 'gǎi', significado: 'cambiar / mover' },
      { hanzi: '到', pinyin: 'dào', significado: 'hacia / para' },
      { hanzi: '明天', pinyin: 'míngtiān', significado: 'mañana' },
      { hanzi: '可以', pinyin: 'kěyǐ', significado: 'poder / estar bien' },
      { hanzi: '吗', pinyin: 'ma', significado: 'partícula interrogativa' }
    ],
    contexto: [
      {
        titulo: 'Llamando al consultorio dental',
        lineas: [
          {
            quien: 'A',
            texto: '真不好意思，我今天下午突然要加班，[[时间改到明天可以吗]]？',
            pinyin: 'Zhēn bù hǎoyìsi, wǒ jīntiān xiàwǔ tūrán yào jiābān, [[shíjiān gǎi dào míngtiān kěyǐ ma]]?',
            significado: 'Qué pena, hoy en la tarde de repente me toca hacer horas extras, ¿podemos cambiar la cita para mañana?'
          },
          {
            quien: 'B',
            texto: '可以的，明天下午四点还有空位，我帮您改过去。',
            pinyin: 'Kěyǐ de, míngtiān xiàwǔ sì diǎn hái yǒu kòngwèi, wǒ bāng nín gǎi guòqù.',
            significado: 'Sí se puede, mañana a las cuatro de la tarde todavía hay lugar; ahorita se la cambio.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tu compañero de intercambio lingüístico salió tarde del trabajo hoy. Propón pasar la sesión de práctica para mañana.',
        estructura: 'Condición o motivo + ，我们把 + actividad + 时间改到明天可以吗？',
        modelo: '如果今天太赶了，我们把练习时间改到明天可以吗？',
        modeloPinyin: 'Rúguǒ jīntiān tài gǎn le, wǒmen bǎ liànxí shíjiān gǎi dào míngtiān kěyǐ ma?',
        modeloSignificado: 'Si hoy está muy apretado, ¿podemos cambiar la hora de práctica para mañana?'
      }
    ],
    relacionados: ['zhen-baoqian-wo-ba-shijian-jicuo-le', 'women-gaitian-zai-yue-ba']
  },
  {
    id: 'women-gaitian-zai-yue-ba',
    texto: '我们改天再约吧',
    pinyin: 'Wǒmen gǎitiān zài yuē ba',
    significado: 'Otro día nos ponemos de acuerdo / Quedamos otro día, ¿va?',
    funcion: 'quedar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal a neutro. Con un superior o cliente se prefiere fijar un margen concreto: «我们下周再另约时间» («La próxima semana fijamos otra fecha»).',
      situacion: 'Cuando un plan se cancela por lluvia, cansancio o trabajo y quieres dejar abierta la puerta sin presionar una fecha exacta todavía.',
      conQuienSi: 'Amigos, compañeros de clase, conocidos, familiares.',
      conQuienNo: 'Si en realidad no tienes ninguna intención de volver a ver a la persona y además ella insiste en fijar hora; o en negocios formales donde «otro día» suena vago.'
    },
    porQue: '«改天» significa literalmente «cambiar de día», pero en la conversación diaria funciona exactamente como nuestro «otro día nos vemos» o «luego quedamos». Acompañado de «再约» («volver a concertar cita») mantiene el ánimo cordial.',
    descomposicion: [
      { hanzi: '我们', pinyin: 'wǒmen', significado: 'nosotros' },
      { hanzi: '改天', pinyin: 'gǎitiān', significado: 'otro día / en otra ocasión' },
      { hanzi: '再', pinyin: 'zài', significado: 'de nuevo / más adelante' },
      { hanzi: '约', pinyin: 'yuē', significado: 'quedar / hacer cita' },
      { hanzi: '吧', pinyin: 'ba', significado: 'partícula de sugerencia amistosa' }
    ],
    contexto: [
      {
        titulo: 'A punto de salir al parque',
        lineas: [
          {
            quien: 'A',
            texto: '外面突然下大雨了，现在去公园没法散步。',
            pinyin: 'Wàimiàn tūrán xià dàyǔ le, xiànzài qù gōngyuán méi fǎ sànbù.',
            significado: 'Afuera empezó a llover fuertísimo de repente; ahorita no se puede ir a caminar al parque.'
          },
          {
            quien: 'B',
            texto: '那[[我们改天再约吧]]，等周末天晴了一起去。',
            pinyin: 'Nà [[wǒmen gǎitiān zài yuē ba]], děng zhōumò tiānqíng le yìqǐ qù.',
            significado: 'Entonces quedamos otro día, ¿va? Esperamos a que aclare el fin de semana y vamos juntos.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Esta semana todos tienen demasiados exámenes y no se puede armar la cena. Propón quedar otro día.',
        estructura: 'Motivo por el que no se puede esta semana + ，我们改天再约吧。',
        modelo: '这周大家都要准备考试，太忙了，我们改天再约吧。',
        modeloPinyin: 'Zhè zhōu dàjiā dōu yào zhǔnbèi kǎoshì, tài máng le, wǒmen gǎitiān zài yuē ba.',
        modeloSignificado: 'Esta semana todos tienen que estudiar para los exámenes y andamos ocupadísimos; mejor quedamos otro día.'
      }
    ],
    relacionados: ['feichang-baoqian-wo-jintian-linshi-you-shi', 'shijian-gai-dao-mingtian-keyi-ma']
  },
  {
    id: 'zhoumo-ni-you-kong-ma',
    texto: '周末你有空吗？',
    pinyin: 'Zhōumò nǐ yǒu kòng ma?',
    significado: '¿Tienes tiempo libre el fin de semana?',
    funcion: 'quedar',
    registro: 'informal',
    nivel: 'HSK2',
    uso: {
      registro: 'Informal a neutro. En un registro más formal se sustituye «有空» por «有时间»: «请问您周末有时间吗？».',
      situacion: 'Para sondear disponibilidad antes de lanzar una invitación concreta a comer, ir al cine o pasear.',
      conQuienSi: 'Amigos, compañeros de escuela, colegas con los que sales fuera del trabajo, familiares.',
      conQuienNo: 'Para pedirle a tu jefe que revise un asunto de trabajo en fin de semana.'
    },
    porQue: 'Ojo con la pronunciación del carácter «空»: cuando significa «vacío» o «cielo» se pronuncia en primer tono (kōng), pero cuando significa «tiempo libre / hueco en la agenda» cambia a cuarto tono: «kòng» («有空», yǒu kòng).',
    descomposicion: [
      { hanzi: '周末', pinyin: 'zhōumò', significado: 'fin de semana' },
      { hanzi: '你', pinyin: 'nǐ', significado: 'tú' },
      { hanzi: '有', pinyin: 'yǒu', significado: 'tener' },
      { hanzi: '空', pinyin: 'kòng', significado: 'tiempo libre / espacio' },
      { hanzi: '吗', pinyin: 'ma', significado: 'partícula de pregunta cerrada' }
    ],
    contexto: [
      {
        titulo: 'Invitando a probar un lugar nuevo',
        lineas: [
          {
            quien: 'A',
            texto: '[[周末你有空吗]]？学校北门新开了一家面馆，听说味道不错。',
            pinyin: '[[Zhōumò nǐ yǒu kòng ma]]? Xuéxiào běimén xīn kāi le yì jiā miànguǎn, tīngshuō wèidào búcuò.',
            significado: '¿Tienes tiempo libre el finde? Abrieron una tienda de fideos nueva en la puerta norte de la escuela y dicen que sabe bien.'
          },
          {
            quien: 'B',
            texto: '周六下午没安排，我们周六去吃吧！',
            pinyin: 'Zhōuliù xiàwǔ méi ānpái, wǒmen zhōuliù qù chī ba!',
            significado: 'El sábado en la tarde no tengo nada; ¡vamos a comer el sábado!'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Pregúntale a una amiga si está libre el fin de semana porque quieres invitarla a ver una película nueva.',
        estructura: '周末你有空吗？我想约你一起去 + plan。',
        modelo: '周末你有空吗？我想约你一起去看那部新电影。',
        modeloPinyin: 'Zhōumò nǐ yǒu kòng ma? Wǒ xiǎng yuē nǐ yìqǐ qù kàn nà bù xīn diànyǐng.',
        modeloSignificado: '¿Tienes tiempo libre el fin de semana? Te quería invitar a ver esa película nueva juntos.'
      }
    ],
    relacionados: ['ni-shenme-shihou-fangbian', 'na-women-jiu-ding-zai-zhouwu-wanshang-ba']
  },
  {
    id: 'women-zai-ditiezhan-menkou-jian-ba',
    texto: '我们在地铁站门口见吧',
    pinyin: 'Wǒmen zài dìtiězhàn ménkǒu jiàn ba',
    significado: 'Nos vemos en la entrada de la estación del metro, ¿va?',
    funcion: 'quedar',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro y cotidiano. Si necesitas especificar cuál de las varias salidas del metro de una ciudad grande, añade la letra: «我们在地铁站A口见吧».',
      situacion: 'Al fijar un punto de encuentro fácil de ubicar antes de caminar juntos a un concierto, restaurante o exposición.',
      conQuienSi: 'Amigos, compañeros de clase, citas, colegas, visitantes a quienes vas a recibir.',
      conQuienNo: 'En estaciones enormes con diez salidas distintas sin aclarar qué puerta o salida es.'
    },
    porQue: 'Sigue una regla de oro del mandarín: el lugar donde ocurre la acción («在地铁站门口») va siempre delante del verbo («见»), nunca al final como en español. Además, «门口» («boca de la puerta») sirve para casi cualquier edificio, escuela o estación.',
    descomposicion: [
      { hanzi: '我们', pinyin: 'wǒmen', significado: 'nosotros' },
      { hanzi: '在', pinyin: 'zài', significado: 'en' },
      { hanzi: '地铁站', pinyin: 'dìtiězhàn', significado: 'estación del metro' },
      { hanzi: '门口', pinyin: 'ménkǒu', significado: 'entrada / puerta' },
      { hanzi: '见', pinyin: 'jiàn', significado: 'verse / encontrarse' },
      { hanzi: '吧', pinyin: 'ba', significado: 'partícula de propuesta' }
    ],
    contexto: [
      {
        titulo: 'Antes de ir a un concierto',
        lineas: [
          {
            quien: 'A',
            texto: '音乐厅周围不好停车，咱们坐地铁过去吧。',
            pinyin: 'Yīnyuètīng zhōuwéi bù hǎo tíngchē, zánmen zuò dìtiě guòqù ba.',
            significado: 'Alrededor de la sala de conciertos está difícil estacionarse; mejor vámonos en metro.'
          },
          {
            quien: 'B',
            texto: '好主意，那明天下午六点[[我们在地铁站门口见吧]]。',
            pinyin: 'Hǎo zhǔyi, nà míngtiān xiàwǔ liù diǎn [[wǒmen zài dìtiězhàn ménkǒu jiàn ba]].',
            significado: 'Buena idea; entonces mañana a las seis de la tarde nos vemos en la entrada de la estación del metro.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Vas a ir a una librería con un compañero. Dile que la librería no queda lejos y propón verse hoy a las cuatro en la entrada del metro.',
        estructura: 'Dato breve + ，hora + 我们在地铁站门口见吧。',
        modelo: '书店离这里不远，今天下午四点我们在地铁站门口见吧。',
        modeloPinyin: 'Shūdiàn lí zhèlǐ bù yuǎn, jīntiān xiàwǔ sì diǎn wǒmen zài dìtiězhàn ménkǒu jiàn ba.',
        modeloSignificado: 'La librería no está lejos de aquí; hoy a las cuatro de la tarde nos vemos en la entrada de la estación del metro.'
      }
    ],
    relacionados: ['na-jiu-zheme-shuoding-le', 'ni-shenme-shihou-fangbian']
  },
  {
    id: 'na-women-jiu-ding-zai-zhouwu-wanshang-ba',
    texto: '那我们就定在周五晚上吧',
    pinyin: 'Nà wǒmen jiù dìng zài zhōuwǔ wǎnshang ba',
    significado: 'Entonces lo dejamos para el viernes en la noche, ¿va?',
    funcion: 'quedar',
    registro: 'neutro',
    nivel: 'HSK3',
    uso: {
      registro: 'Neutro. En contextos formales cambia «吧» por pregunta de confirmación: «那我们就定在周五晚上，您看可以吗？».',
      situacion: 'Después de comparar agendas en un grupo, para concretar por fin el día y la hora de la reunión o salida.',
      conQuienSi: 'Equipos de trabajo, grupos de amigos, compañeros de clase, familia.',
      conQuienNo: 'Si alguien acaba de decir que el viernes no puede: antes resuelve quién falta o busca otro día.'
    },
    porQue: 'El verbo «定» significa «fijar / decidir de forma estable». Combinado con «在» introduce la fecha elegida («定在周五晚上»), y «就» recoge la conclusión de todo lo que acaban de platicar: «entonces ya queda fijado para...».',
    descomposicion: [
      { hanzi: '那', pinyin: 'nà', significado: 'entonces' },
      { hanzi: '我们', pinyin: 'wǒmen', significado: 'nosotros' },
      { hanzi: '就', pinyin: 'jiù', significado: 'pues / directamente' },
      { hanzi: '定', pinyin: 'dìng', significado: 'fijar / acordar' },
      { hanzi: '在', pinyin: 'zài', significado: 'en (fecha o momento)' },
      { hanzi: '周五', pinyin: 'zhōuwǔ', significado: 'viernes' },
      { hanzi: '晚上', pinyin: 'wǎnshang', significado: 'noche' },
      { hanzi: '吧', pinyin: 'ba', significado: 'partícula de acuerdo' }
    ],
    contexto: [
      {
        titulo: 'Organizando la cena del equipo',
        lineas: [
          {
            quien: 'A',
            texto: '周四小王要值班，周五大家下班后都没事。',
            pinyin: 'Zhōusì Xiǎo Wáng yào zhíbān, zhōuwǔ dàjiā xiàbān hòu dōu méi shì.',
            significado: 'El jueves Xiao Wang tiene guardia; el viernes saliendo del trabajo nadie tiene pendientes.'
          },
          {
            quien: 'B',
            texto: '太好了，[[那我们就定在周五晚上吧]]，我这就去订桌。',
            pinyin: 'Tài hǎo le, [[nà wǒmen jiù dìng zài zhōuwǔ wǎnshang ba]], wǒ zhè jiù qù dìngzhuō.',
            significado: 'Qué bueno, entonces lo dejamos para el viernes en la noche, ¿va? Ahorita mismo reservo mesa.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ya todos están de acuerdo con el día. Fija la reunión para el viernes en la noche a las siete en el restaurante de olla caliente junto a la escuela.',
        estructura: '大家都同意的话，那我们就定在周五晚上吧，+ hora y punto de reunión。',
        modelo: '大家都同意的话，那我们就定在周五晚上吧，七点在学校旁边的火锅店集合。',
        modeloPinyin: 'Dàjiā dōu tóngyì de huà, nà wǒmen jiù dìng zài zhōuwǔ wǎnshang ba, qī diǎn zài xuéxiào pángbiān de huǒguōdiàn jíhé.',
        modeloSignificado: 'Si todos están de acuerdo, entonces lo dejamos para el viernes en la noche; nos juntamos a las siete en el restaurante de hotpot junto a la escuela.'
      }
    ],
    relacionados: ['zhoumo-ni-you-kong-ma', 'na-jiu-zheme-shuoding-le']
  },
  {
    id: 'na-jiu-zheme-shuoding-le',
    texto: '那就这么说定了',
    pinyin: 'Nà jiù zhème shuōdìng le',
    significado: 'Entonces así quedamos / Trato hecho',
    funcion: 'quedar',
    registro: 'informal',
    nivel: 'HSK4',
    uso: {
      registro: 'Informal a neutro, con tono animoso. En un acuerdo laboral formal suele decirse «那就按这个方案定了» («Entonces quedamos conforme a este plan»).',
      situacion: 'Al final de una llamada o chat donde ya definieron hora, lugar y quién lleva qué, para sellar el compromiso.',
      conQuienSi: 'Amigos, compañeros de cuarto, colegas cercanos, pareja, familiares.',
      conQuienNo: 'Mientras todavía están negociando detalles y nadie ha confirmado nada.'
    },
    porQue: '«说定» es un compuesto de resultado: «说» (hablar) + «定» (quedar firme). Significa literalmente «dejarlo firme de palabra», igual que en México decimos «ya está dicho» o «así quedamos». El «了» final sella el trato.',
    descomposicion: [
      { hanzi: '那', pinyin: 'nà', significado: 'entonces' },
      { hanzi: '就', pinyin: 'jiù', significado: 'ya / así' },
      { hanzi: '这么', pinyin: 'zhème', significado: 'de esta forma' },
      { hanzi: '说定', pinyin: 'shuōdìng', significado: 'acordar de palabra' },
      { hanzi: '了', pinyin: 'le', significado: 'marca el acuerdo cerrado' }
    ],
    contexto: [
      {
        titulo: 'Cerrando el plan de estudio',
        lineas: [
          {
            quien: 'A',
            texto: '明天上午九点在图书馆三楼自习室，我先去占座位。',
            pinyin: 'Míngtiān shàngwǔ jiǔ diǎn zài túshūguǎn sān lóu zìxíshì, wǒ xiān qù zhàn zuòwèi.',
            significado: 'Mañana a las nueve de la mañana en la sala de estudio del tercer piso de la biblioteca; yo llego antes a apartar lugar.'
          },
          {
            quien: 'B',
            texto: '没问题，我带咖啡过去，[[那就这么说定了]]！',
            pinyin: 'Méi wèntí, wǒ dài kāfēi guòqù, [[nà jiù zhème shuōdìng le]]!',
            significado: 'Sin problema, yo llevo el café; ¡entonces así quedamos!'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Tú y tu amigo acordaron salir a correr el domingo a las siete y media de la mañana en la pista del parque. Confirma el trato.',
        estructura: 'Resumen breve de hora y lugar + ，那就这么说定了！',
        modelo: '周日早上七点半在公园北门跑道见，那就这么说定了！',
        modeloPinyin: 'Zhōurì zǎoshang qī diǎn bàn zài gōngyuán běimén pǎodào jiàn, nà jiù zhème shuōdìng le!',
        modeloSignificado: 'El domingo a las siete y media de la mañana nos vemos en la pista de la puerta norte del parque, ¡entonces así quedamos!'
      }
    ],
    relacionados: ['women-zai-ditiezhan-menkou-jian-ba', 'na-women-jiu-ding-zai-zhouwu-wanshang-ba']
  },

  /* ==================== 5 · CERRAR (8) ==================== */
  {
    id: 'zhuyi-anquan-dao-jia-gaosu-wo-yi-sheng',
    texto: '注意安全，到家告诉我一声',
    pinyin: 'Zhùyì ānquán, dào jiā gàosu wǒ yì shēng',
    significado: 'Cuídate en el camino, me avisas cuando llegues a tu casa',
    funcion: 'cerrar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal y afectuoso. Con colegas o conocidos con menos confianza basta la primera mitad: «路上注意安全» (Lùshang zhùyì ānquán, «Cuídate en el camino»).',
      situacion: 'Al despedir a alguien que regresa solo de noche, bajo la lluvia o en un viaje largo.',
      conQuienSi: 'Amigos, pareja, familiares, compañeros de escuela después de una salida nocturna.',
      conQuienNo: 'Con un jefe o cliente al salir de una junta de mediodía: pedirle que te avise al llegar a su casa es demasiado personal.'
    },
    porQue: 'En chino despedirse con «再见» a secas tras una reunión nocturna se siente frío; el cierre cálido real es mostrar preocupación por el regreso. «到家» («llegar a casa») funciona aquí como condición implícita: «en cuanto llegues, échame un mensaje breve («一声»)».',
    descomposicion: [
      { hanzi: '注意', pinyin: 'zhùyì', significado: 'cuidar / tener cuidado' },
      { hanzi: '安全', pinyin: 'ānquán', significado: 'seguridad' },
      { hanzi: '到', pinyin: 'dào', significado: 'llegar a' },
      { hanzi: '家', pinyin: 'jiā', significado: 'casa' },
      { hanzi: '告诉', pinyin: 'gàosu', significado: 'avisar / decir' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' },
      { hanzi: '一声', pinyin: 'yì shēng', significado: 'un aviso rápido' }
    ],
    contexto: [
      {
        titulo: 'Despidiendo a una amiga de noche',
        lineas: [
          {
            quien: 'A',
            texto: '我的网约车到路口了，我先走啦。',
            pinyin: 'Wǒ de wǎngyuēchē dào lùkǒu le, wǒ xiān zǒu la.',
            significado: 'Ya llegó mi coche de aplicación a la esquina, ya me voy.'
          },
          {
            quien: 'B',
            texto: '好，路上[[注意安全，到家告诉我一声]]。',
            pinyin: 'Hǎo, lùshang [[zhùyì ānquán, dào jiā gàosu wǒ yì shēng]].',
            significado: 'Órale, cuídate en el camino y me avisas cuando llegues a tu casa.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Ya oscureció y tu compañero se va en el último metro después de estudiar juntos. Despídelo pidiéndole que se cuide y te avise al llegar.',
        estructura: 'Momento o circunstancia + ，注意安全，到家告诉我一声。',
        modelo: '天黑了，回去路上注意安全，到家告诉我一声。',
        modeloPinyin: 'Tiān hēi le, huíqù lùshang zhùyì ānquán, dào jiā gàosu wǒ yì shēng.',
        modeloSignificado: 'Ya oscureció; cuídate de regreso y me avisas cuando llegues a tu casa.'
      }
    ],
    relacionados: ['qing-tiqian-gaosu-wo-yi-sheng', 'zao-dian-xiuxi-mingtian-jian']
  },
  {
    id: 'na-wo-jiu-bu-darao-nin-le',
    texto: '那我就不打扰您了',
    pinyin: 'Nà wǒ jiù bù dǎrǎo nín le',
    significado: 'Entonces ya no lo molesto más',
    funcion: 'cerrar',
    registro: 'formal',
    nivel: 'HSK4',
    uso: {
      registro: 'Formal y considerado. Con alguien de tu edad o en confianza se dice «那我就不打扰你了» o «你先忙吧» («Sigue en lo tuyo»).',
      situacion: 'Cuando ya recibiste respuesta en la oficina de un profesor, terminaste una llamada de consulta o ves que la otra persona está muy ocupada.',
      conQuienSi: 'Profesores, jefes, personal administrativo, adultos mayores, clientes.',
      conQuienNo: 'Al despedirte de un amigo que te invitó a su casa a cenar: sonaría como si hubieras sido una carga toda la noche.'
    },
    porQue: 'Es la pareja exacta de «抱歉，打扰您一下»: abres reconociendo la interrupción y cierras devolviéndole su tiempo al otro. El «就…了» marca que das por terminada tu visita para dejarlo seguir con sus pendientes.',
    descomposicion: [
      { hanzi: '那', pinyin: 'nà', significado: 'entonces' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '就', pinyin: 'jiù', significado: 'ya / pues' },
      { hanzi: '不', pinyin: 'bù', significado: 'no' },
      { hanzi: '打扰', pinyin: 'dǎrǎo', significado: 'interrumpir / molestar' },
      { hanzi: '您', pinyin: 'nín', significado: 'a usted' },
      { hanzi: '了', pinyin: 'le', significado: 'marca el cierre de la acción' }
    ],
    contexto: [
      {
        titulo: 'Saliendo del cubículo del profesor',
        lineas: [
          {
            quien: 'A',
            texto: '材料我都收下了，看完以后下周给你回复。',
            pinyin: 'Cáiliào wǒ dōu shōuxià le, kànwán yǐhòu xià zhōu gěi nǐ huífù.',
            significado: 'Ya recibí todos tus documentos; en cuanto los revise te doy respuesta la próxima semana.'
          },
          {
            quien: 'B',
            texto: '好的，谢谢老师，[[那我就不打扰您了]]，您先忙。',
            pinyin: 'Hǎo de, xièxie lǎoshī, [[nà wǒ jiù bù dǎrǎo nín le]], nín xiān máng.',
            significado: 'Muy bien, gracias profesor; entonces ya no lo molesto más, siga con sus cosas.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Le llamaste a una profesora para aclarar cómo corregir tu ensayo y ya te explicó todo con paciencia. Agradece y cierra la llamada.',
        estructura: 'Confirmar que quedó claro + ，谢谢您 + motivo + ，那我就不打扰您了。',
        modelo: '明白怎么修改了，谢谢您耐心解答，那我就不打扰您了。',
        modeloPinyin: 'Míngbai zěnme xiūgǎi le, xièxie nín nàixīn jiědá, nà wǒ jiù bù dǎrǎo nín le.',
        modeloSignificado: 'Ya entendí cómo corregirlo; gracias por explicarme con tanta paciencia, entonces ya no la molesto más.'
      }
    ],
    relacionados: ['baoqian-darao-nin-yi-xia', 'jintian-zhen-de-feichang-ganxie-nin']
  },
  {
    id: 'shijian-bu-zao-le-wo-gai-huiqu-le',
    texto: '时间不早了，我该回去了',
    pinyin: 'Shíjiān bù zǎo le, wǒ gāi huíqù le',
    significado: 'Ya se hizo tarde, ya me tengo que regresar',
    funcion: 'cerrar',
    registro: 'neutro',
    nivel: 'HSK2',
    uso: {
      registro: 'Neutro. En visitas muy formales añade primero un agradecimiento: «今天玩得很开心，不过时间不早了，我也该回去了».',
      situacion: 'Para levantarte con tacto después de una cena, una visita o una plática larga cuando ya es hora de retirarse.',
      conQuienSi: 'Anfitriones, amigos, familiares, compañeros de trabajo en una comida.',
      conQuienNo: 'En medio de una junta laboral que aún no termina: ahí no eres tú quien decide irse por la hora sin consultar.'
    },
    porQue: 'Decir directamente «我想回家了» («ya me quiero ir a mi casa») puede sonar aburrido o cortante. Decir «时间不早了» («el tiempo ya no es temprano») echa la culpa al reloj, y «该» («ya toca / ya va siendo hora») presenta la partida como algo inevitable y educado.',
    descomposicion: [
      { hanzi: '时间', pinyin: 'shíjiān', significado: 'hora / tiempo' },
      { hanzi: '不', pinyin: 'bù', significado: 'no' },
      { hanzi: '早', pinyin: 'zǎo', significado: 'temprano' },
      { hanzi: '了', pinyin: 'le', significado: 'ya (cambio de estado)' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '该', pinyin: 'gāi', significado: 'tocar / deber ya' },
      { hanzi: '回去', pinyin: 'huíqù', significado: 'regresar' },
      { hanzi: '了', pinyin: 'le', significado: 'marca lo inminente' }
    ],
    contexto: [
      {
        titulo: 'Después de cenar en casa de unos amigos',
        lineas: [
          {
            quien: 'A',
            texto: '再坐一会儿吧，我再切点水果。',
            pinyin: 'Zài zuò yíhuìr ba, wǒ zài qiē diǎn shuǐguǒ.',
            significado: 'Quédate otro ratito, ahorita parto un poco más de fruta.'
          },
          {
            quien: 'B',
            texto: '不用了，[[时间不早了，我该回去了]]，明天还要早起上班呢。',
            pinyin: 'Búyòng le, [[shíjiān bù zǎo le, wǒ gāi huíqù le]], míngtiān hái yào zǎoqǐ shàngbān ne.',
            significado: 'No hace falta, ya se hizo tarde y ya me tengo que regresar; mañana todavía me toca madrugar al trabajo.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Estuviste platicando en el departamento de un compañero y ya casi pasa el último camión. Despídete con amabilidad.',
        estructura: 'Motivo de transporte o compromiso + ，时间不早了，我该回去了。',
        modelo: '末班车快到了，时间不早了，我该回去了。',
        modeloPinyin: 'Mòbānchē kuài dào le, shíjiān bù zǎo le, wǒ gāi huíqù le.',
        modeloSignificado: 'Ya casi llega el último camión; ya se hizo tarde, ya me tengo que regresar.'
      }
    ],
    relacionados: ['zhuyi-anquan-dao-jia-gaosu-wo-yi-sheng', 'zao-dian-xiuxi-mingtian-jian']
  },
  {
    id: 'zao-dian-xiuxi-mingtian-jian',
    texto: '早点休息，明天见',
    pinyin: 'Zǎo diǎn xiūxi, míngtiān jiàn',
    significado: 'Descansa temprano, nos vemos mañana',
    funcion: 'cerrar',
    registro: 'informal',
    nivel: 'HSK2',
    uso: {
      registro: 'Informal y cercano. Con un profesor o jefe de noche se cambia a «老师您早点休息，明天见» (Lǎoshī nín zǎo diǎn xiūxi, míngtiān jiàn).',
      situacion: 'Para cerrar una conversación por mensaje en la noche o despedirse al salir de una sesión nocturna sabiendo que se ven al día siguiente.',
      conQuienSi: 'Compañeros de clase, amigos, roomies, pareja, colegas con quienes trabajas a diario.',
      conQuienNo: 'Si no se van a ver mañana (cambia «明天见» por «晚安» o «周末见») o si es mediodía.'
    },
    porQue: '«早点» viene de «早一点» («un poco más temprano»). En chino «早点休息» funciona como un «descansa» lleno de afecto cotidiano, mucho más natural entre amigos y compañeros que un «晚安» (wǎn\'ān) de película.',
    descomposicion: [
      { hanzi: '早点', pinyin: 'zǎo diǎn', significado: 'más temprano / a buena hora' },
      { hanzi: '休息', pinyin: 'xiūxi', significado: 'descansar' },
      { hanzi: '明天', pinyin: 'míngtiān', significado: 'mañana' },
      { hanzi: '见', pinyin: 'jiàn', significado: 'verse' }
    ],
    contexto: [
      {
        titulo: 'Último mensaje antes de dormir',
        lineas: [
          {
            quien: 'A',
            texto: '明天的演示文稿我已经发到你邮箱了，明天早上咱们再过一遍。',
            pinyin: 'Míngtiān de yǎnshì wéngǎo wǒ yǐjīng fā dào nǐ yóuxiāng le, míngtiān zǎoshang zánmen zài guò yí biàn.',
            significado: 'Ya te mandé la presentación de mañana a tu correo; mañana en la mañana le damos otra repasada.'
          },
          {
            quien: 'B',
            texto: '收到！你也别熬夜了，[[早点休息，明天见]]。',
            pinyin: 'Shōudào! Nǐ yě bié áoyè le, [[zǎo diǎn xiūxi, míngtiān jiàn]].',
            significado: '¡Recibido! Tú tampoco te desveles, descansa temprano, nos vemos mañana.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Terminaste de ensayar un diálogo tarde en la noche con tu pareja de clase. Dile que practicaron bien y despídete hasta mañana.',
        estructura: 'Comentario breve sobre la sesión + ，早点休息，明天见！',
        modelo: '今晚练得不错，早点休息，明天见！',
        modeloPinyin: 'Jīnwǎn liàn de búcuò, zǎo diǎn xiūxi, míngtiān jiàn!',
        modeloSignificado: 'Esta noche practicamos muy bien; descansa temprano, ¡nos vemos mañana!'
      }
    ],
    relacionados: ['shijian-bu-zao-le-wo-gai-huiqu-le', 'xian-zheyang-ba-wo-xian-qu-mang-le']
  },
  {
    id: 'xian-zheyang-ba-wo-xian-qu-mang-le',
    texto: '先这样吧，我先去忙了',
    pinyin: 'Xiān zhèyàng ba, wǒ xiān qù máng le',
    significado: 'Le dejamos así por ahorita, voy a seguir con mis cosas',
    funcion: 'cerrar',
    registro: 'informal',
    nivel: 'HSK3',
    uso: {
      registro: 'Informal y muy común en chat o teléfono. En un correo o llamada formal usa «那我们先说到这里，有需要再联系» («Lo dejamos aquí por ahora, cualquier cosa seguimos en contacto»).',
      situacion: 'Cuando ya resolvieron lo básico en una llamada o conversación por chat y necesitas cortar amablemente para volver a trabajar o estudiar.',
      conQuienSi: 'Amigos, compañeros de clase, colegas de confianza, familiares.',
      conQuienNo: 'Con un cliente molesto o en una junta formal con directivos.'
    },
    porQue: 'En español cuesta cortar una llamada sin sonar seco, pero en chino «先这样吧» («por lo pronto así») + «我先去忙了» («yo ya voy a ocuparme de lo mío») es el botón estándar de salida cordial: nadie se ofende porque todos entienden que hay pendientes.',
    descomposicion: [
      { hanzi: '先', pinyin: 'xiān', significado: 'por lo pronto / primero' },
      { hanzi: '这样', pinyin: 'zhèyàng', significado: 'así' },
      { hanzi: '吧', pinyin: 'ba', significado: 'partícula suavizadora' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'yo' },
      { hanzi: '先', pinyin: 'xiān', significado: 'ya / por ahora' },
      { hanzi: '去', pinyin: 'qù', significado: 'ir' },
      { hanzi: '忙', pinyin: 'máng', significado: 'ocuparse / trabajar' },
      { hanzi: '了', pinyin: 'le', significado: 'marca el inicio del cambio' }
    ],
    contexto: [
      {
        titulo: 'Cerrando una llamada breve en la oficina',
        lineas: [
          {
            quien: 'A',
            texto: '地址我已经记下来了，下午直接寄过去就行。',
            pinyin: 'Dìzhǐ wǒ yǐjīng jì xiàlái le, xiàwǔ zhíjiē jì guòqù jiù xíng.',
            significado: 'Ya anoté la dirección; en la tarde lo mando directo y listo.'
          },
          {
            quien: 'B',
            texto: '好嘞，那[[先这样吧，我先去忙了]]，有变化再微信说。',
            pinyin: 'Hǎo lei, nà [[xiān zhèyàng ba, wǒ xiān qù máng le]], yǒu biànhuà zài Wēixìn shuō.',
            significado: 'Va que va, entonces le dejamos así por ahorita y me voy a hacer mis cosas; si hay cambios nos escribimos por WeChat.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Estabas chateando con un amigo en el descanso, pero ya va a empezar tu clase. Cierra la conversación prometiendo platicar después.',
        estructura: 'Motivo breve + ，先这样吧，我先去忙了，+ cierre rápido。',
        modelo: '快上课了，先这样吧，我先去忙了，回头再聊。',
        modeloPinyin: 'Kuài shàngkè le, xiān zhèyàng ba, wǒ xiān qù máng le, huítóu zài liáo.',
        modeloSignificado: 'Ya va a empezar la clase; le dejamos así por ahorita, voy a seguir en lo mío y luego platicamos.'
      }
    ],
    relacionados: ['women-baochi-lianxi', 'zao-dian-xiuxi-mingtian-jian']
  },
  {
    id: 'women-baochi-lianxi',
    texto: '我们保持联系',
    pinyin: 'Wǒmen bǎochí liánxì',
    significado: 'Seguimos en contacto',
    funcion: 'cerrar',
    registro: 'neutro',
    nivel: 'HSK4',
    uso: {
      registro: 'Neutro, válido tanto en charlas sociales como en cierres profesionales. En despedidas formales suele decirse «以后请多联系» («Sigamos en comunicación en adelante»).',
      situacion: 'Cuando conoces a alguien interesante, termina un curso o proyecto, o alguien se muda a otra ciudad.',
      conQuienSi: 'Nuevos conocidos, colegas de otras empresas, compañeros de intercambio, amigos que viajan.',
      conQuienNo: 'Si ves a la persona todos los días en el mismo escritorio: ahí basta «明天见».'
    },
    porQue: '«保持» significa «mantener sin que se pierda» (como conservar una costumbre o una distancia), y «联系» es «vínculo / contacto». Juntos expresan el deseo activo de no perder el hilo después de separarse.',
    descomposicion: [
      { hanzi: '我们', pinyin: 'wǒmen', significado: 'nosotros' },
      { hanzi: '保持', pinyin: 'bǎochí', significado: 'mantener / conservar' },
      { hanzi: '联系', pinyin: 'liánxì', significado: 'contacto / comunicación' }
    ],
    contexto: [
      {
        titulo: 'Fin del semestre de intercambio',
        lineas: [
          {
            quien: 'A',
            texto: '下周我就要回国了，这半年多亏有你照顾。',
            pinyin: 'Xià zhōu wǒ jiù yào huíguó le, zhè bàn nián duōkuī yǒu nǐ zhàogù.',
            significado: 'La próxima semana ya me regreso a mi país; este semestre me ayudaste muchísimo.'
          },
          {
            quien: 'B',
            texto: '客气什么，以后[[我们保持联系]]，来我城市玩一定告诉我！',
            pinyin: 'Kèqi shénme, yǐhòu [[wǒmen bǎochí liánxì]], lái wǒ chéngshì wán yídìng gàosu wǒ!',
            significado: 'No hay de qué, de aquí en adelante seguimos en contacto; ¡si vienes a pasear a mi ciudad avísame sin falta!'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Platicaste muy a gusto con alguien en una reunión técnica y ya intercambiaron contacto. Despídete diciendo que siguen en contacto.',
        estructura: 'Impresión del encuentro + ，+ cómo intercambiaron contacto + 我们保持联系！',
        modelo: '今天聊得很开心，加了微信以后我们保持联系！',
        modeloPinyin: 'Jīntiān liáo de hěn kāixīn, jiā le Wēixìn yǐhòu wǒmen bǎochí liánxì!',
        modeloSignificado: 'Qué gusto platicar hoy; ahora que ya nos agregamos en WeChat, ¡seguimos en contacto!'
      }
    ],
    relacionados: ['you-shi-suishi-lianxi-wo', 'xian-zheyang-ba-wo-xian-qu-mang-le']
  },
  {
    id: 'you-shi-suishi-lianxi-wo',
    texto: '有事随时联系我',
    pinyin: 'Yǒu shì suíshí liánxì wǒ',
    significado: 'Cualquier cosa contáctame cuando necesites',
    funcion: 'cerrar',
    registro: 'neutro',
    nivel: 'HSK4',
    uso: {
      registro: 'Neutro y servicial. Con un cliente importante puedes elevarlo a «如有需要，请随时与我联系» («Si necesita algo, no dude en contactarme»).',
      situacion: 'Al terminar una entrega, recibir a alguien nuevo en la ciudad o cerrar una conversación dejando abierta tu disposición para ayudar.',
      conQuienSi: 'Colegas, vecinos nuevos, clientes, estudiantes de nuevo ingreso, amigos.',
      conQuienNo: 'Si en realidad no vas a poder contestar mensajes en varios días (por vacaciones o vuelo); ahí avisa antes cuándo estarás disponible.'
    },
    porQue: '«随时» significa literalmente «siguiendo cualquier hora», es decir, a la hora que haga falta. Colocar «有事» («si hay algún asunto») al inicio funciona como una condicional tácita sin necesidad de decir «如果».',
    descomposicion: [
      { hanzi: '有', pinyin: 'yǒu', significado: 'haber / surgir' },
      { hanzi: '事', pinyin: 'shì', significado: 'asunto / necesidad' },
      { hanzi: '随时', pinyin: 'suíshí', significado: 'en cualquier momento' },
      { hanzi: '联系', pinyin: 'liánxì', significado: 'contactar' },
      { hanzi: '我', pinyin: 'wǒ', significado: 'a mí' }
    ],
    contexto: [
      {
        titulo: 'Recibiendo al nuevo compañero de departamento',
        lineas: [
          {
            quien: 'A',
            texto: '网络密码和物业电话我都写在这张纸上了。',
            pinyin: 'Wǎngluò mìmǎ hé wùyè diànhuà wǒ dōu xiě zài zhè zhāng zhǐ shàng le.',
            significado: 'La contraseña del internet y el teléfono de la administración los anoté en esta hoja.'
          },
          {
            quien: 'B',
            texto: '太周到了，以后住这儿如果遇到问题怎么办？',
            pinyin: 'Tài zhōudào le, yǐhòu zhù zhèr rúguǒ yùdào wèntí zěnme bàn?',
            significado: 'Qué atento eres, ¿y si viviendo aquí más adelante me sale algún problema qué hago?'
          },
          {
            quien: 'A',
            texto: '别客气，[[有事随时联系我]]。',
            pinyin: 'Bié kèqi, [[yǒu shì suíshí liánxì wǒ]].',
            significado: 'No te preocupes, cualquier cosa contáctame cuando necesites.'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Le entregaste un proyecto a un compañero antes de salir de viaje. Dile dónde están los archivos y que te escriba si surge cualquier duda.',
        estructura: 'Dónde quedó todo + ，如果 + posible duda + ，有事随时联系我。',
        modelo: '交接文件都在文件夹里了，如果遇到不清楚的地方，有事随时联系我。',
        modeloPinyin: 'Jiāojiē wénjiàn dōu zài wénjiànjiā lǐ le, rúguǒ yùdào bù qīngchu de dìfang, yǒu shì suíshí liánxì wǒ.',
        modeloSignificado: 'Los archivos de entrega ya están en la carpeta; si te topas con algo que no quede claro, cualquier cosa contáctame cuando necesites.'
      }
    ],
    relacionados: ['women-baochi-lianxi', 'zhe-jian-shi-jiu-baituo-ni-le']
  },
  {
    id: 'jintian-zhen-de-feichang-ganxie-nin',
    texto: '今天真的非常感谢您',
    pinyin: 'Jīntiān zhēn de fēicháng gǎnxiè nín',
    significado: 'De verdad le agradezco muchísimo por lo de hoy',
    funcion: 'cerrar',
    registro: 'formal',
    nivel: 'HSK3',
    uso: {
      registro: 'Formal y sincero. Entre amigos o compañeros cercanos suena demasiado solemne; ahí basta «今天太谢谢你了» (Jīntiān tài xièxie nǐ le).',
      situacion: 'Para cerrar una entrevista, una asesoría larga, una visita guiada o cualquier encuentro donde alguien te dedicó tiempo y atención.',
      conQuienSi: 'Profesores, entrevistadores, mentores, anfitriones mayores, médicos o funcionarios amables.',
      conQuienNo: 'Por un favor mínimo cotidiano como pasarte la sal o abrir una puerta.'
    },
    porQue: 'Mientras «谢谢» sirve para el día a día, «感谢» expresa gratitud más profunda y formal. Poner «今天» al frente enmarca toda la jornada o reunión que acaba de terminar y da un cierre redondo y respetuoso.',
    descomposicion: [
      { hanzi: '今天', pinyin: 'jīntiān', significado: 'hoy' },
      { hanzi: '真的', pinyin: 'zhēn de', significado: 'de verdad' },
      { hanzi: '非常', pinyin: 'fēicháng', significado: 'muchísimo / sumamente' },
      { hanzi: '感谢', pinyin: 'gǎnxiè', significado: 'agradecer' },
      { hanzi: '您', pinyin: 'nín', significado: 'a usted' }
    ],
    contexto: [
      {
        titulo: 'Al terminar una charla de orientación profesional',
        lineas: [
          {
            quien: 'A',
            texto: '你准备得很充分，希望这些行业经验能帮到你。',
            pinyin: 'Nǐ zhǔnbèi de hěn chōngfèn, xīwàng zhèxiē hángyè jīngyàn néng bāng dào nǐ.',
            significado: 'Viniste muy bien preparado; ojalá esta experiencia del sector te sirva.'
          },
          {
            quien: 'B',
            texto: '听完您的建议我清楚多了，[[今天真的非常感谢您]]！',
            pinyin: 'Tīngwán nín de jiànyì wǒ qīngchu duō le, [[jīntiān zhēn de fēicháng gǎnxiè nín]]!',
            significado: 'Después de escuchar sus consejos ya lo veo mucho más claro, ¡de verdad le agradezco muchísimo por lo de hoy!'
          }
        ]
      }
    ],
    practicas: [
      {
        consigna: 'Una colega con mucha experiencia dedicó tiempo de su día para explicarte todo el flujo de trabajo. Agradécele formalmente al cerrar.',
        estructura: 'Lo que hizo por ti + ，今天真的非常感谢您。',
        modelo: '您抽出这么多时间带我熟悉流程，今天真的非常感谢您。',
        modeloPinyin: 'Nín chōuchū zhème duō shíjiān dài wǒ shúxī liúchéng, jīntiān zhēn de fēicháng gǎnxiè nín.',
        modeloSignificado: 'Sacó tanto tiempo para enseñarme el proceso; de verdad le agradezco muchísimo por lo de hoy.'
      }
    ],
    relacionados: ['na-wo-jiu-bu-darao-nin-le', 'gei-nin-tian-mafan-le']
  }
]);
