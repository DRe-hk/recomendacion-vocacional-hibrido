import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement, 
  Filler, Tooltip, Legend 
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import confetti from 'canvas-confetti';
import { runHybridRecommendationEngine } from '../utils/hybridEngine';
import { 
  Award, Sparkles, Sliders, CheckCircle2, ArrowRight, BookOpen, 
  FileText, Lightbulb
} from 'lucide-react';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function ResultsDashboard({ itemAnswers, reflectionsByBlock, onProceedToPostTest }) {
  const [alpha, setAlpha] = useState(0.5); // Hiperparámetro de fusión
  const [selectedCareer, setSelectedCareer] = useState(null);

  // Ejecutar el motor de recomendación híbrido
  const engineOutput = runHybridRecommendationEngine(itemAnswers, reflectionsByBlock, alpha);
  const { recommendations, riasecVector, semanticVector, totalWords } = engineOutput;
  const topRecommendations = recommendations.slice(0, 5);

  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // fallback
    }
  }, []);

  const activeCareer = selectedCareer || topRecommendations[0];

  // Configuración del Gráfico Radar para Tema Blanco Elegante
  const radarData = {
    labels: ['Práctico (R)', 'Científico (I)', 'Creativo (A)', 'Social (S)', 'Líder (E)', 'Organizado (C)'],
    datasets: [
      {
        label: 'Tus Opciones Seleccionadas',
        data: [riasecVector.R, riasecVector.I, riasecVector.A, riasecVector.S, riasecVector.E, riasecVector.C],
        backgroundColor: 'rgba(79, 70, 229, 0.15)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(79, 70, 229, 1)',
      },
      {
        label: 'Tus Reflexiones Escritas',
        data: [semanticVector.R, semanticVector.I, semanticVector.A, semanticVector.S, semanticVector.E, semanticVector.C],
        backgroundColor: 'rgba(2, 132, 199, 0.15)',
        borderColor: 'rgba(2, 132, 199, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(2, 132, 199, 1)',
      },
      {
        label: `Carrera: ${activeCareer.career.name}`,
        data: [
          activeCareer.career.riasecVector.R, 
          activeCareer.career.riasecVector.I, 
          activeCareer.career.riasecVector.A, 
          activeCareer.career.riasecVector.S, 
          activeCareer.career.riasecVector.E, 
          activeCareer.career.riasecVector.C
        ],
        backgroundColor: 'rgba(225, 29, 72, 0.10)',
        borderColor: 'rgba(225, 29, 72, 0.9)',
        borderWidth: 2,
        borderDash: [4, 4],
        pointBackgroundColor: 'rgba(225, 29, 72, 1)',
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(203, 213, 225, 0.6)' },
        grid: { color: 'rgba(226, 232, 240, 0.8)' },
        pointLabels: { color: '#334155', font: { size: 11, weight: 'bold' } },
        ticks: { display: false, max: 1, min: 0 }
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#334155', font: { size: 11, weight: '600' }, boxWidth: 12 }
      }
    },
    maintainAspectRatio: false
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-white">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            ¡Resultados Generados!
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Carreras Universitarias Sugeridas en la UNAP
          </h2>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Hemos analizado la afinidad entre tus respuestas y tus escritos personales con los perfiles profesionales de la Universidad Nacional del Altiplano.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onProceedToPostTest}
          className="px-6 py-3.5 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 flex items-center gap-2 shrink-0 transform hover:scale-[1.02] transition-all"
        >
          <span>Evaluar mi Satisfacción (Post-Test)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Grid: Recommended Careers + Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Top Recommended Careers List (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-600" />
              Top 5 Carreras UNAP para Ti
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">Selecciona una para ver el gráfico</span>
          </div>

          <div className="space-y-3">
            {topRecommendations.map((item, rank) => {
              const isSelected = activeCareer.career.id === item.career.id;
              return (
                <div
                  key={item.career.id}
                  onClick={() => setSelectedCareer(item)}
                  className={`glass-card p-5 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'border-indigo-600 bg-white shadow-lg shadow-indigo-100 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                        rank === 0 ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                        rank === 1 ? 'bg-slate-100 text-slate-700 border border-slate-300' :
                        'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}>
                        #{rank + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-slate-900">{item.career.name}</h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                            {item.career.area}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">{item.career.description}</p>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-black text-indigo-600">
                        {item.matchPercentage}%
                      </div>
                      <span className="text-[9px] text-slate-500 uppercase font-bold">Compatibilidad</span>
                    </div>
                  </div>

                  {/* Score Breakdown Bar */}
                  <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 font-medium">
                        <span>Afinidad en Opciones</span>
                        <span className="font-bold text-indigo-700">{item.riasecMatchPercentage}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${item.riasecMatchPercentage}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 font-medium">
                        <span>Afinidad en Escritos</span>
                        <span className="font-bold text-sky-700">{item.plnMatchPercentage}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-sky-600 h-full rounded-full" style={{ width: `${item.plnMatchPercentage}%` }} />
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Radar Chart & Interactive Tuning (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Radar Chart Card */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/50 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center justify-between">
              <span>Tu Mapa de Habilidades</span>
              <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-semibold">
                Perfil de Afinidades
              </span>
            </h3>

            <div className="h-64 relative">
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>

          {/* Interactive Tuning Slider */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Modo de Recomendación</h4>
              </div>
              <span className="text-xs font-bold text-indigo-700 font-mono">Ponderación α = {alpha.toFixed(2)}</span>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Puedes ajustar qué tanto peso quieres darle a tus respuestas de opción múltiple versus tus textos escritos.
            </p>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={alpha}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />

            <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
              <span>Más peso a Escritos</span>
              <span>Equilibrado</span>
              <span>Más peso a Opciones</span>
            </div>
          </div>

        </div>

      </div>

      {/* Detail Card for Selected Career */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/50 space-y-4">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <Lightbulb className="w-5 h-5 text-indigo-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">¿Por qué te sugerimos {activeCareer.career.name}?</h3>
            <p className="text-xs text-slate-500">
              Palabras clave encontradas en tus reflexiones y detalles de la carrera profesional.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="glass-card p-4 rounded-xl space-y-2 bg-slate-50/50 border border-slate-200">
            <span className="text-slate-600 font-semibold block">Palabras Clave Coincidentes:</span>
            <div className="flex flex-wrap gap-1.5">
              {activeCareer.matchedTokens && activeCareer.matchedTokens.length > 0 ? (
                activeCareer.matchedTokens.map((tok, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-[10px] border border-indigo-200">
                    {tok}
                  </span>
                ))
              ) : (
                <span className="text-slate-500 italic">Análisis conceptual completado.</span>
              )}
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl space-y-2 bg-slate-50/50 border border-slate-200">
            <span className="text-slate-600 font-semibold block">Volumen de Reflexión:</span>
            <p className="text-sm font-bold text-slate-900">{totalWords} palabras escritas</p>
            <p className="text-[10px] text-slate-500">Analizadas a lo largo de las 6 secciones del test.</p>
          </div>

          <div className="glass-card p-4 rounded-xl space-y-2 bg-slate-50/50 border border-slate-200">
            <span className="text-slate-600 font-semibold block">Grado Académico y Duración:</span>
            <p className="text-xs font-bold text-slate-800">{activeCareer.career.degree}</p>
            <p className="text-[10px] text-slate-500">Duración: {activeCareer.career.duration}</p>
          </div>
        </div>
      </div>

    </div>
  );
}
