export const FPS = 30;
export const DURACION_TOTAL_SEG = 392;

export interface Palabra {
  t: string;
  inicio: number;
}

export interface Segmento {
  archivo: string;
  duracionSeg: number;
  etiqueta: string;
  texto: string;
  palabras: Palabra[];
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
        "texto": "Todo el mundo conoce la punta del iceberg: los estadios llenos, los récords, las canciones que suenan en todo el planeta. Pero el K-pop es mucho más profundo que eso. Hoy vamos a bajar nivel por nivel, desde lo que todos conocen hasta lo que casi nadie se atreve a contar. Agárrate, porque el agua se pone fría.",
        "palabras": [
          {
            "t": "Todo",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.22
          },
          {
            "t": "mundo",
            "inicio": 0.42
          },
          {
            "t": "conoce",
            "inicio": 0.66
          },
          {
            "t": "la",
            "inicio": 1.12
          },
          {
            "t": "punta",
            "inicio": 1.28
          },
          {
            "t": "del",
            "inicio": 1.66
          },
          {
            "t": "iceberg:",
            "inicio": 1.84
          },
          {
            "t": "los",
            "inicio": 2.64
          },
          {
            "t": "estadios",
            "inicio": 2.76
          },
          {
            "t": "llenos,",
            "inicio": 3.22
          },
          {
            "t": "los",
            "inicio": 3.96
          },
          {
            "t": "récords,",
            "inicio": 4.1
          },
          {
            "t": "las",
            "inicio": 5.0
          },
          {
            "t": "canciones",
            "inicio": 5.1
          },
          {
            "t": "que",
            "inicio": 5.4
          },
          {
            "t": "suenan",
            "inicio": 5.64
          },
          {
            "t": "en",
            "inicio": 5.92
          },
          {
            "t": "todo",
            "inicio": 6.14
          },
          {
            "t": "el",
            "inicio": 6.38
          },
          {
            "t": "planeta.",
            "inicio": 6.58
          },
          {
            "t": "Pero",
            "inicio": 7.44
          },
          {
            "t": "el",
            "inicio": 7.66
          },
          {
            "t": "K-pop",
            "inicio": 7.82
          },
          {
            "t": "es",
            "inicio": 8.2
          },
          {
            "t": "mucho",
            "inicio": 8.5
          },
          {
            "t": "más",
            "inicio": 8.92
          },
          {
            "t": "profundo",
            "inicio": 9.2
          },
          {
            "t": "que",
            "inicio": 9.72
          },
          {
            "t": "eso.",
            "inicio": 9.92
          },
          {
            "t": "Hoy",
            "inicio": 10.76
          },
          {
            "t": "vamos",
            "inicio": 10.98
          },
          {
            "t": "a",
            "inicio": 11.22
          },
          {
            "t": "bajar",
            "inicio": 11.38
          },
          {
            "t": "nivel",
            "inicio": 11.7
          },
          {
            "t": "por",
            "inicio": 12.06
          },
          {
            "t": "nivel,",
            "inicio": 12.3
          },
          {
            "t": "desde",
            "inicio": 12.98
          },
          {
            "t": "lo",
            "inicio": 13.16
          },
          {
            "t": "que",
            "inicio": 13.34
          },
          {
            "t": "todos",
            "inicio": 13.46
          },
          {
            "t": "conocen",
            "inicio": 13.7
          },
          {
            "t": "hasta",
            "inicio": 14.36
          },
          {
            "t": "lo",
            "inicio": 14.72
          },
          {
            "t": "que",
            "inicio": 14.86
          },
          {
            "t": "casi",
            "inicio": 14.98
          },
          {
            "t": "nadie",
            "inicio": 15.24
          },
          {
            "t": "se",
            "inicio": 15.72
          },
          {
            "t": "atreve",
            "inicio": 15.94
          },
          {
            "t": "a",
            "inicio": 16.3
          },
          {
            "t": "contar.",
            "inicio": 16.42
          },
          {
            "t": "Agárrate,",
            "inicio": 17.32
          },
          {
            "t": "porque",
            "inicio": 18.24
          },
          {
            "t": "el",
            "inicio": 18.46
          },
          {
            "t": "agua",
            "inicio": 18.64
          },
          {
            "t": "se",
            "inicio": 18.82
          },
          {
            "t": "pone",
            "inicio": 19.04
          },
          {
            "t": "fría.",
            "inicio": 19.38
          }
        ]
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
        "duracionSeg": 12.86,
        "etiqueta": "BTS",
        "texto": "Nivel uno: la superficie. Esto es lo que ve cualquiera que enciende la televisión. BTS, el grupo que llenó estadios en tres continentes y llevó el coreano a lo más alto de las listas mundiales.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.02
          },
          {
            "t": "uno:",
            "inicio": 0.38
          },
          {
            "t": "la",
            "inicio": 1.2
          },
          {
            "t": "superficie.",
            "inicio": 1.3
          },
          {
            "t": "Esto",
            "inicio": 2.5
          },
          {
            "t": "es",
            "inicio": 2.82
          },
          {
            "t": "lo",
            "inicio": 2.96
          },
          {
            "t": "que",
            "inicio": 3.06
          },
          {
            "t": "ve",
            "inicio": 3.16
          },
          {
            "t": "cualquiera",
            "inicio": 3.3
          },
          {
            "t": "que",
            "inicio": 3.92
          },
          {
            "t": "enciende",
            "inicio": 4.1
          },
          {
            "t": "la",
            "inicio": 4.44
          },
          {
            "t": "televisión.",
            "inicio": 4.58
          },
          {
            "t": "BTS,",
            "inicio": 5.54
          },
          {
            "t": "el",
            "inicio": 6.64
          },
          {
            "t": "grupo",
            "inicio": 6.8
          },
          {
            "t": "que",
            "inicio": 7.0
          },
          {
            "t": "llenó",
            "inicio": 7.22
          },
          {
            "t": "estadios",
            "inicio": 7.48
          },
          {
            "t": "en",
            "inicio": 7.94
          },
          {
            "t": "tres",
            "inicio": 8.18
          },
          {
            "t": "continentes",
            "inicio": 8.4
          },
          {
            "t": "y",
            "inicio": 9.08
          },
          {
            "t": "llevó",
            "inicio": 9.52
          },
          {
            "t": "el",
            "inicio": 9.8
          },
          {
            "t": "coreano",
            "inicio": 9.88
          },
          {
            "t": "a",
            "inicio": 10.26
          },
          {
            "t": "lo",
            "inicio": 10.38
          },
          {
            "t": "más",
            "inicio": 10.5
          },
          {
            "t": "alto",
            "inicio": 10.84
          },
          {
            "t": "de",
            "inicio": 11.1
          },
          {
            "t": "las",
            "inicio": 11.28
          },
          {
            "t": "listas",
            "inicio": 11.42
          },
          {
            "t": "mundiales.",
            "inicio": 11.8
          }
        ]
      },
      {
        "archivo": "seg-n1-blackpink.mp4",
        "duracionSeg": 4.32,
        "etiqueta": "BLACKPINK",
        "texto": "BLACKPINK, con Coachella, moda de lujo y miles de millones de reproducciones.",
        "palabras": [
          {
            "t": "BLACKPINK,",
            "inicio": 0.0
          },
          {
            "t": "con",
            "inicio": 0.9
          },
          {
            "t": "Coachella,",
            "inicio": 1.02
          },
          {
            "t": "moda",
            "inicio": 1.84
          },
          {
            "t": "de",
            "inicio": 2.12
          },
          {
            "t": "lujo",
            "inicio": 2.22
          },
          {
            "t": "y",
            "inicio": 2.62
          },
          {
            "t": "miles",
            "inicio": 2.8
          },
          {
            "t": "de",
            "inicio": 3.16
          },
          {
            "t": "millones",
            "inicio": 3.36
          },
          {
            "t": "de",
            "inicio": 3.7
          },
          {
            "t": "reproducciones.",
            "inicio": 3.92
          }
        ]
      },
      {
        "archivo": "seg-n1-twice.mp4",
        "duracionSeg": 1.05,
        "etiqueta": "TWICE",
        "texto": "TWICE,",
        "palabras": [
          {
            "t": "TWICE,",
            "inicio": 0.7
          }
        ]
      },
      {
        "archivo": "seg-n1-straykids.mp4",
        "duracionSeg": 0.93,
        "etiqueta": "Stray Kids",
        "texto": "Stray Kids",
        "palabras": [
          {
            "t": "Stray",
            "inicio": 0.45
          },
          {
            "t": "Kids",
            "inicio": 0.67
          }
        ]
      },
      {
        "archivo": "seg-n1-seventeen.mp4",
        "duracionSeg": 3.8,
        "etiqueta": "SEVENTEEN",
        "texto": "y SEVENTEEN, máquinas de ventas y giras mundiales.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "SEVENTEEN,",
            "inicio": 0.26
          },
          {
            "t": "máquinas",
            "inicio": 1.2
          },
          {
            "t": "de",
            "inicio": 1.68
          },
          {
            "t": "ventas",
            "inicio": 1.82
          },
          {
            "t": "y",
            "inicio": 2.26
          },
          {
            "t": "giras",
            "inicio": 2.46
          },
          {
            "t": "mundiales.",
            "inicio": 2.82
          }
        ]
      },
      {
        "archivo": "seg-n1-psy.mp4",
        "duracionSeg": 12.04,
        "etiqueta": "PSY",
        "texto": "Y PSY, el hombre que en 2012 rompió internet con Gangnam Style y abrió la puerta para todos los demás. Si solo conoces este nivel, conoces la foto. Pero la foto es solo la punta.",
        "palabras": [
          {
            "t": "Y",
            "inicio": 0.0
          },
          {
            "t": "PSY,",
            "inicio": 0.2
          },
          {
            "t": "el",
            "inicio": 0.86
          },
          {
            "t": "hombre",
            "inicio": 1.0
          },
          {
            "t": "que",
            "inicio": 1.2
          },
          {
            "t": "en",
            "inicio": 1.38
          },
          {
            "t": "2012",
            "inicio": 1.5
          },
          {
            "t": "rompió",
            "inicio": 2.02
          },
          {
            "t": "internet",
            "inicio": 2.66
          },
          {
            "t": "con",
            "inicio": 3.04
          },
          {
            "t": "Gangnam",
            "inicio": 3.32
          },
          {
            "t": "Style",
            "inicio": 3.7
          },
          {
            "t": "y",
            "inicio": 4.0
          },
          {
            "t": "abrió",
            "inicio": 4.44
          },
          {
            "t": "la",
            "inicio": 4.7
          },
          {
            "t": "puerta",
            "inicio": 4.82
          },
          {
            "t": "para",
            "inicio": 5.14
          },
          {
            "t": "todos",
            "inicio": 5.46
          },
          {
            "t": "los",
            "inicio": 5.84
          },
          {
            "t": "demás.",
            "inicio": 6.08
          },
          {
            "t": "Si",
            "inicio": 6.92
          },
          {
            "t": "solo",
            "inicio": 7.06
          },
          {
            "t": "conoces",
            "inicio": 7.26
          },
          {
            "t": "este",
            "inicio": 7.72
          },
          {
            "t": "nivel,",
            "inicio": 7.96
          },
          {
            "t": "conoces",
            "inicio": 8.66
          },
          {
            "t": "la",
            "inicio": 9.08
          },
          {
            "t": "foto.",
            "inicio": 9.24
          },
          {
            "t": "Pero",
            "inicio": 9.94
          },
          {
            "t": "la",
            "inicio": 10.12
          },
          {
            "t": "foto",
            "inicio": 10.28
          },
          {
            "t": "es",
            "inicio": 10.56
          },
          {
            "t": "solo",
            "inicio": 11.0
          },
          {
            "t": "la",
            "inicio": 11.26
          },
          {
            "t": "punta.",
            "inicio": 11.46
          }
        ]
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
        "duracionSeg": 9.7,
        "etiqueta": "aespa",
        "texto": "Nivel dos: justo bajo la superficie. Aquí viven los grupos que dominan el presente. aespa, con su concepto de avatares y mundos virtuales.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "dos:",
            "inicio": 0.42
          },
          {
            "t": "justo",
            "inicio": 1.2
          },
          {
            "t": "bajo",
            "inicio": 1.62
          },
          {
            "t": "la",
            "inicio": 1.92
          },
          {
            "t": "superficie.",
            "inicio": 2.1
          },
          {
            "t": "Aquí",
            "inicio": 3.22
          },
          {
            "t": "viven",
            "inicio": 3.58
          },
          {
            "t": "los",
            "inicio": 3.86
          },
          {
            "t": "grupos",
            "inicio": 4.0
          },
          {
            "t": "que",
            "inicio": 4.32
          },
          {
            "t": "dominan",
            "inicio": 4.52
          },
          {
            "t": "el",
            "inicio": 5.04
          },
          {
            "t": "presente.",
            "inicio": 5.18
          },
          {
            "t": "aespa,",
            "inicio": 6.14
          },
          {
            "t": "con",
            "inicio": 6.92
          },
          {
            "t": "su",
            "inicio": 7.0
          },
          {
            "t": "concepto",
            "inicio": 7.14
          },
          {
            "t": "de",
            "inicio": 7.64
          },
          {
            "t": "avatares",
            "inicio": 7.7
          },
          {
            "t": "y",
            "inicio": 8.22
          },
          {
            "t": "mundos",
            "inicio": 8.38
          },
          {
            "t": "virtuales.",
            "inicio": 8.74
          }
        ]
      },
      {
        "archivo": "seg-n2-newjeans.mp4",
        "duracionSeg": 4.59,
        "etiqueta": "NewJeans",
        "texto": "NewJeans, que cambió el sonido del K-pop con canciones cortas y estética Y2K.",
        "palabras": [
          {
            "t": "NewJeans,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.92
          },
          {
            "t": "cambió",
            "inicio": 1.0
          },
          {
            "t": "el",
            "inicio": 1.36
          },
          {
            "t": "sonido",
            "inicio": 1.44
          },
          {
            "t": "del",
            "inicio": 1.74
          },
          {
            "t": "K-pop",
            "inicio": 1.94
          },
          {
            "t": "con",
            "inicio": 2.38
          },
          {
            "t": "canciones",
            "inicio": 2.6
          },
          {
            "t": "cortas",
            "inicio": 2.92
          },
          {
            "t": "y",
            "inicio": 3.56
          },
          {
            "t": "estética",
            "inicio": 3.72
          },
          {
            "t": "Y2K.",
            "inicio": 4.24
          }
        ]
      },
      {
        "archivo": "seg-n2-ive.mp4",
        "duracionSeg": 1.21,
        "etiqueta": "IVE",
        "texto": "IVE",
        "palabras": [
          {
            "t": "IVE",
            "inicio": 0.79
          }
        ]
      },
      {
        "archivo": "seg-n2-lesserafim.mp4",
        "duracionSeg": 3.2,
        "etiqueta": "LE SSERAFIM",
        "texto": "y LE SSERAFIM, reinas de las listas coreanas.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "LE",
            "inicio": 0.2
          },
          {
            "t": "SSERAFIM,",
            "inicio": 0.5
          },
          {
            "t": "reinas",
            "inicio": 1.14
          },
          {
            "t": "de",
            "inicio": 1.62
          },
          {
            "t": "las",
            "inicio": 1.74
          },
          {
            "t": "listas",
            "inicio": 1.84
          },
          {
            "t": "coreanas.",
            "inicio": 2.18
          }
        ]
      },
      {
        "archivo": "seg-n2-enhypen.mp4",
        "duracionSeg": 2.28,
        "etiqueta": "ENHYPEN",
        "texto": "ENHYPEN, TXT, ITZY",
        "palabras": [
          {
            "t": "ENHYPEN,",
            "inicio": 0.0
          },
          {
            "t": "TXT,",
            "inicio": 0.92
          },
          {
            "t": "ITZY",
            "inicio": 1.86
          }
        ]
      },
      {
        "archivo": "seg-n2-gidle.mp4",
        "duracionSeg": 12.02,
        "etiqueta": "(G)I-DLE",
        "texto": "y (G)I-DLE, que llenan arenas en Asia, América y Europa. Son famosos, sí, pero todavía hay millones de personas que no saben ni sus nombres. Y eso que apenas hemos empezado a bajar.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "(G)I-DLE,",
            "inicio": 0.32
          },
          {
            "t": "que",
            "inicio": 1.18
          },
          {
            "t": "llenan",
            "inicio": 1.3
          },
          {
            "t": "arenas",
            "inicio": 1.56
          },
          {
            "t": "en",
            "inicio": 1.98
          },
          {
            "t": "Asia,",
            "inicio": 2.14
          },
          {
            "t": "América",
            "inicio": 2.82
          },
          {
            "t": "y",
            "inicio": 3.06
          },
          {
            "t": "Europa.",
            "inicio": 3.52
          },
          {
            "t": "Son",
            "inicio": 4.34
          },
          {
            "t": "famosos,",
            "inicio": 4.58
          },
          {
            "t": "sí,",
            "inicio": 5.3
          },
          {
            "t": "pero",
            "inicio": 5.5
          },
          {
            "t": "todavía",
            "inicio": 6.14
          },
          {
            "t": "hay",
            "inicio": 6.52
          },
          {
            "t": "millones",
            "inicio": 6.72
          },
          {
            "t": "de",
            "inicio": 7.08
          },
          {
            "t": "personas",
            "inicio": 7.36
          },
          {
            "t": "que",
            "inicio": 7.64
          },
          {
            "t": "no",
            "inicio": 7.92
          },
          {
            "t": "saben",
            "inicio": 8.1
          },
          {
            "t": "ni",
            "inicio": 8.4
          },
          {
            "t": "sus",
            "inicio": 8.62
          },
          {
            "t": "nombres.",
            "inicio": 8.82
          },
          {
            "t": "Y",
            "inicio": 9.68
          },
          {
            "t": "eso",
            "inicio": 9.86
          },
          {
            "t": "que",
            "inicio": 10.06
          },
          {
            "t": "apenas",
            "inicio": 10.2
          },
          {
            "t": "hemos",
            "inicio": 10.6
          },
          {
            "t": "empezado",
            "inicio": 10.84
          },
          {
            "t": "a",
            "inicio": 11.4
          },
          {
            "t": "bajar.",
            "inicio": 11.48
          }
        ]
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
        "duracionSeg": 9.76,
        "etiqueta": "EXO",
        "texto": "Nivel tres: lo que conocen los fans de verdad. EXO, los reyes de la tercera generación, con ventas millonarias y el legendario Growl.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.12
          },
          {
            "t": "tres:",
            "inicio": 0.32
          },
          {
            "t": "lo",
            "inicio": 1.16
          },
          {
            "t": "que",
            "inicio": 1.38
          },
          {
            "t": "conocen",
            "inicio": 1.52
          },
          {
            "t": "los",
            "inicio": 2.0
          },
          {
            "t": "fans",
            "inicio": 2.18
          },
          {
            "t": "de",
            "inicio": 2.52
          },
          {
            "t": "verdad.",
            "inicio": 2.78
          },
          {
            "t": "EXO,",
            "inicio": 3.7
          },
          {
            "t": "los",
            "inicio": 4.52
          },
          {
            "t": "reyes",
            "inicio": 4.62
          },
          {
            "t": "de",
            "inicio": 5.0
          },
          {
            "t": "la",
            "inicio": 5.16
          },
          {
            "t": "tercera",
            "inicio": 5.24
          },
          {
            "t": "generación,",
            "inicio": 5.68
          },
          {
            "t": "con",
            "inicio": 6.6
          },
          {
            "t": "ventas",
            "inicio": 6.78
          },
          {
            "t": "millonarias",
            "inicio": 7.14
          },
          {
            "t": "y",
            "inicio": 7.68
          },
          {
            "t": "el",
            "inicio": 8.04
          },
          {
            "t": "legendario",
            "inicio": 8.18
          },
          {
            "t": "Growl.",
            "inicio": 8.78
          }
        ]
      },
      {
        "archivo": "seg-n3-redvelvet.mp4",
        "duracionSeg": 3.78,
        "etiqueta": "Red Velvet",
        "texto": "Red Velvet, con su doble concepto dulce y oscuro.",
        "palabras": [
          {
            "t": "Red",
            "inicio": 0.0
          },
          {
            "t": "Velvet,",
            "inicio": 0.3
          },
          {
            "t": "con",
            "inicio": 1.04
          },
          {
            "t": "su",
            "inicio": 1.16
          },
          {
            "t": "doble",
            "inicio": 1.3
          },
          {
            "t": "concepto",
            "inicio": 1.58
          },
          {
            "t": "dulce",
            "inicio": 2.28
          },
          {
            "t": "y",
            "inicio": 2.62
          },
          {
            "t": "oscuro.",
            "inicio": 2.8
          }
        ]
      },
      {
        "archivo": "seg-n3-nct.mp4",
        "duracionSeg": 5.42,
        "etiqueta": "NCT",
        "texto": "NCT, el proyecto infinito de SM con subunidades en varios países.",
        "palabras": [
          {
            "t": "NCT,",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.98
          },
          {
            "t": "proyecto",
            "inicio": 1.08
          },
          {
            "t": "infinito",
            "inicio": 1.36
          },
          {
            "t": "de",
            "inicio": 2.0
          },
          {
            "t": "SM",
            "inicio": 2.16
          },
          {
            "t": "con",
            "inicio": 2.58
          },
          {
            "t": "subunidades",
            "inicio": 3.02
          },
          {
            "t": "en",
            "inicio": 3.6
          },
          {
            "t": "varios",
            "inicio": 3.94
          },
          {
            "t": "países.",
            "inicio": 4.24
          }
        ]
      },
      {
        "archivo": "seg-n3-got7.mp4",
        "duracionSeg": 3.54,
        "etiqueta": "GOT7",
        "texto": "GOT7, que dejó su agencia y se quedó con su propio nombre.",
        "palabras": [
          {
            "t": "GOT7,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.9
          },
          {
            "t": "dejó",
            "inicio": 0.92
          },
          {
            "t": "su",
            "inicio": 1.24
          },
          {
            "t": "agencia",
            "inicio": 1.34
          },
          {
            "t": "y",
            "inicio": 1.76
          },
          {
            "t": "se",
            "inicio": 2.06
          },
          {
            "t": "quedó",
            "inicio": 2.18
          },
          {
            "t": "con",
            "inicio": 2.46
          },
          {
            "t": "su",
            "inicio": 2.64
          },
          {
            "t": "propio",
            "inicio": 2.82
          },
          {
            "t": "nombre.",
            "inicio": 3.14
          }
        ]
      },
      {
        "archivo": "seg-n3-mamamoo.mp4",
        "duracionSeg": 4.14,
        "etiqueta": "MAMAMOO",
        "texto": "MAMAMOO, las voces más respetadas de la industria.",
        "palabras": [
          {
            "t": "MAMAMOO,",
            "inicio": 0.0
          },
          {
            "t": "las",
            "inicio": 1.4
          },
          {
            "t": "voces",
            "inicio": 1.52
          },
          {
            "t": "más",
            "inicio": 1.88
          },
          {
            "t": "respetadas",
            "inicio": 2.26
          },
          {
            "t": "de",
            "inicio": 2.98
          },
          {
            "t": "la",
            "inicio": 3.16
          },
          {
            "t": "industria.",
            "inicio": 3.24
          }
        ]
      },
      {
        "archivo": "seg-n3-ateez.mp4",
        "duracionSeg": 1.8,
        "etiqueta": "ATEEZ",
        "texto": "ATEEZ, NMIXX, RIIZE",
        "palabras": [
          {
            "t": "ATEEZ,",
            "inicio": 0.0
          },
          {
            "t": "NMIXX,",
            "inicio": 0.84
          },
          {
            "t": "RIIZE",
            "inicio": 1.32
          }
        ]
      },
      {
        "archivo": "seg-n3-babymonster.mp4",
        "duracionSeg": 9.56,
        "etiqueta": "BABYMONSTER",
        "texto": "y BABYMONSTER, la nueva ola que ya compite con los grandes. Si llegaste hasta aquí, ya no eres un espectador casual. Eres parte del fandom.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "BABYMONSTER,",
            "inicio": 0.36
          },
          {
            "t": "la",
            "inicio": 1.44
          },
          {
            "t": "nueva",
            "inicio": 1.54
          },
          {
            "t": "ola",
            "inicio": 1.78
          },
          {
            "t": "que",
            "inicio": 2.08
          },
          {
            "t": "ya",
            "inicio": 2.3
          },
          {
            "t": "compite",
            "inicio": 2.54
          },
          {
            "t": "con",
            "inicio": 3.02
          },
          {
            "t": "los",
            "inicio": 3.22
          },
          {
            "t": "grandes.",
            "inicio": 3.38
          },
          {
            "t": "Si",
            "inicio": 4.36
          },
          {
            "t": "llegaste",
            "inicio": 4.56
          },
          {
            "t": "hasta",
            "inicio": 4.94
          },
          {
            "t": "aquí,",
            "inicio": 5.2
          },
          {
            "t": "ya",
            "inicio": 5.84
          },
          {
            "t": "no",
            "inicio": 5.94
          },
          {
            "t": "eres",
            "inicio": 6.1
          },
          {
            "t": "un",
            "inicio": 6.32
          },
          {
            "t": "espectador",
            "inicio": 6.46
          },
          {
            "t": "casual.",
            "inicio": 7.0
          },
          {
            "t": "Eres",
            "inicio": 7.8
          },
          {
            "t": "parte",
            "inicio": 8.0
          },
          {
            "t": "del",
            "inicio": 8.48
          },
          {
            "t": "fandom.",
            "inicio": 8.78
          }
        ]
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
        "duracionSeg": 10.12,
        "etiqueta": "BIGBANG",
        "texto": "Nivel cuatro: las leyendas, los que construyeron todo esto. BIGBANG, los reyes originales, con G-Dragon como el primer idol autor total.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.06
          },
          {
            "t": "cuatro:",
            "inicio": 0.36
          },
          {
            "t": "las",
            "inicio": 1.34
          },
          {
            "t": "leyendas,",
            "inicio": 1.58
          },
          {
            "t": "los",
            "inicio": 2.62
          },
          {
            "t": "que",
            "inicio": 2.74
          },
          {
            "t": "construyeron",
            "inicio": 2.86
          },
          {
            "t": "todo",
            "inicio": 3.56
          },
          {
            "t": "esto.",
            "inicio": 3.86
          },
          {
            "t": "BIGBANG,",
            "inicio": 4.86
          },
          {
            "t": "los",
            "inicio": 5.96
          },
          {
            "t": "reyes",
            "inicio": 6.06
          },
          {
            "t": "originales,",
            "inicio": 6.46
          },
          {
            "t": "con",
            "inicio": 7.5
          },
          {
            "t": "G-Dragon",
            "inicio": 7.74
          },
          {
            "t": "como",
            "inicio": 8.24
          },
          {
            "t": "el",
            "inicio": 8.56
          },
          {
            "t": "primer",
            "inicio": 8.72
          },
          {
            "t": "idol",
            "inicio": 9.04
          },
          {
            "t": "autor",
            "inicio": 9.36
          },
          {
            "t": "total.",
            "inicio": 9.76
          }
        ]
      },
      {
        "archivo": "seg-n4-snsd.mp4",
        "duracionSeg": 6.14,
        "etiqueta": "Girls' Generation",
        "texto": "Girls' Generation, el grupo de la nación, cuyo Gee cambió la historia en 2009.",
        "palabras": [
          {
            "t": "Girls'",
            "inicio": 0.0
          },
          {
            "t": "Generation,",
            "inicio": 0.88
          },
          {
            "t": "el",
            "inicio": 1.92
          },
          {
            "t": "grupo",
            "inicio": 2.04
          },
          {
            "t": "de",
            "inicio": 2.34
          },
          {
            "t": "la",
            "inicio": 2.54
          },
          {
            "t": "nación,",
            "inicio": 2.64
          },
          {
            "t": "cuyo",
            "inicio": 3.38
          },
          {
            "t": "Gee",
            "inicio": 3.68
          },
          {
            "t": "cambió",
            "inicio": 3.9
          },
          {
            "t": "la",
            "inicio": 4.36
          },
          {
            "t": "historia",
            "inicio": 4.46
          },
          {
            "t": "en",
            "inicio": 4.84
          },
          {
            "t": "2009.",
            "inicio": 5.0
          }
        ]
      },
      {
        "archivo": "seg-n4-superjunior.mp4",
        "duracionSeg": 3.1,
        "etiqueta": "Super Junior",
        "texto": "Super Junior, pioneros del fandom global.",
        "palabras": [
          {
            "t": "Super",
            "inicio": 0.0
          },
          {
            "t": "Junior,",
            "inicio": 0.36
          },
          {
            "t": "pioneros",
            "inicio": 1.22
          },
          {
            "t": "del",
            "inicio": 1.7
          },
          {
            "t": "fandom",
            "inicio": 1.9
          },
          {
            "t": "global.",
            "inicio": 2.22
          }
        ]
      },
      {
        "archivo": "seg-n4-shinee.mp4",
        "duracionSeg": 3.34,
        "etiqueta": "SHINee",
        "texto": "SHINee, los príncipes del escenario.",
        "palabras": [
          {
            "t": "SHINee,",
            "inicio": 0.0
          },
          {
            "t": "los",
            "inicio": 0.98
          },
          {
            "t": "príncipes",
            "inicio": 1.08
          },
          {
            "t": "del",
            "inicio": 1.7
          },
          {
            "t": "escenario.",
            "inicio": 1.88
          }
        ]
      },
      {
        "archivo": "seg-n4-2ne1.mp4",
        "duracionSeg": 4.58,
        "etiqueta": "2NE1",
        "texto": "2NE1, las reinas que rompieron el molde de la idol perfecta.",
        "palabras": [
          {
            "t": "2NE1,",
            "inicio": 0.0
          },
          {
            "t": "las",
            "inicio": 1.2
          },
          {
            "t": "reinas",
            "inicio": 1.3
          },
          {
            "t": "que",
            "inicio": 1.74
          },
          {
            "t": "rompieron",
            "inicio": 1.86
          },
          {
            "t": "el",
            "inicio": 2.34
          },
          {
            "t": "molde",
            "inicio": 2.54
          },
          {
            "t": "de",
            "inicio": 2.9
          },
          {
            "t": "la",
            "inicio": 2.98
          },
          {
            "t": "idol",
            "inicio": 3.12
          },
          {
            "t": "perfecta.",
            "inicio": 3.36
          }
        ]
      },
      {
        "archivo": "seg-n4-wondergirls.mp4",
        "duracionSeg": 4.1,
        "etiqueta": "Wonder Girls",
        "texto": "Wonder Girls, las primeras en entrar al Billboard Hot 100.",
        "palabras": [
          {
            "t": "Wonder",
            "inicio": 0.0
          },
          {
            "t": "Girls,",
            "inicio": 0.3
          },
          {
            "t": "las",
            "inicio": 1.08
          },
          {
            "t": "primeras",
            "inicio": 1.22
          },
          {
            "t": "en",
            "inicio": 1.64
          },
          {
            "t": "entrar",
            "inicio": 1.8
          },
          {
            "t": "al",
            "inicio": 2.06
          },
          {
            "t": "Billboard",
            "inicio": 2.26
          },
          {
            "t": "Hot",
            "inicio": 2.58
          },
          {
            "t": "100.",
            "inicio": 2.94
          }
        ]
      },
      {
        "archivo": "seg-n4-tvxq.mp4",
        "duracionSeg": 2.78,
        "etiqueta": "TVXQ",
        "texto": "TVXQ, los dioses del este.",
        "palabras": [
          {
            "t": "TVXQ,",
            "inicio": 0.0
          },
          {
            "t": "los",
            "inicio": 1.14
          },
          {
            "t": "dioses",
            "inicio": 1.26
          },
          {
            "t": "del",
            "inicio": 1.74
          },
          {
            "t": "este.",
            "inicio": 1.98
          }
        ]
      },
      {
        "archivo": "seg-n4-boa.mp4",
        "duracionSeg": 7.84,
        "etiqueta": "BoA",
        "texto": "Y BoA, la artista que abrió Japón para el K-pop cuando nadie más podía. Sin ellos, nada de lo de arriba existiría.",
        "palabras": [
          {
            "t": "Y",
            "inicio": 0.0
          },
          {
            "t": "BoA,",
            "inicio": 0.29
          },
          {
            "t": "la",
            "inicio": 0.94
          },
          {
            "t": "artista",
            "inicio": 1.08
          },
          {
            "t": "que",
            "inicio": 1.46
          },
          {
            "t": "abrió",
            "inicio": 1.6
          },
          {
            "t": "Japón",
            "inicio": 1.86
          },
          {
            "t": "para",
            "inicio": 2.24
          },
          {
            "t": "el",
            "inicio": 2.44
          },
          {
            "t": "K-pop",
            "inicio": 2.56
          },
          {
            "t": "cuando",
            "inicio": 2.96
          },
          {
            "t": "nadie",
            "inicio": 3.28
          },
          {
            "t": "más",
            "inicio": 3.78
          },
          {
            "t": "podía.",
            "inicio": 4.1
          },
          {
            "t": "Sin",
            "inicio": 4.44
          },
          {
            "t": "ellos,",
            "inicio": 5.22
          },
          {
            "t": "nada",
            "inicio": 5.86
          },
          {
            "t": "de",
            "inicio": 6.24
          },
          {
            "t": "lo",
            "inicio": 6.42
          },
          {
            "t": "de",
            "inicio": 6.5
          },
          {
            "t": "arriba",
            "inicio": 6.62
          },
          {
            "t": "existiría.",
            "inicio": 6.9
          }
        ]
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
        "duracionSeg": 13.88,
        "etiqueta": "Audiciones",
        "texto": "Nivel cinco: el sistema trainee. Aquí el agua ya está fría. Antes de debutar, un idol pasa años dentro de una fábrica de estrellas. Audiciones con miles de aspirantes para unos pocos puestos.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.08
          },
          {
            "t": "cinco:",
            "inicio": 0.34
          },
          {
            "t": "el",
            "inicio": 1.28
          },
          {
            "t": "sistema",
            "inicio": 1.38
          },
          {
            "t": "trainee.",
            "inicio": 1.86
          },
          {
            "t": "Aquí",
            "inicio": 2.92
          },
          {
            "t": "el",
            "inicio": 3.34
          },
          {
            "t": "agua",
            "inicio": 3.74
          },
          {
            "t": "ya",
            "inicio": 4.0
          },
          {
            "t": "está",
            "inicio": 4.28
          },
          {
            "t": "fría.",
            "inicio": 4.54
          },
          {
            "t": "Antes",
            "inicio": 5.44
          },
          {
            "t": "de",
            "inicio": 5.74
          },
          {
            "t": "debutar,",
            "inicio": 5.92
          },
          {
            "t": "un",
            "inicio": 6.74
          },
          {
            "t": "idol",
            "inicio": 6.82
          },
          {
            "t": "pasa",
            "inicio": 7.0
          },
          {
            "t": "años",
            "inicio": 7.36
          },
          {
            "t": "dentro",
            "inicio": 7.88
          },
          {
            "t": "de",
            "inicio": 8.2
          },
          {
            "t": "una",
            "inicio": 8.36
          },
          {
            "t": "fábrica",
            "inicio": 8.5
          },
          {
            "t": "de",
            "inicio": 8.94
          },
          {
            "t": "estrellas.",
            "inicio": 9.08
          },
          {
            "t": "Audiciones",
            "inicio": 9.96
          },
          {
            "t": "con",
            "inicio": 10.48
          },
          {
            "t": "miles",
            "inicio": 10.86
          },
          {
            "t": "de",
            "inicio": 11.24
          },
          {
            "t": "aspirantes",
            "inicio": 11.46
          },
          {
            "t": "para",
            "inicio": 11.94
          },
          {
            "t": "unos",
            "inicio": 12.2
          },
          {
            "t": "pocos",
            "inicio": 12.4
          },
          {
            "t": "puestos.",
            "inicio": 12.88
          }
        ]
      },
      {
        "archivo": "seg-n5-entrenamiento.mp4",
        "duracionSeg": 6.04,
        "etiqueta": "Entrenamiento",
        "texto": "Jornadas de entrenamiento de diez, doce horas: canto, baile, idiomas, modales.",
        "palabras": [
          {
            "t": "Jornadas",
            "inicio": 0.0
          },
          {
            "t": "de",
            "inicio": 0.4
          },
          {
            "t": "entrenamiento",
            "inicio": 0.56
          },
          {
            "t": "de",
            "inicio": 1.12
          },
          {
            "t": "diez,",
            "inicio": 1.32
          },
          {
            "t": "doce",
            "inicio": 1.75
          },
          {
            "t": "horas:",
            "inicio": 2.18
          },
          {
            "t": "canto,",
            "inicio": 2.92
          },
          {
            "t": "baile,",
            "inicio": 3.68
          },
          {
            "t": "idiomas,",
            "inicio": 4.3
          },
          {
            "t": "modales.",
            "inicio": 5.1
          }
        ]
      },
      {
        "archivo": "seg-n5-dormitorios.mp4",
        "duracionSeg": 7.08,
        "etiqueta": "Dormitorios y dietas",
        "texto": "Dietas controladas, peso vigilado, dormitorios compartidos y una regla de oro: nada de parejas.",
        "palabras": [
          {
            "t": "Dietas",
            "inicio": 0.0
          },
          {
            "t": "controladas,",
            "inicio": 0.32
          },
          {
            "t": "peso",
            "inicio": 1.34
          },
          {
            "t": "vigilado,",
            "inicio": 1.56
          },
          {
            "t": "dormitorios",
            "inicio": 2.52
          },
          {
            "t": "compartidos",
            "inicio": 3.06
          },
          {
            "t": "y",
            "inicio": 3.74
          },
          {
            "t": "una",
            "inicio": 4.08
          },
          {
            "t": "regla",
            "inicio": 4.3
          },
          {
            "t": "de",
            "inicio": 4.74
          },
          {
            "t": "oro:",
            "inicio": 4.9
          },
          {
            "t": "nada",
            "inicio": 5.08
          },
          {
            "t": "de",
            "inicio": 5.86
          },
          {
            "t": "parejas.",
            "inicio": 6.16
          }
        ]
      },
      {
        "archivo": "seg-n5-evaluacion.mp4",
        "duracionSeg": 12.0,
        "etiqueta": "Evaluación",
        "texto": "La mayoría nunca debuta. Entran a los once, doce, trece años, y solo una fracción llega al escenario. Lo que ves en tres minutos de videoclip costó años de vida que nadie grabó.",
        "palabras": [
          {
            "t": "La",
            "inicio": 0.0
          },
          {
            "t": "mayoría",
            "inicio": 0.2
          },
          {
            "t": "nunca",
            "inicio": 0.52
          },
          {
            "t": "debuta.",
            "inicio": 0.96
          },
          {
            "t": "Entran",
            "inicio": 1.88
          },
          {
            "t": "a",
            "inicio": 2.18
          },
          {
            "t": "los",
            "inicio": 2.32
          },
          {
            "t": "once,",
            "inicio": 2.42
          },
          {
            "t": "doce,",
            "inicio": 2.913
          },
          {
            "t": "trece",
            "inicio": 3.407
          },
          {
            "t": "años,",
            "inicio": 3.9
          },
          {
            "t": "y",
            "inicio": 4.26
          },
          {
            "t": "solo",
            "inicio": 4.72
          },
          {
            "t": "una",
            "inicio": 4.94
          },
          {
            "t": "fracción",
            "inicio": 5.18
          },
          {
            "t": "llega",
            "inicio": 5.72
          },
          {
            "t": "al",
            "inicio": 6.02
          },
          {
            "t": "escenario.",
            "inicio": 6.2
          },
          {
            "t": "Lo",
            "inicio": 7.18
          },
          {
            "t": "que",
            "inicio": 7.3
          },
          {
            "t": "ves",
            "inicio": 7.42
          },
          {
            "t": "en",
            "inicio": 7.58
          },
          {
            "t": "tres",
            "inicio": 7.8
          },
          {
            "t": "minutos",
            "inicio": 8.06
          },
          {
            "t": "de",
            "inicio": 8.38
          },
          {
            "t": "videoclip",
            "inicio": 8.6
          },
          {
            "t": "costó",
            "inicio": 9.12
          },
          {
            "t": "años",
            "inicio": 9.74
          },
          {
            "t": "de",
            "inicio": 10.16
          },
          {
            "t": "vida",
            "inicio": 10.42
          },
          {
            "t": "que",
            "inicio": 10.68
          },
          {
            "t": "nadie",
            "inicio": 10.9
          },
          {
            "t": "grabó.",
            "inicio": 11.3
          }
        ]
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
        "duracionSeg": 25.68,
        "etiqueta": "TVXQ · 2009",
        "texto": "Nivel seis: la deuda. Debutar no significa ganar dinero. Significa empezar a pagar. Las agencias descuentan de las ganancias del artista los años de entrenamiento, la ropa, los videoclips, hasta las cirugías. En 2009, tres miembros de TVXQ demandaron a su agencia por contratos de trece años que la prensa coreana llamó, sin metáforas, contratos esclavos.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.08
          },
          {
            "t": "seis:",
            "inicio": 0.3
          },
          {
            "t": "la",
            "inicio": 1.18
          },
          {
            "t": "deuda.",
            "inicio": 1.4
          },
          {
            "t": "Debutar",
            "inicio": 2.56
          },
          {
            "t": "no",
            "inicio": 3.0
          },
          {
            "t": "significa",
            "inicio": 3.24
          },
          {
            "t": "ganar",
            "inicio": 3.72
          },
          {
            "t": "dinero.",
            "inicio": 4.18
          },
          {
            "t": "Significa",
            "inicio": 4.94
          },
          {
            "t": "empezar",
            "inicio": 5.62
          },
          {
            "t": "a",
            "inicio": 6.26
          },
          {
            "t": "pagar.",
            "inicio": 6.48
          },
          {
            "t": "Las",
            "inicio": 7.34
          },
          {
            "t": "agencias",
            "inicio": 7.54
          },
          {
            "t": "descuentan",
            "inicio": 7.94
          },
          {
            "t": "de",
            "inicio": 8.54
          },
          {
            "t": "las",
            "inicio": 8.66
          },
          {
            "t": "ganancias",
            "inicio": 8.78
          },
          {
            "t": "del",
            "inicio": 9.18
          },
          {
            "t": "artista",
            "inicio": 9.36
          },
          {
            "t": "los",
            "inicio": 9.82
          },
          {
            "t": "años",
            "inicio": 10.2
          },
          {
            "t": "de",
            "inicio": 10.46
          },
          {
            "t": "entrenamiento,",
            "inicio": 10.64
          },
          {
            "t": "la",
            "inicio": 11.68
          },
          {
            "t": "ropa,",
            "inicio": 11.76
          },
          {
            "t": "los",
            "inicio": 12.48
          },
          {
            "t": "videoclips,",
            "inicio": 12.58
          },
          {
            "t": "hasta",
            "inicio": 13.48
          },
          {
            "t": "las",
            "inicio": 13.82
          },
          {
            "t": "cirugías.",
            "inicio": 13.98
          },
          {
            "t": "En",
            "inicio": 14.48
          },
          {
            "t": "2009,",
            "inicio": 15.24
          },
          {
            "t": "tres",
            "inicio": 16.16
          },
          {
            "t": "miembros",
            "inicio": 16.44
          },
          {
            "t": "de",
            "inicio": 16.86
          },
          {
            "t": "TVXQ",
            "inicio": 17.02
          },
          {
            "t": "demandaron",
            "inicio": 17.86
          },
          {
            "t": "a",
            "inicio": 18.64
          },
          {
            "t": "su",
            "inicio": 18.8
          },
          {
            "t": "agencia",
            "inicio": 18.88
          },
          {
            "t": "por",
            "inicio": 19.24
          },
          {
            "t": "contratos",
            "inicio": 19.46
          },
          {
            "t": "de",
            "inicio": 19.92
          },
          {
            "t": "trece",
            "inicio": 20.12
          },
          {
            "t": "años",
            "inicio": 20.5
          },
          {
            "t": "que",
            "inicio": 20.86
          },
          {
            "t": "la",
            "inicio": 21.28
          },
          {
            "t": "prensa",
            "inicio": 21.4
          },
          {
            "t": "coreana",
            "inicio": 21.76
          },
          {
            "t": "llamó,",
            "inicio": 22.1
          },
          {
            "t": "sin",
            "inicio": 22.74
          },
          {
            "t": "metáforas,",
            "inicio": 22.9
          },
          {
            "t": "contratos",
            "inicio": 23.82
          },
          {
            "t": "esclavos.",
            "inicio": 24.48
          }
        ]
      },
      {
        "archivo": "seg-n6-sieteanos.mp4",
        "duracionSeg": 10.12,
        "etiqueta": "La maldición de los 7 años",
        "texto": "El escándalo obligó a limitar los contratos a siete años. De ahí nació la famosa maldición de los siete años: el momento en que la mayoría de los grupos se separa.",
        "palabras": [
          {
            "t": "El",
            "inicio": 0.0
          },
          {
            "t": "escándalo",
            "inicio": 0.18
          },
          {
            "t": "obligó",
            "inicio": 0.66
          },
          {
            "t": "a",
            "inicio": 1.18
          },
          {
            "t": "limitar",
            "inicio": 1.26
          },
          {
            "t": "los",
            "inicio": 1.62
          },
          {
            "t": "contratos",
            "inicio": 1.78
          },
          {
            "t": "a",
            "inicio": 2.3
          },
          {
            "t": "siete",
            "inicio": 2.56
          },
          {
            "t": "años.",
            "inicio": 2.86
          },
          {
            "t": "De",
            "inicio": 3.76
          },
          {
            "t": "ahí",
            "inicio": 3.94
          },
          {
            "t": "nació",
            "inicio": 4.4
          },
          {
            "t": "la",
            "inicio": 4.7
          },
          {
            "t": "famosa",
            "inicio": 4.84
          },
          {
            "t": "maldición",
            "inicio": 5.32
          },
          {
            "t": "de",
            "inicio": 5.8
          },
          {
            "t": "los",
            "inicio": 5.98
          },
          {
            "t": "siete",
            "inicio": 6.12
          },
          {
            "t": "años:",
            "inicio": 6.4
          },
          {
            "t": "el",
            "inicio": 7.24
          },
          {
            "t": "momento",
            "inicio": 7.38
          },
          {
            "t": "en",
            "inicio": 7.7
          },
          {
            "t": "que",
            "inicio": 7.92
          },
          {
            "t": "la",
            "inicio": 7.98
          },
          {
            "t": "mayoría",
            "inicio": 8.12
          },
          {
            "t": "de",
            "inicio": 8.46
          },
          {
            "t": "los",
            "inicio": 8.68
          },
          {
            "t": "grupos",
            "inicio": 8.8
          },
          {
            "t": "se",
            "inicio": 9.1
          },
          {
            "t": "separa.",
            "inicio": 9.34
          }
        ]
      },
      {
        "archivo": "seg-n6-jessica.mp4",
        "duracionSeg": 3.26,
        "etiqueta": "Jessica",
        "texto": "Y las salidas forzadas, como la de Jessica de Girls' Generation",
        "palabras": [
          {
            "t": "Y",
            "inicio": 0.0
          },
          {
            "t": "las",
            "inicio": 0.16
          },
          {
            "t": "salidas",
            "inicio": 0.34
          },
          {
            "t": "forzadas,",
            "inicio": 0.62
          },
          {
            "t": "como",
            "inicio": 1.4
          },
          {
            "t": "la",
            "inicio": 1.62
          },
          {
            "t": "de",
            "inicio": 1.76
          },
          {
            "t": "Jessica",
            "inicio": 1.88
          },
          {
            "t": "de",
            "inicio": 2.28
          },
          {
            "t": "Girls'",
            "inicio": 2.48
          },
          {
            "t": "Generation",
            "inicio": 2.72
          }
        ]
      },
      {
        "archivo": "seg-n6-wonho.mp4",
        "duracionSeg": 4.94,
        "etiqueta": "Wonho",
        "texto": "o la de Wonho de MONSTA X, mostraron que ni siquiera el éxito te protege.",
        "palabras": [
          {
            "t": "o",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.48
          },
          {
            "t": "de",
            "inicio": 0.52
          },
          {
            "t": "Wonho",
            "inicio": 0.68
          },
          {
            "t": "de",
            "inicio": 1.08
          },
          {
            "t": "MONSTA",
            "inicio": 1.28
          },
          {
            "t": "X,",
            "inicio": 1.5
          },
          {
            "t": "mostraron",
            "inicio": 2.22
          },
          {
            "t": "que",
            "inicio": 2.74
          },
          {
            "t": "ni",
            "inicio": 2.86
          },
          {
            "t": "siquiera",
            "inicio": 3.04
          },
          {
            "t": "el",
            "inicio": 3.48
          },
          {
            "t": "éxito",
            "inicio": 3.66
          },
          {
            "t": "te",
            "inicio": 4.02
          },
          {
            "t": "protege.",
            "inicio": 4.16
          }
        ]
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
        "duracionSeg": 15.8,
        "etiqueta": "Produce 101",
        "texto": "Nivel siete: los escándalos. En 2019 se descubrió que los votos del programa Produce 101 habían sido manipulados: productores alteraron los resultados finales y destruyeron la carrera de aprendices que habían ganado su puesto limpiamente.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "siete:",
            "inicio": 0.36
          },
          {
            "t": "los",
            "inicio": 1.22
          },
          {
            "t": "escándalos.",
            "inicio": 1.5
          },
          {
            "t": "En",
            "inicio": 2.84
          },
          {
            "t": "2019",
            "inicio": 3.08
          },
          {
            "t": "se",
            "inicio": 3.82
          },
          {
            "t": "descubrió",
            "inicio": 4.14
          },
          {
            "t": "que",
            "inicio": 4.58
          },
          {
            "t": "los",
            "inicio": 4.7
          },
          {
            "t": "votos",
            "inicio": 4.86
          },
          {
            "t": "del",
            "inicio": 5.18
          },
          {
            "t": "programa",
            "inicio": 5.32
          },
          {
            "t": "Produce",
            "inicio": 5.72
          },
          {
            "t": "101",
            "inicio": 6.32
          },
          {
            "t": "habían",
            "inicio": 6.82
          },
          {
            "t": "sido",
            "inicio": 7.38
          },
          {
            "t": "manipulados:",
            "inicio": 7.78
          },
          {
            "t": "productores",
            "inicio": 8.86
          },
          {
            "t": "alteraron",
            "inicio": 9.44
          },
          {
            "t": "los",
            "inicio": 9.98
          },
          {
            "t": "resultados",
            "inicio": 10.14
          },
          {
            "t": "finales",
            "inicio": 10.52
          },
          {
            "t": "y",
            "inicio": 11.32
          },
          {
            "t": "destruyeron",
            "inicio": 11.42
          },
          {
            "t": "la",
            "inicio": 12.02
          },
          {
            "t": "carrera",
            "inicio": 12.14
          },
          {
            "t": "de",
            "inicio": 12.48
          },
          {
            "t": "aprendices",
            "inicio": 12.6
          },
          {
            "t": "que",
            "inicio": 13.1
          },
          {
            "t": "habían",
            "inicio": 13.32
          },
          {
            "t": "ganado",
            "inicio": 13.6
          },
          {
            "t": "su",
            "inicio": 13.94
          },
          {
            "t": "puesto",
            "inicio": 14.14
          },
          {
            "t": "limpiamente.",
            "inicio": 14.48
          }
        ]
      },
      {
        "archivo": "seg-n7-x1.mp4",
        "duracionSeg": 3.62,
        "etiqueta": "X1",
        "texto": "El grupo X1 se disolvió a los cinco meses de debutar.",
        "palabras": [
          {
            "t": "El",
            "inicio": 0.0
          },
          {
            "t": "grupo",
            "inicio": 0.16
          },
          {
            "t": "X1",
            "inicio": 0.42
          },
          {
            "t": "se",
            "inicio": 1.0
          },
          {
            "t": "disolvió",
            "inicio": 1.26
          },
          {
            "t": "a",
            "inicio": 1.72
          },
          {
            "t": "los",
            "inicio": 1.8
          },
          {
            "t": "cinco",
            "inicio": 1.92
          },
          {
            "t": "meses",
            "inicio": 2.24
          },
          {
            "t": "de",
            "inicio": 2.62
          },
          {
            "t": "debutar.",
            "inicio": 2.8
          }
        ]
      },
      {
        "archivo": "seg-n7-sajaegi.mp4",
        "duracionSeg": 5.72,
        "etiqueta": "Sajaegi",
        "texto": "El sajaegi, la compra masiva de álbumes para inflar listas, lleva décadas siendo un secreto a voces.",
        "palabras": [
          {
            "t": "El",
            "inicio": 0.0
          },
          {
            "t": "sajaegi,",
            "inicio": 0.16
          },
          {
            "t": "la",
            "inicio": 1.1
          },
          {
            "t": "compra",
            "inicio": 1.2
          },
          {
            "t": "masiva",
            "inicio": 1.44
          },
          {
            "t": "de",
            "inicio": 1.88
          },
          {
            "t": "álbumes",
            "inicio": 2.02
          },
          {
            "t": "para",
            "inicio": 2.44
          },
          {
            "t": "inflar",
            "inicio": 2.62
          },
          {
            "t": "listas,",
            "inicio": 2.88
          },
          {
            "t": "lleva",
            "inicio": 3.66
          },
          {
            "t": "décadas",
            "inicio": 3.86
          },
          {
            "t": "siendo",
            "inicio": 4.38
          },
          {
            "t": "un",
            "inicio": 4.68
          },
          {
            "t": "secreto",
            "inicio": 4.84
          },
          {
            "t": "a",
            "inicio": 5.3
          },
          {
            "t": "voces.",
            "inicio": 5.4
          }
        ]
      },
      {
        "archivo": "seg-n7-burningsun.mp4",
        "duracionSeg": 11.6,
        "etiqueta": "Burning Sun",
        "texto": "Y en 2019, el caso Burning Sun destapó una red de corrupción, sobornos y cámaras ocultas alrededor de un club de Gangnam que salpicó a idols, empresarios y policías.",
        "palabras": [
          {
            "t": "Y",
            "inicio": 0.0
          },
          {
            "t": "en",
            "inicio": 0.52
          },
          {
            "t": "2019,",
            "inicio": 0.66
          },
          {
            "t": "el",
            "inicio": 1.92
          },
          {
            "t": "caso",
            "inicio": 1.96
          },
          {
            "t": "Burning",
            "inicio": 2.2
          },
          {
            "t": "Sun",
            "inicio": 2.6
          },
          {
            "t": "destapó",
            "inicio": 2.96
          },
          {
            "t": "una",
            "inicio": 3.58
          },
          {
            "t": "red",
            "inicio": 3.74
          },
          {
            "t": "de",
            "inicio": 4.0
          },
          {
            "t": "corrupción,",
            "inicio": 4.14
          },
          {
            "t": "sobornos",
            "inicio": 4.98
          },
          {
            "t": "y",
            "inicio": 5.58
          },
          {
            "t": "cámaras",
            "inicio": 5.8
          },
          {
            "t": "ocultas",
            "inicio": 6.24
          },
          {
            "t": "alrededor",
            "inicio": 6.68
          },
          {
            "t": "de",
            "inicio": 6.96
          },
          {
            "t": "un",
            "inicio": 7.38
          },
          {
            "t": "club",
            "inicio": 7.46
          },
          {
            "t": "de",
            "inicio": 7.64
          },
          {
            "t": "Gangnam",
            "inicio": 7.8
          },
          {
            "t": "que",
            "inicio": 8.18
          },
          {
            "t": "salpicó",
            "inicio": 8.48
          },
          {
            "t": "a",
            "inicio": 8.98
          },
          {
            "t": "idols,",
            "inicio": 9.14
          },
          {
            "t": "empresarios",
            "inicio": 9.74
          },
          {
            "t": "y",
            "inicio": 10.3
          },
          {
            "t": "policías.",
            "inicio": 10.58
          }
        ]
      },
      {
        "archivo": "seg-n7-sasaengs.mp4",
        "duracionSeg": 3.54,
        "etiqueta": "Sasaengs",
        "texto": "Súmale las sasaengs, fans que acosan a los artistas en sus casas,",
        "palabras": [
          {
            "t": "Súmale",
            "inicio": 0.0
          },
          {
            "t": "las",
            "inicio": 0.3
          },
          {
            "t": "sasaengs,",
            "inicio": 0.5
          },
          {
            "t": "fans",
            "inicio": 1.22
          },
          {
            "t": "que",
            "inicio": 1.62
          },
          {
            "t": "acosan",
            "inicio": 1.78
          },
          {
            "t": "a",
            "inicio": 2.16
          },
          {
            "t": "los",
            "inicio": 2.26
          },
          {
            "t": "artistas",
            "inicio": 2.36
          },
          {
            "t": "en",
            "inicio": 2.8
          },
          {
            "t": "sus",
            "inicio": 2.96
          },
          {
            "t": "casas,",
            "inicio": 3.1
          }
        ]
      },
      {
        "archivo": "seg-n7-dispatch.mp4",
        "duracionSeg": 8.72,
        "etiqueta": "Dispatch",
        "texto": "y a Dispatch, el medio que convierte la vida privada de los idols en espectáculo. Aquí el iceberg ya no es música. Es poder.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "a",
            "inicio": 0.34
          },
          {
            "t": "Dispatch,",
            "inicio": 0.46
          },
          {
            "t": "el",
            "inicio": 1.34
          },
          {
            "t": "medio",
            "inicio": 1.44
          },
          {
            "t": "que",
            "inicio": 1.64
          },
          {
            "t": "convierte",
            "inicio": 1.82
          },
          {
            "t": "la",
            "inicio": 2.24
          },
          {
            "t": "vida",
            "inicio": 2.4
          },
          {
            "t": "privada",
            "inicio": 2.58
          },
          {
            "t": "de",
            "inicio": 3.04
          },
          {
            "t": "los",
            "inicio": 3.16
          },
          {
            "t": "idols",
            "inicio": 3.28
          },
          {
            "t": "en",
            "inicio": 3.62
          },
          {
            "t": "espectáculo.",
            "inicio": 3.92
          },
          {
            "t": "Aquí",
            "inicio": 5.04
          },
          {
            "t": "el",
            "inicio": 5.76
          },
          {
            "t": "iceberg",
            "inicio": 5.88
          },
          {
            "t": "ya",
            "inicio": 6.16
          },
          {
            "t": "no",
            "inicio": 6.5
          },
          {
            "t": "es",
            "inicio": 6.7
          },
          {
            "t": "música.",
            "inicio": 6.88
          },
          {
            "t": "Es",
            "inicio": 7.72
          },
          {
            "t": "poder.",
            "inicio": 7.96
          }
        ]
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
        "duracionSeg": 13.77,
        "etiqueta": "SHINee · Jonghyun",
        "texto": "Nivel ocho: el costo humano. Este es el nivel más duro. La presión por la perfección, el acoso en redes y la vigilancia constante han tenido consecuencias reales. Jonghyun, de SHINee, en 2017.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.02
          },
          {
            "t": "ocho:",
            "inicio": 0.24
          },
          {
            "t": "el",
            "inicio": 1.28
          },
          {
            "t": "costo",
            "inicio": 1.38
          },
          {
            "t": "humano.",
            "inicio": 1.88
          },
          {
            "t": "Este",
            "inicio": 2.92
          },
          {
            "t": "es",
            "inicio": 3.18
          },
          {
            "t": "el",
            "inicio": 3.54
          },
          {
            "t": "nivel",
            "inicio": 3.68
          },
          {
            "t": "más",
            "inicio": 3.94
          },
          {
            "t": "duro.",
            "inicio": 4.38
          },
          {
            "t": "La",
            "inicio": 4.68
          },
          {
            "t": "presión",
            "inicio": 5.32
          },
          {
            "t": "por",
            "inicio": 5.66
          },
          {
            "t": "la",
            "inicio": 5.84
          },
          {
            "t": "perfección,",
            "inicio": 5.96
          },
          {
            "t": "el",
            "inicio": 6.92
          },
          {
            "t": "acoso",
            "inicio": 7.04
          },
          {
            "t": "en",
            "inicio": 7.36
          },
          {
            "t": "redes",
            "inicio": 7.56
          },
          {
            "t": "y",
            "inicio": 7.84
          },
          {
            "t": "la",
            "inicio": 8.14
          },
          {
            "t": "vigilancia",
            "inicio": 8.24
          },
          {
            "t": "constante",
            "inicio": 8.76
          },
          {
            "t": "han",
            "inicio": 9.34
          },
          {
            "t": "tenido",
            "inicio": 9.78
          },
          {
            "t": "consecuencias",
            "inicio": 10.06
          },
          {
            "t": "reales.",
            "inicio": 10.92
          },
          {
            "t": "Jonghyun,",
            "inicio": 11.9
          },
          {
            "t": "de",
            "inicio": 12.74
          },
          {
            "t": "SHINee,",
            "inicio": 12.8
          },
          {
            "t": "en",
            "inicio": 13.2
          },
          {
            "t": "2017.",
            "inicio": 13.42
          }
        ]
      },
      {
        "archivo": "seg-n8-sulli.mp4",
        "duracionSeg": 1.39,
        "etiqueta": "Sulli · f(x)",
        "texto": "Sulli",
        "palabras": [
          {
            "t": "Sulli",
            "inicio": 0.99
          }
        ]
      },
      {
        "archivo": "seg-n8-goohara.mp4",
        "duracionSeg": 7.5,
        "etiqueta": "Goo Hara · KARA",
        "texto": "y Goo Hara, en 2019. Tres pérdidas que obligaron a Corea a mirar de frente la salud mental de sus estrellas.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "Goo",
            "inicio": 0.3
          },
          {
            "t": "Hara,",
            "inicio": 0.5
          },
          {
            "t": "en",
            "inicio": 0.7
          },
          {
            "t": "2019.",
            "inicio": 1.06
          },
          {
            "t": "Tres",
            "inicio": 2.52
          },
          {
            "t": "pérdidas",
            "inicio": 2.74
          },
          {
            "t": "que",
            "inicio": 3.18
          },
          {
            "t": "obligaron",
            "inicio": 3.4
          },
          {
            "t": "a",
            "inicio": 3.82
          },
          {
            "t": "Corea",
            "inicio": 3.98
          },
          {
            "t": "a",
            "inicio": 4.36
          },
          {
            "t": "mirar",
            "inicio": 4.52
          },
          {
            "t": "de",
            "inicio": 4.8
          },
          {
            "t": "frente",
            "inicio": 4.92
          },
          {
            "t": "la",
            "inicio": 5.22
          },
          {
            "t": "salud",
            "inicio": 5.5
          },
          {
            "t": "mental",
            "inicio": 5.76
          },
          {
            "t": "de",
            "inicio": 6.16
          },
          {
            "t": "sus",
            "inicio": 6.32
          },
          {
            "t": "estrellas.",
            "inicio": 6.48
          }
        ]
      },
      {
        "archivo": "seg-n8-tara.mp4",
        "duracionSeg": 4.34,
        "etiqueta": "T-ARA",
        "texto": "El acoso dentro de los propios grupos destruyó a T-ARA en su mejor momento",
        "palabras": [
          {
            "t": "El",
            "inicio": 0.0
          },
          {
            "t": "acoso",
            "inicio": 0.14
          },
          {
            "t": "dentro",
            "inicio": 0.46
          },
          {
            "t": "de",
            "inicio": 0.76
          },
          {
            "t": "los",
            "inicio": 1.0
          },
          {
            "t": "propios",
            "inicio": 1.1
          },
          {
            "t": "grupos",
            "inicio": 1.52
          },
          {
            "t": "destruyó",
            "inicio": 1.84
          },
          {
            "t": "a",
            "inicio": 2.56
          },
          {
            "t": "T-ARA",
            "inicio": 2.72
          },
          {
            "t": "en",
            "inicio": 3.16
          },
          {
            "t": "su",
            "inicio": 3.42
          },
          {
            "t": "mejor",
            "inicio": 3.56
          },
          {
            "t": "momento",
            "inicio": 3.92
          }
        ]
      },
      {
        "archivo": "seg-n8-april.mp4",
        "duracionSeg": 2.7,
        "etiqueta": "APRIL",
        "texto": "y hundió a APRIL años después.",
        "palabras": [
          {
            "t": "y",
            "inicio": 0.0
          },
          {
            "t": "hundió",
            "inicio": 0.5
          },
          {
            "t": "a",
            "inicio": 0.8
          },
          {
            "t": "APRIL",
            "inicio": 0.96
          },
          {
            "t": "años",
            "inicio": 1.34
          },
          {
            "t": "después.",
            "inicio": 1.78
          }
        ]
      },
      {
        "archivo": "seg-n8-ladiescode.mp4",
        "duracionSeg": 15.3,
        "etiqueta": "Ladies' Code",
        "texto": "Y en 2014, el accidente de Ladies' Code, en el que murieron EunB y RiSe, recordó que detrás de cada agenda imposible hay personas agotadas viajando de madrugada. Nada de esto sale en los videoclips. Pero es parte de la historia.",
        "palabras": [
          {
            "t": "Y",
            "inicio": 0.0
          },
          {
            "t": "en",
            "inicio": 0.18
          },
          {
            "t": "2014,",
            "inicio": 0.3
          },
          {
            "t": "el",
            "inicio": 1.36
          },
          {
            "t": "accidente",
            "inicio": 1.44
          },
          {
            "t": "de",
            "inicio": 1.96
          },
          {
            "t": "Ladies'",
            "inicio": 2.06
          },
          {
            "t": "Code,",
            "inicio": 2.34
          },
          {
            "t": "en",
            "inicio": 2.7
          },
          {
            "t": "el",
            "inicio": 3.0
          },
          {
            "t": "que",
            "inicio": 3.1
          },
          {
            "t": "murieron",
            "inicio": 3.2
          },
          {
            "t": "EunB",
            "inicio": 3.56
          },
          {
            "t": "y",
            "inicio": 4.08
          },
          {
            "t": "RiSe,",
            "inicio": 4.32
          },
          {
            "t": "recordó",
            "inicio": 4.6
          },
          {
            "t": "que",
            "inicio": 5.46
          },
          {
            "t": "detrás",
            "inicio": 5.58
          },
          {
            "t": "de",
            "inicio": 5.94
          },
          {
            "t": "cada",
            "inicio": 6.08
          },
          {
            "t": "agenda",
            "inicio": 6.32
          },
          {
            "t": "imposible",
            "inicio": 6.72
          },
          {
            "t": "hay",
            "inicio": 7.44
          },
          {
            "t": "personas",
            "inicio": 7.78
          },
          {
            "t": "agotadas",
            "inicio": 8.1
          },
          {
            "t": "viajando",
            "inicio": 8.84
          },
          {
            "t": "de",
            "inicio": 9.42
          },
          {
            "t": "madrugada.",
            "inicio": 9.6
          },
          {
            "t": "Nada",
            "inicio": 10.66
          },
          {
            "t": "de",
            "inicio": 10.92
          },
          {
            "t": "esto",
            "inicio": 11.14
          },
          {
            "t": "sale",
            "inicio": 11.4
          },
          {
            "t": "en",
            "inicio": 11.8
          },
          {
            "t": "los",
            "inicio": 11.92
          },
          {
            "t": "videoclips.",
            "inicio": 12.04
          },
          {
            "t": "Pero",
            "inicio": 13.04
          },
          {
            "t": "es",
            "inicio": 13.32
          },
          {
            "t": "parte",
            "inicio": 13.88
          },
          {
            "t": "de",
            "inicio": 14.16
          },
          {
            "t": "la",
            "inicio": 14.36
          },
          {
            "t": "historia.",
            "inicio": 14.44
          }
        ]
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
        "duracionSeg": 13.44,
        "etiqueta": "Lost media",
        "texto": "Nivel nueve: el fondo. Aquí vive el lost media: videoclips que nunca se publicaron, demos filtradas que las agencias borran en horas, grupos nugu que debutaron y desaparecieron sin dejar rastro.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.02
          },
          {
            "t": "nueve:",
            "inicio": 0.34
          },
          {
            "t": "el",
            "inicio": 1.24
          },
          {
            "t": "fondo.",
            "inicio": 1.4
          },
          {
            "t": "Aquí",
            "inicio": 2.44
          },
          {
            "t": "vive",
            "inicio": 2.78
          },
          {
            "t": "el",
            "inicio": 3.06
          },
          {
            "t": "lost",
            "inicio": 3.32
          },
          {
            "t": "media:",
            "inicio": 3.58
          },
          {
            "t": "videoclips",
            "inicio": 4.38
          },
          {
            "t": "que",
            "inicio": 4.98
          },
          {
            "t": "nunca",
            "inicio": 5.18
          },
          {
            "t": "se",
            "inicio": 5.5
          },
          {
            "t": "publicaron,",
            "inicio": 5.72
          },
          {
            "t": "demos",
            "inicio": 6.7
          },
          {
            "t": "filtradas",
            "inicio": 6.88
          },
          {
            "t": "que",
            "inicio": 7.38
          },
          {
            "t": "las",
            "inicio": 7.58
          },
          {
            "t": "agencias",
            "inicio": 7.74
          },
          {
            "t": "borran",
            "inicio": 8.1
          },
          {
            "t": "en",
            "inicio": 8.6
          },
          {
            "t": "horas,",
            "inicio": 8.78
          },
          {
            "t": "grupos",
            "inicio": 9.52
          },
          {
            "t": "nugu",
            "inicio": 9.8
          },
          {
            "t": "que",
            "inicio": 10.22
          },
          {
            "t": "debutaron",
            "inicio": 10.42
          },
          {
            "t": "y",
            "inicio": 10.98
          },
          {
            "t": "desaparecieron",
            "inicio": 11.14
          },
          {
            "t": "sin",
            "inicio": 11.86
          },
          {
            "t": "dejar",
            "inicio": 12.1
          },
          {
            "t": "rastro.",
            "inicio": 12.48
          }
        ]
      },
      {
        "archivo": "seg-n9-bestie.mp4",
        "duracionSeg": 4.28,
        "etiqueta": "BESTie",
        "texto": "BESTie, cuyo sello quebró en 2018 y nunca más se supo de ellas.",
        "palabras": [
          {
            "t": "BESTie,",
            "inicio": 0.0
          },
          {
            "t": "cuyo",
            "inicio": 0.8
          },
          {
            "t": "sello",
            "inicio": 1.04
          },
          {
            "t": "quebró",
            "inicio": 1.3
          },
          {
            "t": "en",
            "inicio": 1.62
          },
          {
            "t": "2018",
            "inicio": 1.7
          },
          {
            "t": "y",
            "inicio": 2.32
          },
          {
            "t": "nunca",
            "inicio": 2.8
          },
          {
            "t": "más",
            "inicio": 3.18
          },
          {
            "t": "se",
            "inicio": 3.54
          },
          {
            "t": "supo",
            "inicio": 3.66
          },
          {
            "t": "de",
            "inicio": 3.9
          },
          {
            "t": "ellas.",
            "inicio": 4.06
          }
        ]
      },
      {
        "archivo": "seg-n9-wassup.mp4",
        "duracionSeg": 2.9,
        "etiqueta": "WA$$UP",
        "texto": "WA$$UP, que terminó en demandas.",
        "palabras": [
          {
            "t": "WA$$UP,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 1.42
          },
          {
            "t": "terminó",
            "inicio": 1.42
          },
          {
            "t": "en",
            "inicio": 1.88
          },
          {
            "t": "demandas.",
            "inicio": 1.98
          }
        ]
      },
      {
        "archivo": "seg-n9-nugu.mp4",
        "duracionSeg": 26.38,
        "etiqueta": "Grupos nugu",
        "texto": "Cientos de grupos que entrenaron años para una sola canción. Y casos que siguen sin resolverse del todo, enterrados entre rumores y archivos borrados. Este es el fondo del iceberg: lo que la industria no quiere que veas y lo que los fans se niegan a olvidar. Ahora dime en los comentarios: ¿hasta qué nivel llegaste tú? Si te gusta este formato, el próximo iceberg puede ser el de los solistas. Suscríbete, porque seguimos bajando.",
        "palabras": [
          {
            "t": "Cientos",
            "inicio": 0.0
          },
          {
            "t": "de",
            "inicio": 0.42
          },
          {
            "t": "grupos",
            "inicio": 0.62
          },
          {
            "t": "que",
            "inicio": 0.88
          },
          {
            "t": "entrenaron",
            "inicio": 1.1
          },
          {
            "t": "años",
            "inicio": 1.5
          },
          {
            "t": "para",
            "inicio": 1.96
          },
          {
            "t": "una",
            "inicio": 2.26
          },
          {
            "t": "sola",
            "inicio": 2.48
          },
          {
            "t": "canción.",
            "inicio": 2.84
          },
          {
            "t": "Y",
            "inicio": 3.86
          },
          {
            "t": "casos",
            "inicio": 3.94
          },
          {
            "t": "que",
            "inicio": 4.18
          },
          {
            "t": "siguen",
            "inicio": 4.4
          },
          {
            "t": "sin",
            "inicio": 4.72
          },
          {
            "t": "resolverse",
            "inicio": 4.92
          },
          {
            "t": "del",
            "inicio": 5.46
          },
          {
            "t": "todo,",
            "inicio": 5.72
          },
          {
            "t": "enterrados",
            "inicio": 6.4
          },
          {
            "t": "entre",
            "inicio": 6.86
          },
          {
            "t": "rumores",
            "inicio": 7.16
          },
          {
            "t": "y",
            "inicio": 7.7
          },
          {
            "t": "archivos",
            "inicio": 7.94
          },
          {
            "t": "borrados.",
            "inicio": 8.38
          },
          {
            "t": "Este",
            "inicio": 9.5
          },
          {
            "t": "es",
            "inicio": 9.78
          },
          {
            "t": "el",
            "inicio": 10.0
          },
          {
            "t": "fondo",
            "inicio": 10.14
          },
          {
            "t": "del",
            "inicio": 10.5
          },
          {
            "t": "iceberg:",
            "inicio": 10.72
          },
          {
            "t": "lo",
            "inicio": 11.48
          },
          {
            "t": "que",
            "inicio": 11.56
          },
          {
            "t": "la",
            "inicio": 11.64
          },
          {
            "t": "industria",
            "inicio": 11.78
          },
          {
            "t": "no",
            "inicio": 12.2
          },
          {
            "t": "quiere",
            "inicio": 12.46
          },
          {
            "t": "que",
            "inicio": 12.72
          },
          {
            "t": "veas",
            "inicio": 12.9
          },
          {
            "t": "y",
            "inicio": 13.24
          },
          {
            "t": "lo",
            "inicio": 13.58
          },
          {
            "t": "que",
            "inicio": 13.68
          },
          {
            "t": "los",
            "inicio": 13.78
          },
          {
            "t": "fans",
            "inicio": 13.94
          },
          {
            "t": "se",
            "inicio": 14.18
          },
          {
            "t": "niegan",
            "inicio": 14.5
          },
          {
            "t": "a",
            "inicio": 14.92
          },
          {
            "t": "olvidar.",
            "inicio": 15.06
          },
          {
            "t": "Ahora",
            "inicio": 15.98
          },
          {
            "t": "dime",
            "inicio": 16.24
          },
          {
            "t": "en",
            "inicio": 16.48
          },
          {
            "t": "los",
            "inicio": 16.64
          },
          {
            "t": "comentarios:",
            "inicio": 16.7
          },
          {
            "t": "¿hasta",
            "inicio": 17.68
          },
          {
            "t": "qué",
            "inicio": 17.9
          },
          {
            "t": "nivel",
            "inicio": 18.16
          },
          {
            "t": "llegaste",
            "inicio": 18.48
          },
          {
            "t": "tú?",
            "inicio": 18.92
          },
          {
            "t": "Si",
            "inicio": 19.7
          },
          {
            "t": "te",
            "inicio": 19.82
          },
          {
            "t": "gusta",
            "inicio": 19.94
          },
          {
            "t": "este",
            "inicio": 20.16
          },
          {
            "t": "formato,",
            "inicio": 20.38
          },
          {
            "t": "el",
            "inicio": 21.2
          },
          {
            "t": "próximo",
            "inicio": 21.28
          },
          {
            "t": "iceberg",
            "inicio": 21.52
          },
          {
            "t": "puede",
            "inicio": 22.08
          },
          {
            "t": "ser",
            "inicio": 22.34
          },
          {
            "t": "el",
            "inicio": 22.6
          },
          {
            "t": "de",
            "inicio": 22.7
          },
          {
            "t": "los",
            "inicio": 22.78
          },
          {
            "t": "solistas.",
            "inicio": 22.9
          },
          {
            "t": "Suscríbete,",
            "inicio": 23.94
          },
          {
            "t": "porque",
            "inicio": 24.78
          },
          {
            "t": "seguimos",
            "inicio": 25.0
          },
          {
            "t": "bajando.",
            "inicio": 25.56
          }
        ]
      }
    ]
  }
];
