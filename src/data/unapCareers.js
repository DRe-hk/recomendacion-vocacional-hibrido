/**
 * Catálogo Oficial de Escuelas Profesionales de la Universidad Nacional del Altiplano (UNAP - Puno)
 * Cada carrera cuenta con su perfil RIASEC de referencia normalizado y etiquetas semánticas clave.
 */

export const UNAP_CAREERS = [
  // ==========================================
  // ÁREA DE INGENIERÍAS
  // ==========================================
  {
    id: "ing_sistemas",
    name: "Ingeniería de Sistemas",
    area: "Ingenierías",
    description: "Diseño, desarrollo y optimización de software, arquitecturas de información, redes e inteligencia artificial.",
    riasecVector: { R: 0.60, I: 0.95, A: 0.40, S: 0.30, E: 0.70, C: 0.85 },
    keywords: [
      "software", "programacion", "codigo", "algoritmos", "inteligencia artificial", 
      "computadora", "tecnologia", "sistemas", "redes", "datos", "aplicaciones", "web", "desarrollo"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero de Sistemas"
  },
  {
    id: "ing_civil",
    name: "Ingeniería Civil",
    area: "Ingenierías",
    description: "Planificación, diseño, construcción y mantenimiento de obras de infraestructura, vías, puentes y edificaciones.",
    riasecVector: { R: 0.95, I: 0.85, A: 0.30, S: 0.35, E: 0.65, C: 0.75 },
    keywords: [
      "construccion", "edificaciones", "obras", "puentes", "carreteras", "infraestructura",
      "planos", "calculo de estructuras", "materiales", "cemento", "terreno", "topografia"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Civil"
  },
  {
    id: "ing_minas",
    name: "Ingeniería de Minas",
    area: "Ingenierías",
    description: "Gestión, extracción y procesamiento eficiente y sostenible de recursos minerales e hidrocarburos.",
    riasecVector: { R: 0.95, I: 0.80, A: 0.20, S: 0.30, E: 0.80, C: 0.70 },
    keywords: [
      "mineria", "extraccion", "minerales", "subterranea", "socavon", "maquinaria pesada",
      "geologia", "voladura", "yacimientos", "seguridad minera", "recursos naturales"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero de Minas"
  },
  {
    id: "ing_mecanica_electrica",
    name: "Ingeniería Mecánica Eléctrica",
    area: "Ingenierías",
    description: "Diseño, mantenimiento e innovación en sistemas energéticos, electromecánicos, circuitos y automatización industrial.",
    riasecVector: { R: 0.95, I: 0.85, A: 0.25, S: 0.25, E: 0.55, C: 0.75 },
    keywords: [
      "motores", "circuitos", "electricidad", "energia", "mecanica", "automatizacion",
      "maquinas", "mantenimiento", "subestaciones", "potencia", "robotica", "taller"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Mecánico Eléctrico"
  },
  {
    id: "ing_agronomica",
    name: "Ingeniería Agronómica",
    area: "Ingenierías",
    description: "Optimización de la producción agrícola, desarrollo rural, gestión de suelos, siembra y biotecnología vegetal.",
    riasecVector: { R: 0.90, I: 0.85, A: 0.30, S: 0.50, E: 0.55, C: 0.60 },
    keywords: [
      "agricultura", "cultivos", "siembra", "plantas", "suelos", "campo", "quinua",
      "papas", "fertilitad", "riego", "invernadero", "cosecha", "produccion agricola"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Agrónomo"
  },
  {
    id: "ing_topografica",
    name: "Ingeniería Topográfica y Agrimensura",
    area: "Ingenierías",
    description: "Medición, geodesia, fotogrametría, cartografía y delimitación del territorio con tecnología GPS y drones.",
    riasecVector: { R: 0.90, I: 0.75, A: 0.35, S: 0.30, E: 0.50, C: 0.85 },
    keywords: [
      "topografia", "teodolito", "gps", "terreno", "mapas", "cartografia", "medicion",
      "drones", "satelite", "catastro", "limitacion territorial", "geodesia"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Topógrafo"
  },
  {
    id: "ing_metalurgica",
    name: "Ingeniería Metalúrgica",
    area: "Ingenierías",
    description: "Procesamiento de minerales, refinación de metales, fundición y desarrollo de nuevos materiales metálicos.",
    riasecVector: { R: 0.85, I: 0.90, A: 0.20, S: 0.25, E: 0.50, C: 0.70 },
    keywords: [
      "metales", "metalurgia", "fundicion", "aleaciones", "minerales", "quimica",
      "laboratorio", "concentracion", "lixiviacion", "materiales", "procesos quimicos"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Metalúrgico"
  },
  {
    id: "arquitectura",
    name: "Arquitectura y Urbanismo",
    area: "Ingenierías",
    description: "Concepción estética, espacial y técnica de proyectos arquitectónicos, espacios urbanos y hábitat sostenible.",
    riasecVector: { R: 0.65, I: 0.60, A: 0.95, S: 0.45, E: 0.65, C: 0.55 },
    keywords: [
      "arquitectura", "diseño", "maquetas", "planos", "estetica", "edificios", "espacio",
      "dibujo", "urbanismo", "modelado 3d", "creatividad", "casas", "ciudades"
    ],
    duration: "10 semestres",
    degree: "Bachiller en Arquitectura"
  },

  // ==========================================
  // ÁREA DE CIENCIAS BIOMÉDICAS
  // ==========================================
  {
    id: "medicina_humana",
    name: "Medicina Humana",
    area: "Biomédicas",
    description: "Prevención, diagnóstico, tratamiento médico y cirugía para el cuidado integral de la salud del ser humano.",
    riasecVector: { R: 0.50, I: 0.95, A: 0.35, S: 0.95, E: 0.60, C: 0.70 },
    keywords: [
      "medicina", "medico", "doctores", "salud", "pacientes", "enfermedades", "curar",
      "diagnostico", "anatomia", "cirugia", "hospital", "biologia", "tratamiento"
    ],
    duration: "14 semestres",
    degree: "Bachiller y Médico Cirujano"
  },
  {
    id: "enfermeria",
    name: "Enfermería",
    area: "Biomédicas",
    description: "Cuidado asistencial, acompañamiento holístico del paciente, gestión de servicios de salud y atención primaria.",
    riasecVector: { R: 0.45, I: 0.75, A: 0.30, S: 0.95, E: 0.50, C: 0.75 },
    keywords: [
      "enfermeria", "cuidado", "pacientes", "inyecciones", "hospital", "salud comunitaria",
      "asistencia", "primeros auxilios", "bienestar", "trato humano", "tratamiento"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Enfermería"
  },
  {
    id: "odontologia",
    name: "Odontología",
    area: "Biomédicas",
    description: "Prevención, diagnóstico y tratamiento de enfermedades estomatológicas, cirugía bucal y salud oral.",
    riasecVector: { R: 0.80, I: 0.85, A: 0.55, S: 0.85, E: 0.50, C: 0.65 },
    keywords: [
      "dientes", "dentista", "odontologia", "salud bucal", "boca", "ortodoncia",
      "extraccion", "clinica dental", "curacion dental", "precision manual", "estetica dental"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Cirujano Dentista"
  },
  {
    id: "medicina_veterinaria",
    name: "Medicina Veterinaria y Zootecnia",
    area: "Biomédicas",
    description: "Salud, cirugía y bienestar de animales domésticos y silvestres, producción pecuaria y salud pública veterinaria.",
    riasecVector: { R: 0.85, I: 0.90, A: 0.30, S: 0.80, E: 0.50, C: 0.60 },
    keywords: [
      "animales", "mascotas", "perros", "gatos", "ganado", "alpacas", "vacas", "veterinaria",
      "zootecnia", "salud animal", "vacunacion animal", "campo", "granja"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Médico Veterinario"
  },
  {
    id: "nutricion_humana",
    name: "Nutrición Humana",
    area: "Biomédicas",
    description: "Evaluación del estado nutricional, elaboración de dietas saludables, tratamiento alimentario y salud pública.",
    riasecVector: { R: 0.40, I: 0.80, A: 0.40, S: 0.90, E: 0.55, C: 0.70 },
    keywords: [
      "nutricion", "alimentacion", "dieta", "comida saludable", "calorias", "peso",
      "salud nutricional", "vitaminas", "estilo de vida", "evaluacion nutricional"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Nutrición Humana"
  },

  // ==========================================
  // ÁREA DE CIENCIAS SOCIALES Y HUMANIDADES
  // ==========================================
  {
    id: "derecho",
    name: "Derecho",
    area: "Sociales y Económicas",
    description: "Defensa de la justicia, análisis de leyes, jurisprudencia, resolución de conflictos y gestión jurídica público-privada.",
    riasecVector: { R: 0.25, I: 0.80, A: 0.45, S: 0.75, E: 0.95, C: 0.80 },
    keywords: [
      "derecho", "leyes", "abogado", "justicia", "juicios", "debates", "constitucion",
      "defensa", "contratos", "normas", "resolucion de conflictos", "tribunal", "argumentacion"
    ],
    duration: "12 semestres",
    degree: "Bachiller en Derecho y Abogado"
  },
  {
    id: "ciencias_comunicacion",
    name: "Ciencias de la Comunicación Social",
    area: "Sociales y Económicas",
    description: "Periodismo, producción audiovisual, comunicación corporativa, publicidad y medios digitales.",
    riasecVector: { R: 0.35, I: 0.60, A: 0.90, S: 0.80, E: 0.85, C: 0.45 },
    keywords: [
      "comunicacion", "periodismo", "prensa", "radio", "television", "camara", "fotografia",
      "entrevistas", "redes sociales", "redaccion", "noticias", "edicion de video", "publicidad"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Ciencias de la Comunicación"
  },
  {
    id: "educacion_secundaria",
    name: "Educación Secundaria",
    area: "Sociales y Económicas",
    description: "Formación pedagógica y metodológica para la enseñanza de adolescentes en colegios en diversas especialidades.",
    riasecVector: { R: 0.30, I: 0.70, A: 0.55, S: 0.95, E: 0.65, C: 0.60 },
    keywords: [
      "educacion", "profesor", "docente", "enseñar", "colegio", "estudiantes", "alumnos",
      "pedagogia", "clases", "aprendizaje", "explicar", "evaluacion escolar"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Educación"
  },
  {
    id: "trabajo_social",
    name: "Trabajo Social",
    area: "Sociales y Económicas",
    description: "Intervención social, gestión de programas sociales, apoyo a comunidades vulnerables y bienestar familiar.",
    riasecVector: { R: 0.25, I: 0.65, A: 0.40, S: 0.95, E: 0.60, C: 0.60 },
    keywords: [
      "trabajo social", "comunidad", "apoyo social", "familias", "vulnerabilidad",
      "asistencia social", "proyectos sociales", "derechos humanos", "bienestar", "casos sociales"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Trabajo Social"
  },
  {
    id: "sociologia",
    name: "Sociología",
    area: "Sociales y Económicas",
    description: "Análisis cualitativo y cuantitativo de fenómenos sociales, dinámica de grupos, cultura y comportamiento de masas.",
    riasecVector: { R: 0.20, I: 0.90, A: 0.50, S: 0.80, E: 0.55, C: 0.60 },
    keywords: [
      "sociologia", "sociedad", "cultura", "investigacion social", "encuestas", "realidad social",
      "pueblos", "grupos humanos", "politica", "fenomenos sociales", "teoria social"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Sociología"
  },
  {
    id: "arte",
    name: "Arte",
    area: "Sociales y Económicas",
    description: "Creación plástica, escultura, pintura, música, folclore andino y gestión cultural.",
    riasecVector: { R: 0.50, I: 0.40, A: 0.95, S: 0.60, E: 0.40, C: 0.30 },
    keywords: [
      "arte", "pintura", "dibujo", "escultura", "musica", "creatividad", "artes plasticas",
      "folclore", "exposiciones", "expresion artistica", "estetica", "cultura viva"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Arte"
  },

  // ==========================================
  // ÁREA DE CIENCIAS ECONÓMICAS Y ADMINISTRATIVAS
  // ==========================================
  {
    id: "administracion",
    name: "Administración",
    area: "Sociales y Económicas",
    description: "Gestión estratégica de empresas, dirección de recursos humanos, finanzas, operaciones y planeamiento corporativo.",
    riasecVector: { R: 0.30, I: 0.60, A: 0.40, S: 0.65, E: 0.95, C: 0.85 },
    keywords: [
      "administracion", "empresas", "negocios", "gerente", "liderazgo", "recursos humanos",
      "gestion", "estrategia", "organizacion", "planeamiento", "emprendimiento"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Administración"
  },
  {
    id: "contabilidad",
    name: "Contabilidad Pública",
    area: "Sociales y Económicas",
    description: "Auditoría, control financiero, contabilidad tributaria, estados de cuenta y asesoría fiscal de organizaciones.",
    riasecVector: { R: 0.25, I: 0.70, A: 0.20, S: 0.45, E: 0.75, C: 0.95 },
    keywords: [
      "contabilidad", "contador", "finanzas", "impuestos", "auditoria", "balances",
      "facturas", "presupuestos", "dinero", "numeros", "tributacion", "excel", "cuentas"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Contador Público"
  },
  {
    id: "economia",
    name: "Ingeniería Económica",
    area: "Sociales y Económicas",
    description: "Análisis de mercados, micro y macroeconomía, econometría, formulación de proyectos de inversión pública y privada.",
    riasecVector: { R: 0.30, I: 0.90, A: 0.30, S: 0.45, E: 0.85, C: 0.85 },
    keywords: [
      "economia", "mercados", "proyectos de inversion", "econometria", "estadistica",
      "inversiones", "finanzas", "politica economica", "bancos", "indicadores economicos"
    ],
    duration: "10 semestres",
    degree: "Bachiller e Ingeniero Economista"
  },
  {
    id: "turismo",
    name: "Turismo",
    area: "Sociales y Económicas",
    description: "Gestión turística, hotelería, promoción del patrimonio cultural y natural de Puno (Lago Titicaca) y ecoturismo.",
    riasecVector: { R: 0.45, I: 0.50, A: 0.65, S: 0.85, E: 0.85, C: 0.65 },
    keywords: [
      "turismo", "viajes", "titicaca", "guiado", "hoteleria", "idiomas", "agencia de viajes",
      "patrimonio", "cultura", "atencion al cliente", "ecoturismo", "visitantes"
    ],
    duration: "10 semestres",
    degree: "Bachiller y Licenciado en Turismo"
  }
];
