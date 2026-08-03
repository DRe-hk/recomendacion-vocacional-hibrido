import React, { useEffect, useState } from 'react';
import { Cpu, Sparkles } from 'lucide-react';

export default function ProcessingAnimationStep({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('Analizando tus respuestas e intereses...');

  useEffect(() => {
    const stages = [
      { p: 25, text: 'Identificando tus habilidades prácticas y creativas...' },
      { p: 55, text: 'Examinando las palabras e ideas clave que escribiste...' },
      { p: 80, text: 'Comparando tu perfil con las carreras de la UNAP Puno...' },
      { p: 100, text: '¡Tus recomendaciones personalizadas están listas!' }
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < stages.length) {
        setProgress(stages[index].p);
        setStageText(stages[index].text);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 600);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="max-w-xl mx-auto glass-panel p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 text-center space-y-6 my-12 bg-white">
      
      {/* Animated Icon */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shadow-md text-indigo-600">
          <Cpu className="w-8 h-8 animate-spin-slow" />
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
          Procesamiento Inteligente
        </span>
        <h2 className="text-xl font-bold text-slate-900 mt-3">Calculando tus Recomendaciones Vocacionales</h2>
        <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto leading-relaxed">
          Combinando la evaluación de tus preferencias con el análisis de tus reflexiones personales.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2 pt-2">
        <div className="flex justify-between text-xs text-slate-500 font-semibold">
          <span>Progreso</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div 
            className="h-full bg-indigo-600 rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs font-medium text-indigo-600 h-6 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          {stageText}
        </p>
      </div>

    </div>
  );
}
