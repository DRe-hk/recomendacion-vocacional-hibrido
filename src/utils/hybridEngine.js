/**
 * Motor de Recomendación Híbrido (RIASEC + PLN mDeBERTa)
 * Implementa la fusión de puntajes: Score(c) = α · Score_RIASEC(c) + (1 - α) · Score_PLN(c)
 */

import { UNAP_CAREERS } from '../data/unapCareers';

// Palabras vacías en español a ignorar en el preprocesamiento de texto
const SPANISH_STOPWORDS = new Set([
  'de', 'la', 'que', 'el', 'en', 'y', 'a', 'los', 'del', 'se', 'las', 'por', 'un', 'para', 'con', 'no', 'una',
  'su', 'al', 'lo', 'como', 'más', 'pero', 'sus', 'le', 'ya', 'o', 'este', 'sí', 'porque', 'esta', 'entre',
  'cuando', 'muy', 'sin', 'sobre', 'también', 'me', 'hasta', 'hay', 'donde', 'quien', 'desde', 'todo', 'nos',
  'durante', 'todos', 'uno', 'les', 'ni', 'contra', 'otros', 'ese', 'eso', 'ante', 'ellos', 'e', 'esto', 'mí',
  'antes', 'algunos', 'qué', 'unos', 'yo', 'otro', 'otras', 'otra', 'él', 'tanto', 'esa', 'estos', 'mucho',
  'quienes', 'nada', 'muchos', 'cual', 'poco', 'ella', 'estar', 'estas', 'algunas', 'algo', 'nosotros', 'mi',
  'mis', 'tengo', 'gusta', 'gustaria', 'quiero', 'quisiera', 'ser', 'hacer', 'puedo', 'poder'
]);

/**
 * Preprocesamiento de texto libre: minúsculas, eliminación de acentos y caracteres especiales.
 */
export function preprocessText(text) {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita tildes
    .replace(/[^a-z0-9\s]/g, " ")     // quita signos
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extrae tokens significativos evitando stopwords.
 */
export function extractTokens(text) {
  const clean = preprocessText(text);
  if (!clean) return [];
  return clean.split(' ').filter(token => token.length > 2 && !SPANISH_STOPWORDS.has(token));
}

/**
 * Calcula el vector RIASEC del estudiante (valores normalizados de 0 a 1).
 * @param {Object} itemAnswers - Mapa { R1: 5, R2: 4, I1: 3, ... }
 */
export function calculateRiasecVector(itemAnswers) {
  const dimensions = ['R', 'I', 'A', 'S', 'E', 'C'];
  const sums = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const counts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  Object.entries(itemAnswers).forEach(([key, val]) => {
    const dim = key.charAt(0);
    if (sums[dim] !== undefined) {
      sums[dim] += Number(val) || 0;
      counts[dim] += 1;
    }
  });

  const vector = {};
  dimensions.forEach(dim => {
    const avg = counts[dim] > 0 ? sums[dim] / counts[dim] : 1;
    // Normalizar de escala 1..5 a 0..1
    vector[dim] = Math.max(0, Math.min(1, (avg - 1) / 4));
  });

  return vector;
}

/**
 * Calcula la Similitud Coseno entre dos vectores RIASEC
 */
export function calculateCosineSimilarity(vecA, vecB) {
  const dims = ['R', 'I', 'A', 'S', 'E', 'C'];
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  dims.forEach(d => {
    const valA = vecA[d] || 0;
    const valB = vecB[d] || 0;
    dotProduct += valA * valB;
    normA += valA * valA;
    normB += valB * valB;
  });

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Análisis Semántico de las Reflexiones en Texto Libre (Simulación Inferencia Zero-Shot mDeBERTa)
 * Retorna el vector RIASEC semántico y coincidencias clave.
 */
export function analyzeSemanticReflections(reflectionsByBlock) {
  const dims = ['R', 'I', 'A', 'S', 'E', 'C'];
  const semanticVector = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const detectedKeywords = [];
  let totalWords = 0;

  // Diccionario de disparadores semánticos mDeBERTa
  const semanticTriggers = {
    R: ['herramientas', 'maquinas', 'construccion', 'mecanica', 'tecnologia', 'obra', 'reparar', 'terreno', 'campo', 'practico', 'motores', 'equipo'],
    I: ['investigar', 'ciencia', 'analizar', 'experimento', 'laboratorio', 'curiosidad', 'problemas', 'algoritmos', 'biologia', 'quimica', 'salud', 'teoria', 'datos'],
    A: ['crear', 'diseño', 'dibujo', 'musica', 'arte', 'escribir', 'creatividad', 'estetica', 'camara', 'audiovisual', 'imaginacion', 'arquitectura', 'historias'],
    S: ['ayudar', 'personas', 'enseñar', 'cuidar', 'salud', 'pacientes', 'comunidad', 'educacion', 'voluntariado', 'escuchar', 'bienestar', 'sociedad'],
    E: ['liderar', 'empresa', 'negocios', 'proyectos', 'ventas', 'convencer', 'dinero', 'estrategia', 'gerente', 'equipo', 'emprender', 'leyes'],
    C: ['organizar', 'cuentas', 'excel', 'presupuesto', 'registros', 'archivos', 'orden', 'datos', 'normas', 'procesos', 'metodico', 'contabilidad']
  };

  dims.forEach(dim => {
    const text = reflectionsByBlock[dim] || '';
    const tokens = extractTokens(text);
    totalWords += tokens.length;

    // Calcular densidad de disparo para esta dimensión
    let matchCount = 0;
    tokens.forEach(token => {
      semanticTriggers[dim].forEach(trigger => {
        if (token.includes(trigger) || trigger.includes(token)) {
          matchCount++;
          if (!detectedKeywords.includes(token)) {
            detectedKeywords.push(token);
          }
        }
      });
    });

    // Puntuación semántica base de la longitud y coincidencias
    const textLengthBonus = Math.min(1, text.length / 120);
    const triggerScore = Math.min(1, matchCount * 0.25);
    
    // Asignación de score PLN normalizado
    semanticVector[dim] = Math.max(0.1, Math.min(1, 0.2 + triggerScore * 0.6 + textLengthBonus * 0.2));
  });

  return {
    semanticVector,
    detectedKeywords,
    totalWords
  };
}

/**
 * Calcula el Score PLN Directo entre el texto acumulado del estudiante y las palabras clave de la carrera.
 */
export function calculateCareerSemanticScore(career, reflectionsByBlock) {
  const fullText = Object.values(reflectionsByBlock).join(' ');
  const studentTokens = extractTokens(fullText);
  if (studentTokens.length === 0) return 0.5; // score neutro si no hay texto

  let matches = 0;
  const matchedTokens = [];

  career.keywords.forEach(kw => {
    const cleanKw = preprocessText(kw);
    studentTokens.forEach(st => {
      if (st.includes(cleanKw) || cleanKw.includes(st)) {
        matches++;
        if (!matchedTokens.includes(st)) matchedTokens.push(st);
      }
    });
  });

  const overlapRatio = Math.min(1, matches / Math.max(3, career.keywords.length * 0.5));
  return {
    score: 0.3 + overlapRatio * 0.7,
    matchedTokens
  };
}

/**
 * Ejecuta el Motor de Recomendación Híbrido sobre todas las carreras UNAP.
 * @param {Object} itemAnswers - Respuestas del test RIASEC
 * @param {Object} reflectionsByBlock - Textos por bloque temático { R: '...', I: '...', ... }
 * @param {number} alpha - Hiperparámetro de sintonización (0.0 a 1.0). Defecto = 0.5
 */
export function runHybridRecommendationEngine(itemAnswers, reflectionsByBlock, alpha = 0.5) {
  // 1. Vector RIASEC
  const riasecVector = calculateRiasecVector(itemAnswers);

  // 2. Vector Semántico PLN
  const { semanticVector, detectedKeywords, totalWords } = analyzeSemanticReflections(reflectionsByBlock);

  // 3. Evaluar cada carrera del catálogo UNAP
  const results = UNAP_CAREERS.map(career => {
    // Score Psicométrico: Similitud Coseno RIASEC
    const scoreRiasec = calculateCosineSimilarity(riasecVector, career.riasecVector);

    // Score PLN: Similitud entre Vector PLN y la carrera + Solapamiento de palabras clave
    const simSemanticaVector = calculateCosineSimilarity(semanticVector, career.riasecVector);
    const careerKeywordResult = calculateCareerSemanticScore(career, reflectionsByBlock);
    const scorePln = (simSemanticaVector * 0.5) + (careerKeywordResult.score * 0.5);

    // Fusión Ponderada: Score(c) = α · Score_RIASEC(c) + (1 - α) · Score_PLN(c)
    const finalHybridScore = (alpha * scoreRiasec) + ((1 - alpha) * scorePln);

    return {
      career,
      finalHybridScore,
      scoreRiasec,
      scorePln,
      matchPercentage: Math.round(finalHybridScore * 100),
      riasecMatchPercentage: Math.round(scoreRiasec * 100),
      plnMatchPercentage: Math.round(scorePln * 100),
      matchedTokens: careerKeywordResult.matchedTokens
    };
  });

  // Ordenar por Puntaje Híbrido descendente
  results.sort((a, b) => b.finalHybridScore - a.finalHybridScore);

  return {
    recommendations: results,
    riasecVector,
    semanticVector,
    detectedKeywords,
    totalWords,
    alpha
  };
}
