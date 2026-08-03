import React, { useState } from 'react';
import { PRE_TEST_QUESTIONS } from '../data/riasecQuestions';
import { ClipboardList, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function PreTestStep({ onComplete }) {
  const [answers, setAnswers] = useState({
    pre_1: 3,
    pre_2: 3,
    pre_3: 3
  });

  const handleRatingChange = (qId, val) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete(answers);
  };

  return (
    <div className="max-w-2xl mx-auto glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-6">
      
      {/* Header Banner */}
      <div className="flex items-start gap-4 pb-6 border-b border-slate-100">
        <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Inicio del Test</span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">¡Bienvenido a tu Test de Orientación Vocacional!</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Te ayudaremos a descubrir las carreras de la Universidad Nacional del Altiplano que mejor se adaptan a tus habilidades y forma de pensar. Para empezar, cuéntanos tu punto de partida.
          </p>
        </div>
      </div>

      {/* Form Questions */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {PRE_TEST_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="glass-card p-5 rounded-xl space-y-3 bg-white border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Pregunta {idx + 1} de 3</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">{q.dimension}</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">{q.question}</p>
            
            {/* 5-point Likert scale buttons */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => handleRatingChange(q.id, val)}
                  className={`py-2.5 px-1 rounded-xl text-xs font-bold transition-all border ${
                    answers[q.id] === val
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200 scale-105'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="block text-sm font-extrabold">{val}</span>
                  <span className="text-[9px] font-medium block truncate opacity-80 mt-0.5">
                    {val === 1 ? 'Poco' : val === 3 ? 'Regular' : val === 5 ? 'Mucho' : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Ethical disclaimer note */}
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Tus respuestas son estrictamente privadas y anonimizadas con fines de orientación académica.</span>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01]"
        >
          <span>Comenzar las Secciones Temáticas</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
