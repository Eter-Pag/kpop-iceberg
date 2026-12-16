export const FPS = 30;
export const DURACION_TOTAL_SEG = 392;

export interface Segmento {
  archivo: string;
  duracionSeg: number;
  etiqueta: string;
  texto: string;
}

export interface Escena {
  nivel: number;
  etiqueta: string;
  nombre: string;
  dato: string;
  color: string;
  duracionSeg: number;
  segmentos: Segmento[];
}

export const ESCENAS: Escena[] = [
  {
    "nivel": 0,
    "etiqueta": "EL ICEBERG DEL K-POP",
    "nombre": "De la superficie al fondo",
    "dato": "9 niveles · lo que todos conocen y lo que casi nadie cuenta",
    "color": "#7dd3fc",
    "duracionSeg": 20,
    "segmentos": [
      {
        "archivo": "seg-n1-bts.mp4",
        "duracionSeg": 20,
        "etiqueta": "El iceberg del K-pop",
        "texto": "Todo el mundo conoce la punta del iceberg: los estadios llenos, los récords, las canciones que suenan en todo el planeta. Pero el K-pop es mucho más profundo que eso. Hoy vamos a bajar nivel por nivel, desde lo que todos conocen hasta lo que casi nadie se atreve a contar. Agárrate, porque el agua se pone fría."
      }
    ]
  },
  {
    "nivel": 1,
    "etiqueta": "NIVEL 1",
    "nombre": "La superficie",
    "dato": "BTS · BLACKPINK · TWICE · Stray Kids · SEVENTEEN · PSY",
    "color": "#38bdf8",
    "duracionSeg": 35,
    "segmentos": [
      {
        "archivo": "seg-n1-bts.mp4",
        "duracionSeg": 9.3,
        "etiqueta": "BTS",
        "texto": "Nivel uno: la superficie. Esto es lo que ve cualquiera que enciende la televisión. BTS, el grupo que llenó estadios en tres continentes y llevó el coreano a lo más alto de las listas mundiales."
      },
      {
        "archivo": "seg-n1-blackpink.mp4",
        "duracionSeg": 4.52,
        "etiqueta": "BLACKPINK",
        "texto": "BLACKPINK, con Coachella, moda de lujo y miles de millones de reproducciones."
      },
      {
        "archivo": "seg-n1-twice.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "TWICE",
        "texto": "TWICE,"
      },
      {
        "archivo": "seg-n1-straykids.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "Stray Kids",
        "texto": "Stray Kids"
      },
      {
        "archivo": "seg-n1-seventeen.mp4",
        "duracionSeg": 3.01,
        "etiqueta": "SEVENTEEN",
        "texto": "y SEVENTEEN, máquinas de ventas y giras mundiales."
      },
      {
        "archivo": "seg-n1-psy.mp4",
        "duracionSeg": 13.17,
        "etiqueta": "PSY",
        "texto": "Y PSY, el hombre que en 2012 rompió internet con Gangnam Style y abrió la puerta para todos los demás. Si solo conoces este nivel, conoces la foto. Pero la foto es solo la punta."
      }
    ]
  },
  {
    "nivel": 2,
    "etiqueta": "NIVEL 2",
    "nombre": "Bajo la superficie",
    "dato": "aespa · NewJeans · IVE · LE SSERAFIM · ENHYPEN · (G)I-DLE",
    "color": "#0ea5e9",
    "duracionSeg": 33,
    "segmentos": [
      {
        "archivo": "seg-n2-aespa.mp4",
        "duracionSeg": 9.37,
        "etiqueta": "aespa",
        "texto": "Nivel dos: justo bajo la superficie. Aquí viven los grupos que dominan el presente. aespa, con su concepto de avatares y mundos virtuales."
      },
      {
        "archivo": "seg-n2-newjeans.mp4",
        "duracionSeg": 5.3,
        "etiqueta": "NewJeans",
        "texto": "NewJeans, que cambió el sonido del K-pop con canciones cortas y estética Y2K."
      },
      {
        "archivo": "seg-n2-ive.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "IVE",
        "texto": "IVE"
      },
      {
        "archivo": "seg-n2-lesserafim.mp4",
        "duracionSeg": 3.26,
        "etiqueta": "LE SSERAFIM",
        "texto": "y LE SSERAFIM, reinas de las listas coreanas."
      },
      {
        "archivo": "seg-n2-enhypen.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "ENHYPEN",
        "texto": "ENHYPEN, TXT, ITZY"
      },
      {
        "archivo": "seg-n2-gidle.mp4",
        "duracionSeg": 10.07,
        "etiqueta": "(G)I-DLE",
        "texto": "y (G)I-DLE, que llenan arenas en Asia, América y Europa. Son famosos, sí, pero todavía hay millones de personas que no saben ni sus nombres. Y eso que apenas hemos empezado a bajar."
      }
    ]
  },
  {
    "nivel": 3,
    "etiqueta": "NIVEL 3",
    "nombre": "Lo que conocen los fans",
    "dato": "EXO · Red Velvet · NCT · GOT7 · MAMAMOO · ATEEZ · BABYMONSTER",
    "color": "#3b82f6",
    "duracionSeg": 38,
    "segmentos": [
      {
        "archivo": "seg-n3-exo.mp4",
        "duracionSeg": 9.6,
        "etiqueta": "EXO",
        "texto": "Nivel tres: lo que conocen los fans de verdad. EXO, los reyes de la tercera generación, con ventas millonarias y el legendario Growl."
      },
      {
        "archivo": "seg-n3-redvelvet.mp4",
        "duracionSeg": 3.76,
        "etiqueta": "Red Velvet",
        "texto": "Red Velvet, con su doble concepto dulce y oscuro."
      },
      {
        "archivo": "seg-n3-nct.mp4",
        "duracionSeg": 4.59,
        "etiqueta": "NCT",
        "texto": "NCT, el proyecto infinito de SM con subunidades en varios países."
      },
      {
        "archivo": "seg-n3-got7.mp4",
        "duracionSeg": 5.01,
        "etiqueta": "GOT7",
        "texto": "GOT7, que dejó su agencia y se quedó con su propio nombre."
      },
      {
        "archivo": "seg-n3-mamamoo.mp4",
        "duracionSeg": 3.34,
        "etiqueta": "MAMAMOO",
        "texto": "MAMAMOO, las voces más respetadas de la industria."
      },
      {
        "archivo": "seg-n3-ateez.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "ATEEZ",
        "texto": "ATEEZ, NMIXX, RIIZE"
      },
      {
        "archivo": "seg-n3-babymonster.mp4",
        "duracionSeg": 9.2,
        "etiqueta": "BABYMONSTER",
        "texto": "y BABYMONSTER, la nueva ola que ya compite con los grandes. Si llegaste hasta aquí, ya no eres un espectador casual. Eres parte del fandom."
      }
    ]
  },
  {
    "nivel": 4,
    "etiqueta": "NIVEL 4",
    "nombre": "Las leyendas",
    "dato": "BIGBANG · Girls' Generation · Super Junior · SHINee · 2NE1 · Wonder Girls · TVXQ · BoA",
    "color": "#6366f1",
    "duracionSeg": 42,
    "segmentos": [
      {
        "archivo": "seg-n4-bigbang.mp4",
        "duracionSeg": 9.38,
        "etiqueta": "BIGBANG",
        "texto": "Nivel cuatro: las leyendas, los que construyeron todo esto. BIGBANG, los reyes originales, con G-Dragon como el primer idol autor total."
      },
      {
        "archivo": "seg-n4-snsd.mp4",
        "duracionSeg": 6.26,
        "etiqueta": "Girls' Generation",
        "texto": "Girls' Generation, el grupo de la nación, cuyo Gee cambió la historia en 2009."
      },
      {
        "archivo": "seg-n4-superjunior.mp4",
        "duracionSeg": 2.68,
        "etiqueta": "Super Junior",
        "texto": "Super Junior, pioneros del fandom global."
      },
      {
        "archivo": "seg-n4-shinee.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "SHINee",
        "texto": "SHINee, los príncipes del escenario."
      },
      {
        "archivo": "seg-n4-2ne1.mp4",
        "duracionSeg": 4.91,
        "etiqueta": "2NE1",
        "texto": "2NE1, las reinas que rompieron el molde de la idol perfecta."
      },
      {
        "archivo": "seg-n4-wondergirls.mp4",
        "duracionSeg": 4.47,
        "etiqueta": "Wonder Girls",
        "texto": "Wonder Girls, las primeras en entrar al Billboard Hot 100."
      },
      {
        "archivo": "seg-n4-tvxq.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "TVXQ",
        "texto": "TVXQ, los dioses del este."
      },
      {
        "archivo": "seg-n4-boa.mp4",
        "duracionSeg": 9.3,
        "etiqueta": "BoA",
        "texto": "Y BoA, la artista que abrió Japón para el K-pop cuando nadie más podía. Sin ellos, nada de lo de arriba existiría."
      }
    ]
  },
  {
    "nivel": 5,
    "etiqueta": "NIVEL 5",
    "nombre": "El sistema trainee",
    "dato": "Audiciones · entrenamiento · dietas · dormitorios",
    "color": "#8b5cf6",
    "duracionSeg": 39,
    "segmentos": [
      {
        "archivo": "seg-n5-audiciones.mp4",
        "duracionSeg": 14.14,
        "etiqueta": "Audiciones",
        "texto": "Nivel cinco: el sistema trainee. Aquí el agua ya está fría. Antes de debutar, un idol pasa años dentro de una fábrica de estrellas. Audiciones con miles de aspirantes para unos pocos puestos."
      },
      {
        "archivo": "seg-n5-entrenamiento.mp4",
        "duracionSeg": 4.71,
        "etiqueta": "Entrenamiento",
        "texto": "Jornadas de entrenamiento de diez, doce horas: canto, baile, idiomas, modales."
      },
      {
        "archivo": "seg-n5-dormitorios.mp4",
        "duracionSeg": 6.0,
        "etiqueta": "Dormitorios y dietas",
        "texto": "Dietas controladas, peso vigilado, dormitorios compartidos y una regla de oro: nada de parejas."
      },
      {
        "archivo": "seg-n5-evaluacion.mp4",
        "duracionSeg": 14.15,
        "etiqueta": "Evaluación",
        "texto": "La mayoría nunca debuta. Entran a los once, doce, trece años, y solo una fracción llega al escenario. Lo que ves en tres minutos de videoclip costó años de vida que nadie grabó."
      }
    ]
  },
  {
    "nivel": 6,
    "etiqueta": "NIVEL 6",
    "nombre": "La deuda",
    "dato": "Contratos de 7 años · deuda de trainee · salidas forzadas",
    "color": "#a855f7",
    "duracionSeg": 44,
    "segmentos": [
      {
        "archivo": "seg-n6-tvxq2009.mp4",
        "duracionSeg": 21.81,
        "etiqueta": "TVXQ · 2009",
        "texto": "Nivel seis: la deuda. Debutar no significa ganar dinero. Significa empezar a pagar. Las agencias descuentan de las ganancias del artista los años de entrenamiento, la ropa, los videoclips, hasta las cirugías. En 2009, tres miembros de TVXQ demandaron a su agencia por contratos de trece años que la prensa coreana llamó, sin metáforas, contratos esclavos."
      },
      {
        "archivo": "seg-n6-sieteanos.mp4",
        "duracionSeg": 12.07,
        "etiqueta": "La maldición de los 7 años",
        "texto": "El escándalo obligó a limitar los contratos a siete años. De ahí nació la famosa maldición de los siete años: el momento en que la mayoría de los grupos se separa."
      },
      {
        "archivo": "seg-n6-jessica.mp4",
        "duracionSeg": 4.28,
        "etiqueta": "Jessica",
        "texto": "Y las salidas forzadas, como la de Jessica de Girls' Generation"
      },
      {
        "archivo": "seg-n6-wonho.mp4",
        "duracionSeg": 5.84,
        "etiqueta": "Wonho",
        "texto": "o la de Wonho de MONSTA X, mostraron que ni siquiera el éxito te protege."
      }
    ]
  },
  {
    "nivel": 7,
    "etiqueta": "NIVEL 7",
    "nombre": "Los escándalos",
    "dato": "Produce 101 · sajaegi · Burning Sun · sasaengs · Dispatch",
    "color": "#ef4444",
    "duracionSeg": 49,
    "segmentos": [
      {
        "archivo": "seg-n7-producex.mp4",
        "duracionSeg": 13.4,
        "etiqueta": "Produce 101",
        "texto": "Nivel siete: los escándalos. En 2019 se descubrió que los votos del programa Produce 101 habían sido manipulados: productores alteraron los resultados finales y destruyeron la carrera de aprendices que habían ganado su puesto limpiamente."
      },
      {
        "archivo": "seg-n7-x1.mp4",
        "duracionSeg": 4.21,
        "etiqueta": "X1",
        "texto": "El grupo X1 se disolvió a los cinco meses de debutar."
      },
      {
        "archivo": "seg-n7-sajaegi.mp4",
        "duracionSeg": 6.51,
        "etiqueta": "Sajaegi",
        "texto": "El sajaegi, la compra masiva de álbumes para inflar listas, lleva décadas siendo un secreto a voces."
      },
      {
        "archivo": "seg-n7-burningsun.mp4",
        "duracionSeg": 11.1,
        "etiqueta": "Burning Sun",
        "texto": "Y en 2019, el caso Burning Sun destapó una red de corrupción, sobornos y cámaras ocultas alrededor de un club de Gangnam que salpicó a idols, empresarios y policías."
      },
      {
        "archivo": "seg-n7-sasaengs.mp4",
        "duracionSeg": 4.59,
        "etiqueta": "Sasaengs",
        "texto": "Súmale las sasaengs, fans que acosan a los artistas en sus casas,"
      },
      {
        "archivo": "seg-n7-dispatch.mp4",
        "duracionSeg": 9.19,
        "etiqueta": "Dispatch",
        "texto": "y a Dispatch, el medio que convierte la vida privada de los idols en espectáculo. Aquí el iceberg ya no es música. Es poder."
      }
    ]
  },
  {
    "nivel": 8,
    "etiqueta": "NIVEL 8",
    "nombre": "El costo humano",
    "dato": "Salud mental · acoso interno · Ladies' Code",
    "color": "#f43f5e",
    "duracionSeg": 45,
    "segmentos": [
      {
        "archivo": "seg-n8-jonghyun.mp4",
        "duracionSeg": 12.8,
        "etiqueta": "SHINee · Jonghyun",
        "texto": "Nivel ocho: el costo humano. Este es el nivel más duro. La presión por la perfección, el acoso en redes y la vigilancia constante han tenido consecuencias reales. Jonghyun, de SHINee, en 2017."
      },
      {
        "archivo": "seg-n8-sulli.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "Sulli · f(x)",
        "texto": "Sulli"
      },
      {
        "archivo": "seg-n8-goohara.mp4",
        "duracionSeg": 8.15,
        "etiqueta": "Goo Hara · KARA",
        "texto": "y Goo Hara, en 2019. Tres pérdidas que obligaron a Corea a mirar de frente la salud mental de sus estrellas."
      },
      {
        "archivo": "seg-n8-tara.mp4",
        "duracionSeg": 5.43,
        "etiqueta": "T-ARA",
        "texto": "El acoso dentro de los propios grupos destruyó a T-ARA en su mejor momento"
      },
      {
        "archivo": "seg-n8-april.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "APRIL",
        "texto": "y hundió a APRIL años después."
      },
      {
        "archivo": "seg-n8-ladiescode.mp4",
        "duracionSeg": 13.62,
        "etiqueta": "Ladies' Code",
        "texto": "Y en 2014, el accidente de Ladies' Code, en el que murieron EunB y RiSe, recordó que detrás de cada agenda imposible hay personas agotadas viajando de madrugada. Nada de esto sale en los videoclips. Pero es parte de la historia."
      }
    ]
  },
  {
    "nivel": 9,
    "etiqueta": "NIVEL 9",
    "nombre": "El fondo",
    "dato": "Lost media · X1 · BESTie · WA$$UP · casos sin resolver",
    "color": "#facc15",
    "duracionSeg": 47,
    "segmentos": [
      {
        "archivo": "seg-n9-x1fondo.mp4",
        "duracionSeg": 11.75,
        "etiqueta": "Lost media",
        "texto": "Nivel nueve: el fondo. Aquí vive el lost media: videoclips que nunca se publicaron, demos filtradas que las agencias borran en horas, grupos nugu que debutaron y desaparecieron sin dejar rastro."
      },
      {
        "archivo": "seg-n9-bestie.mp4",
        "duracionSeg": 4.93,
        "etiqueta": "BESTie",
        "texto": "BESTie, cuyo sello quebró en 2018 y nunca más se supo de ellas."
      },
      {
        "archivo": "seg-n9-wassup.mp4",
        "duracionSeg": 2.5,
        "etiqueta": "WA$$UP",
        "texto": "WA$$UP, que terminó en demandas."
      },
      {
        "archivo": "seg-n9-nugu.mp4",
        "duracionSeg": 27.82,
        "etiqueta": "Grupos nugu",
        "texto": "Cientos de grupos que entrenaron años para una sola canción. Y casos que siguen sin resolverse del todo, enterrados entre rumores y archivos borrados. Este es el fondo del iceberg: lo que la industria no quiere que veas y lo que los fans se niegan a olvidar. Ahora dime en los comentarios: ¿hasta qué nivel llegaste tú? Si te gusta este formato, el próximo iceberg puede ser el de los solistas. Suscríbete, porque seguimos bajando."
      }
    ]
  }
];
