window.PILOT_FORM_SECTIONS = [
  {
    "id": 1,
    "title": "Información del participante",
    "description": "",
    "questions": [
      {
        "id": 1,
        "text": "Nombre y apellidos.",
        "type": "text",
        "options": [],
        "required": true
      },
      {
        "id": 2,
        "text": "Puesto o área de trabajo.",
        "type": "text",
        "options": [],
        "required": true
      },
      {
        "id": 3,
        "text": "Fecha en que completó el curso.",
        "type": "date",
        "options": [],
        "required": true
      },
      {
        "id": 4,
        "text": "¿Había utilizado anteriormente la plataforma TalentLMS?",
        "type": "radio",
        "options": [
          "Sí",
          "No",
          "No estoy seguro"
        ],
        "required": true
      },
      {
        "id": 5,
        "text": "¿Con qué frecuencia utiliza plataformas de cursos en línea?",
        "type": "radio",
        "options": [
          "Nunca",
          "Rara vez",
          "Algunas veces al año",
          "Varias veces al mes",
          "Frecuentemente"
        ],
        "required": true
      }
    ],
    "icon": "person"
  },
  {
    "id": 2,
    "title": "Equipo y conexión utilizada",
    "description": "",
    "questions": [
      {
        "id": 6,
        "text": "¿Qué equipo utilizó para completar el curso?",
        "type": "radio",
        "options": [
          "Computadora de escritorio",
          "Computadora portátil",
          "Tableta",
          "Teléfono celular",
          "Otro"
        ],
        "required": true
      },
      {
        "id": 7,
        "text": "Indique la marca o modelo del equipo, si lo conoce.",
        "type": "text",
        "options": [],
        "required": true
      },
      {
        "id": 8,
        "text": "¿Qué sistema operativo utilizó?",
        "type": "radio",
        "options": [
          "Windows",
          "macOS",
          "iOS",
          "Android",
          "ChromeOS",
          "Otro",
          "No lo sé"
        ],
        "required": true
      },
      {
        "id": 9,
        "text": "¿Qué navegador utilizó?",
        "type": "radio",
        "options": [
          "Google Chrome",
          "Safari",
          "Microsoft Edge",
          "Mozilla Firefox",
          "Otro",
          "No lo sé"
        ],
        "required": true
      },
      {
        "id": 10,
        "text": "¿Qué tipo de conexión utilizó?",
        "type": "radio",
        "options": [
          "Wi-Fi",
          "Cable de internet",
          "Datos móviles",
          "Red del lugar de trabajo",
          "Otro",
          "No lo sé"
        ],
        "required": true
      },
      {
        "id": 11,
        "text": "¿Utilizó audífonos?",
        "type": "radio",
        "options": [
          "Sí",
          "No",
          "Solamente en algunas secciones"
        ],
        "required": true
      },
      {
        "id": 12,
        "text": "¿Completó todo el curso utilizando el mismo equipo?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 13,
        "text": "En caso de haber cambiado de equipo, explique la razón.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 12,
          "operator": "equals",
          "value": "No"
        },
        "allowNA": true
      },
      {
        "id": 14,
        "text": "¿Dónde completó principalmente el curso?",
        "type": "radio",
        "options": [
          "En el lugar de trabajo",
          "En mi hogar",
          "En otro lugar"
        ],
        "required": true
      },
      {
        "id": 15,
        "text": "El lugar donde completé el curso me permitió concentrarme adecuadamente.",
        "type": "scale5",
        "options": [],
        "required": true
      }
    ],
    "icon": "devices"
  },
  {
    "id": 3,
    "title": "Registro de duración",
    "description": "Estos datos se completan automáticamente con el cronómetro de la evaluación y no requieren entrada manual.",
    "questions": [
      {
        "id": 16,
        "text": "Hora en que comenzó el curso.",
        "type": "time",
        "options": [],
        "required": true
      },
      {
        "id": 17,
        "text": "Hora en que terminó el curso.",
        "type": "time",
        "options": [],
        "required": true
      },
      {
        "id": 18,
        "text": "Tiempo activo registrado en el cronómetro.",
        "type": "duration",
        "options": [],
        "required": true
      },
      {
        "id": 19,
        "text": "Tiempo total aproximado de pausas personales.",
        "type": "duration",
        "options": [],
        "required": true
      },
      {
        "id": 20,
        "text": "Cantidad de pausas registradas automáticamente.",
        "type": "number",
        "options": [],
        "required": true
      },
      {
        "id": 21,
        "text": "¿Tuvo que completar el curso en más de una sesión?",
        "type": "radio",
        "options": [
          "No, lo completé en una sola sesión",
          "Sí, en dos sesiones",
          "Sí, en tres o más sesiones"
        ],
        "required": true
      },
      {
        "id": 22,
        "text": "En general, la duración total del curso fue:",
        "type": "radio",
        "options": [
          "Mucho más corta de lo necesario",
          "Un poco más corta de lo necesario",
          "Adecuada",
          "Un poco más larga de lo necesario",
          "Mucho más larga de lo necesario"
        ],
        "required": true
      },
      {
        "id": 23,
        "text": "¿Hubo alguna sección que le pareciera demasiado larga?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 24,
        "text": "Si contestó “Sí”, indique el nombre de la sección y explique por qué le pareció larga.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 23,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      },
      {
        "id": 25,
        "text": "¿Hubo alguna sección que le pareciera demasiado corta o que necesitara más explicación?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 26,
        "text": "Si contestó “Sí”, indique cuál.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 25,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      }
    ],
    "icon": "timer"
  },
  {
    "id": 4,
    "title": "Facilidad de uso de la plataforma",
    "description": "“Facilidad de uso” se refiere a qué tan sencillo fue navegar, encontrar el contenido, identificar los botones y comprender qué debía hacer en cada momento.",
    "questions": [
      {
        "id": 27,
        "text": "Fue fácil acceder al curso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 28,
        "text": "La organización de los módulos fue clara.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 29,
        "text": "Fue fácil identificar por dónde debía comenzar.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 30,
        "text": "Siempre pude identificar cuál era el próximo paso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 31,
        "text": "Los botones y menús fueron fáciles de localizar.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 32,
        "text": "Fue fácil regresar a una sección anterior.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 33,
        "text": "El indicador de progreso me ayudó a saber cuánto había completado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 34,
        "text": "Las instrucciones de navegación fueron suficientes.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 35,
        "text": "La plataforma respondió de la manera que esperaba al seleccionar los botones.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 36,
        "text": "Considero que la plataforma es intuitiva.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 37,
        "text": "Podría completar otro curso en esta plataforma sin necesitar ayuda adicional.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 38,
        "text": "¿En algún momento no supo qué debía hacer para continuar?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 39,
        "text": "Si contestó “Sí”, indique en qué sección ocurrió y qué esperaba encontrar.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 38,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      },
      {
        "id": 40,
        "text": "¿Necesitó ayuda de otra persona para continuar?",
        "type": "radio",
        "options": [
          "No",
          "Sí, una vez",
          "Sí, más de una vez"
        ],
        "required": true
      }
    ],
    "icon": "navigation"
  },
  {
    "id": 5,
    "title": "Calidad de la presentación",
    "description": "“Calidad de la presentación” se refiere a la apariencia visual, organización, legibilidad y calidad de imágenes, audio, videos, diapositivas y consistencia entre los materiales.",
    "questions": [
      {
        "id": 41,
        "text": "Los textos se podían leer con facilidad.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 42,
        "text": "El tamaño de las letras fue adecuado para el equipo utilizado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 43,
        "text": "Los colores y contrastes facilitaron la lectura.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 44,
        "text": "Las imágenes y gráficos se veían con claridad.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 45,
        "text": "Las diapositivas estaban organizadas y no contenían información excesiva.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 46,
        "text": "La apariencia visual fue consistente entre las diferentes secciones.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 47,
        "text": "La calidad del audio fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 48,
        "text": "La calidad de los videos fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 49,
        "text": "La música o los efectos de sonido, cuando estaban presentes, no dificultaron escuchar la narración.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 50,
        "text": "Las demostraciones visuales ayudaron a comprender el contenido.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 51,
        "text": "La presentación del curso se percibió profesional.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 52,
        "text": "La calidad general de la presentación fue adecuada para una capacitación laboral.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 53,
        "text": "¿Encontró algún texto demasiado pequeño, imagen poco clara o audio difícil de escuchar?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 54,
        "text": "Describa el problema e indique la sección donde ocurrió.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 53,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      }
    ],
    "icon": "presentation"
  },
  {
    "id": 6,
    "title": "Videos y narraciones",
    "description": "",
    "questions": [
      {
        "id": 55,
        "text": "La duración de los videos fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 56,
        "text": "El ritmo de las narraciones permitió comprender la información.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 57,
        "text": "La voz de las narraciones se escuchó con claridad.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 58,
        "text": "Los videos mantuvieron mi atención.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 59,
        "text": "Los videos presentaron la información de manera directa y organizada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 60,
        "text": "Las imágenes o animaciones coincidían con la información explicada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 61,
        "text": "Pude controlar los videos cuando necesitaba pausar, repetir o adelantar.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 62,
        "text": "La cantidad de videos fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 63,
        "text": "¿Tuvo que repetir algún video porque la explicación no fue clara?",
        "type": "radio",
        "options": [
          "No",
          "Sí, una vez",
          "Sí, varias veces"
        ],
        "required": true
      },
      {
        "id": 64,
        "text": "Indique cuál video tuvo que repetir y explique la razón.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 63,
          "operator": "notEquals",
          "value": "No"
        },
        "allowNA": true
      },
      {
        "id": 65,
        "text": "¿Hubo algún video que podría acortarse sin perder información importante?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 66,
        "text": "¿Hubo algún video que necesitara más ejemplos o explicaciones?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ],
    "icon": "video"
  },
  {
    "id": 7,
    "title": "Contenido del curso",
    "description": "",
    "questions": [
      {
        "id": 67,
        "text": "Los objetivos del curso quedaron claros desde el inicio.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 68,
        "text": "La información se presentó en un orden lógico.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 69,
        "text": "Las explicaciones fueron fáciles de comprender.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 70,
        "text": "Los términos utilizados fueron apropiados para los empleados.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 71,
        "text": "Los ejemplos estuvieron relacionados con situaciones reales del trabajo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 72,
        "text": "Las demostraciones ayudaron a comprender cómo aplicar la información.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 73,
        "text": "La cantidad de información presentada en cada sección fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 74,
        "text": "El contenido evitó repeticiones innecesarias.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 75,
        "text": "Pude identificar los puntos más importantes del curso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 76,
        "text": "Al finalizar, comprendí lo que se esperaba que aprendiera.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 77,
        "text": "Considero que puedo aplicar lo aprendido en mi trabajo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 78,
        "text": "¿Qué parte del contenido le resultó más útil?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 79,
        "text": "¿Qué parte del contenido le resultó más difícil de comprender?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 80,
        "text": "¿Encontró información repetida o innecesaria?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 81,
        "text": "¿Qué información considera que debería añadirse?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 82,
        "text": "¿Qué información considera que podría eliminarse o resumirse?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ],
    "icon": "content"
  },
  {
    "id": 8,
    "title": "Preguntas, prácticas y actividades interactivas",
    "description": "",
    "questions": [
      {
        "id": 83,
        "text": "Las instrucciones de las prácticas fueron claras.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 84,
        "text": "Comprendí qué debía hacer antes de comenzar cada actividad.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 85,
        "text": "Las prácticas estaban relacionadas con el contenido explicado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 86,
        "text": "Las preguntas evaluaron información importante del curso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 87,
        "text": "Las preguntas estaban redactadas claramente.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 88,
        "text": "Las opciones de respuesta eran fáciles de interpretar.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 89,
        "text": "El nivel de dificultad fue apropiado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 90,
        "text": "Las actividades me ayudaron a confirmar si había comprendido el contenido.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 91,
        "text": "La retroalimentación luego de contestar fue útil.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 92,
        "text": "Las partes interactivas funcionaron correctamente en el equipo utilizado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 93,
        "text": "La cantidad de preguntas y actividades fue adecuada.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 94,
        "text": "¿Encontró alguna pregunta confusa o con más de una respuesta que pareciera correcta?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 95,
        "text": "Copie o describa la pregunta y explique por qué le pareció confusa.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 94,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      },
      {
        "id": 96,
        "text": "¿Alguna actividad no funcionó como esperaba?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 97,
        "text": "Describa la actividad, el equipo utilizado y lo que ocurrió.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 96,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      },
      {
        "id": 98,
        "text": "¿Qué actividad o práctica le ayudó más a aprender?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 99,
        "text": "¿Qué actividad podría mejorarse?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ],
    "icon": "interactive"
  },
  {
    "id": 9,
    "title": "Funcionamiento técnico",
    "description": "",
    "questions": [
      {
        "id": 100,
        "text": "Los módulos cargaron rápidamente.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 101,
        "text": "Los videos se reprodujeron sin interrupciones.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 102,
        "text": "Las imágenes y documentos abrieron correctamente.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 103,
        "text": "Las actividades interactivas respondieron correctamente.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 104,
        "text": "La plataforma guardó mi progreso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 105,
        "text": "No experimenté cierres inesperados ni errores.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 106,
        "text": "El curso se adaptó correctamente al tamaño de la pantalla de mi equipo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 107,
        "text": "Pude completar el curso sin asistencia técnica.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 108,
        "text": "¿Experimentó alguno de los siguientes problemas? Puede seleccionar más de uno.",
        "type": "checkbox",
        "options": [
          "Página que no cargó",
          "Video que no reprodujo",
          "Audio que no se escuchó",
          "Imagen que no apareció",
          "Documento que no abrió",
          "Botón que no funcionó",
          "Actividad que no permitió continuar",
          "Progreso que no se guardó",
          "Texto o contenido fuera de la pantalla",
          "Plataforma lenta",
          "Cierre inesperado",
          "Problema para iniciar sesión",
          "Ninguno",
          "Otro"
        ],
        "required": true
      },
      {
        "id": 109,
        "text": "Indique el módulo o sección donde ocurrió el problema.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 108,
          "operator": "notContainsOnly",
          "value": "Ninguno"
        },
        "allowNA": true
      },
      {
        "id": 110,
        "text": "¿El problema le impidió continuar?",
        "type": "radio",
        "options": [
          "No",
          "Sí, temporalmente",
          "Sí, no pude completar esa sección",
          "Sí, no pude completar el curso"
        ],
        "required": true,
        "condition": {
          "question": 108,
          "operator": "notContainsOnly",
          "value": "Ninguno"
        }
      },
      {
        "id": 111,
        "text": "Explique cómo resolvió el problema o si necesitó ayuda.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 108,
          "operator": "notContainsOnly",
          "value": "Ninguno"
        },
        "allowNA": true
      }
    ],
    "icon": "technical"
  },
  {
    "id": 10,
    "title": "Experiencia según el equipo utilizado",
    "description": "Evalúe la comodidad y funcionamiento del curso específicamente desde el equipo que utilizó.",
    "questions": [
      {
        "id": 112,
        "text": "Tomar el curso desde este equipo fue cómodo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 113,
        "text": "El tamaño de la pantalla fue adecuado.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 114,
        "text": "Los botones fueron fáciles de seleccionar.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 115,
        "text": "Los textos se podían leer sin ampliar constantemente la pantalla.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 116,
        "text": "Las actividades fueron fáciles de completar desde este equipo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 117,
        "text": "Los videos se visualizaron correctamente.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 118,
        "text": "Recomendaría utilizar este tipo de equipo para completar el curso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 119,
        "text": "En general, ¿cómo describiría su experiencia tomando el curso desde este equipo?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 120,
        "text": "¿Considera que habría tenido una mejor experiencia utilizando otro equipo?",
        "type": "radio",
        "options": [
          "Sí",
          "No",
          "No estoy seguro"
        ],
        "required": true
      },
      {
        "id": 121,
        "text": "Explique su respuesta.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 120,
          "operator": "notEquals",
          "value": "No"
        },
        "allowNA": true
      },
      {
        "id": 122,
        "text": "¿Qué equipo recomendaría para tomar este curso?",
        "type": "radio",
        "options": [
          "Computadora de escritorio",
          "Computadora portátil",
          "Tableta",
          "Teléfono celular",
          "Cualquiera de los anteriores",
          "No estoy seguro"
        ],
        "required": true
      }
    ],
    "icon": "device"
  },
  {
    "id": 11,
    "title": "Comparación con las capacitaciones presenciales",
    "description": "Compare su experiencia digital con las reuniones o capacitaciones presenciales habituales.",
    "questions": [
      {
        "id": 123,
        "text": "Este modelo me permitió completar la capacitación a mi propio ritmo.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 124,
        "text": "El formato digital facilitó mi concentración.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 125,
        "text": "El curso digital presentó la información de manera más organizada que una reunión tradicional.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 126,
        "text": "Las demostraciones y prácticas ayudaron a comprender la información.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 127,
        "text": "Pude revisar nuevamente las partes que necesitaba.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 128,
        "text": "Considero que este modelo puede reducir el tiempo dedicado a reuniones presenciales.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 129,
        "text": "Considero que este modelo es efectivo para este tipo de capacitación.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 130,
        "text": "Preferiría tomar futuros cursos similares mediante esta plataforma.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 131,
        "text": "Considero que algunos temas todavía necesitarían una orientación presencial.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 132,
        "text": "En comparación con una capacitación presencial, este curso fue:",
        "type": "radio",
        "options": [
          "Mucho menos efectivo",
          "Menos efectivo",
          "Igual de efectivo",
          "Más efectivo",
          "Mucho más efectivo"
        ],
        "required": true
      },
      {
        "id": 133,
        "text": "¿Qué ventajas encontró en este modelo digital?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 134,
        "text": "¿Qué aspectos de una capacitación presencial hicieron falta?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 135,
        "text": "¿Recomendaría combinar este curso con una reunión breve de preguntas y respuestas?",
        "type": "radio",
        "options": [
          "Sí",
          "No",
          "Depende del tema"
        ],
        "required": true
      }
    ],
    "icon": "compare"
  },
  {
    "id": 12,
    "title": "Evaluación general",
    "description": "",
    "questions": [
      {
        "id": 136,
        "text": "En general, estoy satisfecho con la experiencia del curso.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 137,
        "text": "El curso cumplió con su propósito.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 138,
        "text": "Recomendaría este curso a otros empleados.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 139,
        "text": "Me siento preparado para utilizar lo aprendido.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 140,
        "text": "El curso está listo para ser utilizado por otros empleados.",
        "type": "scale5",
        "options": [],
        "required": true
      },
      {
        "id": 141,
        "text": "Califique su experiencia general con el curso.",
        "type": "scale10",
        "options": [],
        "required": true
      },
      {
        "id": 142,
        "text": "¿Cuál fue el aspecto mejor logrado del curso?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 143,
        "text": "¿Cuál fue la principal dificultad que experimentó?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 144,
        "text": "Mencione una mejora que debería realizarse antes de publicar el curso.",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 145,
        "text": "¿Hubo algún momento en que consideró abandonar o detener el curso?",
        "type": "radio",
        "options": [
          "Sí",
          "No"
        ],
        "required": true
      },
      {
        "id": 146,
        "text": "Si contestó “Sí”, explique qué ocurrió.",
        "type": "textarea",
        "options": [],
        "required": true,
        "condition": {
          "question": 145,
          "operator": "equals",
          "value": "Sí"
        },
        "allowNA": true
      },
      {
        "id": 147,
        "text": "¿Hay alguna sección que deba revisarse con prioridad?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 148,
        "text": "¿Qué elemento añadiría para mejorar la experiencia?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 149,
        "text": "¿Qué elemento eliminaría o simplificaría?",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      },
      {
        "id": 150,
        "text": "Comentarios o recomendaciones adicionales.",
        "type": "textarea",
        "options": [],
        "required": true,
        "allowNA": true
      }
    ],
    "icon": "star"
  }
];
