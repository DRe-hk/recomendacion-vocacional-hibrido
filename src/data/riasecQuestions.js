/**
 * Preguntas del Test de Orientación Vocacional organizadas en 6 Secciones Temáticas.
 * Textos adaptados para el usuario estudiante: lenguaje directo, cálido e invitante.
 */

export const THEMATIC_BLOCKS = [
  {
    id: "R",
    code: "Práctica y Tecnología",
    title: "1. Tus Intereses Prácticos, Técnicos y Manuales",
    badge: "Trabajo Práctico",
    icon: "Wrench",
    color: "#2563EB", // Azul real elegante
    description: "¿Qué tanto te atrae construir, reparar, utilizar herramientas, tecnología o realizar actividades prácticas al aire libre?",
    items: [
      { id: "R1", text: "Me agrada armar, desarmar o reparar aparatos electrónicos, dispositivos o herramientas." },
      { id: "R2", text: "Prefiero actividades donde pueda ver resultados físicos, tangibles y concretos de mi trabajo." },
      { id: "R3", text: "Me atrae la idea de trabajar en proyectos de ingeniería, obras de construcción, campos agrícolas o talleres." },
      { id: "R4", text: "Disfruto operar máquinas, vehículos, instrumental de precisión o equipos tecnológicos." }
    ],
    reflectionPrompt: {
      label: "¡Cuéntanos más sobre este tema!",
      placeholder: "Describe en tus propias palabras: ¿Qué tipo de proyectos prácticos, experimentos, herramientas o actividades al aire libre te gusta realizar en tu tiempo libre?",
      hint: "Por ejemplo: Me gusta desarmar circuitos para ver cómo funcionan, arreglar mi computadora, o colaborar en proyectos de construcción y tecnología."
    }
  },
  {
    id: "I",
    code: "Ciencia e Investigación",
    title: "2. Tu Curiosidad y Gusto por la Ciencia",
    badge: "Análisis e Indagación",
    icon: "Microscope",
    color: "#059669", // Verde esmeralda elegante
    description: "¿Te apasiona investigar el porqué de las cosas, resolver acertijos lógicos o explorar descubrimientos científicos?",
    items: [
      { id: "I1", text: "Disfruto resolver problemas científicos, matemáticos o acertijos lógicos complejos." },
      { id: "I2", text: "Me gusta investigar a fondo los motivos y el funcionamiento de los fenómenos naturales o sociales." },
      { id: "I3", text: "Prefiero leer libros o artículos de divulgación científica y análisis especializado." },
      { id: "I4", text: "Me gustaría trabajar en laboratorios, realizando experimentos o analizando información detallada." }
    ],
    reflectionPrompt: {
      label: "¡Queremos conocer tus inquietudes académicas!",
      placeholder: "Cuéntanos: ¿Qué temas científicos, enigmas del universo, problemas de la salud o teorías te generan curiosidad y te gusta investigar?",
      hint: "Por ejemplo: Me apasiona entender la biología celular, analizar patrones matemáticos o investigar cómo se solucionan los problemas ambientales."
    }
  },
  {
    id: "A",
    code: "Creatividad y Diseño",
    title: "3. Tu Creatividad y Expresión Personal",
    badge: "Arte e Innovación",
    icon: "Palette",
    color: "#D97706", // Ámbar cálido
    description: "¿De qué forma te gusta dar rienda suelta a tu imaginación, diseñar, crear cosas originales o apreciar el arte?",
    items: [
      { id: "A1", text: "Me apasiona crear cosas originales: diseños visuales, dibujos, escritos, música o contenido audiovisual." },
      { id: "A2", text: "Prefiero espacios de trabajo abiertos y flexibles donde pueda proponer ideas sin ataduras." },
      { id: "A3", text: "Me fascina el diseño, la arquitectura, la estética, la fotografía o las expresiones culturales." },
      { id: "A4", text: "Suelo buscar soluciones creativas y poco convencionales a los retos cotidianos." }
    ],
    reflectionPrompt: {
      label: "¡Exprésate libremente!",
      placeholder: "¿De qué manera te gusta mostrar tu lado creativo? (diseño gráfico, dibujo, planos, escritura, música, edición de video...)",
      hint: "Por ejemplo: Me encanta dibujar planos de casas en 3D, escribir historias, componer música o diseñar prototipos visuales de páginas web."
    }
  },
  {
    id: "S",
    code: "Ayuda y Sociedad",
    title: "4. Tu Vocación de Ayuda, Salud y Colaboración",
    badge: "Trato Humano",
    icon: "HeartHandshake",
    color: "#E11D48", // Rosa carmesí elegante
    description: "¿Sientes satisfacción al enseñar, brindar apoyo emocional, cuidar la salud de las personas o colaborar con tu comunidad?",
    items: [
      { id: "S1", text: "Siento gran satisfacción al orientar, escuchar o acompañar a personas que necesitan ayuda." },
      { id: "S2", text: "Me gustaría enseñar, compartir conocimientos o capacitar a jóvenes y grupos sociales." },
      { id: "S3", text: "Me interesa velar por la salud, la nutrición y el bienestar de los demás." },
      { id: "S4", text: "Prefiero trabajar en equipo, dialogar e interactuar de forma empática con la gente." }
    ],
    reflectionPrompt: {
      label: "¡Cuéntanos sobre tu relación con los demás!",
      placeholder: "¿Cómo te sientes al cuidar a personas enfermas, enseñar a otros, organizar iniciativas sociales o apoyar en tu comunidad?",
      hint: "Por ejemplo: Me nace atender y cuidar la salud de las personas en hospitales, me gustaría ser docente o apoyar en proyectos sociales de mi región."
    }
  },
  {
    id: "E",
    code: "Liderazgo y Emprendimiento",
    title: "5. Tu Liderazgo, Metas y Proyectos",
    badge: "Visión & Negocios",
    icon: "TrendingUp",
    color: "#7C3AED", // Violeta profundo
    description: "¿Te motiva guiar equipos, impulsar tu propio negocio, tomar decisiones estratégicas y convencer con tus ideas?",
    items: [
      { id: "E1", text: "Me gusta tomar la iniciativa, liderar equipos y motivar a otros para alcanzar objetivos." },
      { id: "E2", text: "Tengo facilidad para exponer mis ideas, negociar o convencer a las personas." },
      { id: "E3", text: "Me atrae la idea de fundar mi propia empresa, gestionar proyectos o dirigir negocios." },
      { id: "E4", text: "Me motivan los grandes retos, los debates y asumir responsabilidades importantes." }
    ],
    reflectionPrompt: {
      label: "¡Comparte tus grandes metas!",
      placeholder: "¿Qué proyectos o empresas te gustaría crear o dirigir en el futuro, y cómo te imaginas liderando a tu equipo?",
      hint: "Por ejemplo: Quisiera crear mi propio estudio o firma tecnológica, negociar proyectos de inversión y liderar equipos multidisciplinarios."
    }
  },
  {
    id: "C",
    code: "Organización y Procesos",
    title: "6. Tu Capacidad de Organización y Método",
    badge: "Orden & Estructura",
    icon: "ClipboardCheck",
    color: "#475569", // Pizarra sobrio
    description: "¿Te agrada mantener el orden, estructurar datos numéricos, administrar presupuestos o seguir reglas claras?",
    items: [
      { id: "C1", text: "Disfruto organizar información, llevar controles detallados y trabajar metódicamente." },
      { id: "C2", text: "Me siento cómodo trabajando con números, registros contables, presupuestos y hojas de cálculo." },
      { id: "C3", text: "Prefiero contar con instrucciones claras y métodos de trabajo bien establecidos." },
      { id: "C4", text: "Soy meticuloso al revisar detalles, datos o documentos para evitar errores." }
    ],
    reflectionPrompt: {
      label: "¡Cuéntanos sobre tus hábitos de trabajo!",
      placeholder: "¿Qué tan cómodo te sientes organizando datos, administrando recursos, manejando listas o siguiendo procesos estructurados paso a paso?",
      hint: "Por ejemplo: Me gusta llevar un registro exacto de las cuentas y presupuestos, organizar carpetas en orden y revisar que todo cumpla las normas."
    }
  }
];

export const PRE_TEST_QUESTIONS = [
  { id: "pre_1", question: "¿Qué tan seguro/a te sientes hoy sobre qué carrera profesional vas a elegir?", dimension: "Certeza de Elección" },
  { id: "pre_2", question: "¿Sientes que cuentas con información clara para tomar esta decisión?", dimension: "Claridad Informativa" },
  { id: "pre_3", question: "¿Qué tanto conoces sobre la oferta académica de la UNAP Puno?", dimension: "Conocimiento de Carreras" }
];

export const POST_TEST_QUESTIONS = [
  { id: "post_1", question: "¿Qué tan satisfecho/a te sientes con las carreras profesionales que el sistema te ha recomendado?", dimension: "Satisfacción Vocacional" },
  { id: "post_2", question: "¿Sientes que las recomendaciones reflejan de forma acertada tus gustos y fortalezas?", dimension: "Precisión Percibida" },
  { id: "post_3", question: "¿El test te ayudó a sentir mayor seguridad y claridad para tu futuro universitario?", dimension: "Certeza Alcanzada" }
];
