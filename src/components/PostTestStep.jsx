import React, { useState } from 'react';
import { POST_TEST_QUESTIONS } from '../data/riasecQuestions';
import { CheckCircle2, Star, HeartHandshake } from 'lucide-react';

export default function PostTestStep({ onComplete }) {
  const [answers, setAnswers] = useState({
    post_1: 5,
    post_2: 5,
    post_3: 5
  });

  const handleRatingChange = (qId, val) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete(answers);
  };

  return (
    <div className="max-w-2xl mx-auto glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 bg-white space-y-6">
      
      {/* Header Banner */}
      <div className="flex items-start gap-4 pb-6 border-b border-slate-100">
        <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
          <HeartHandshake className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Última Etapa</span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Encuesta de Satisfacción (Post-Test)</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Tu opinión es fundamental para nosotros. Indica qué tan útil y acertada fue tu experiencia con el sistema de orientación.
          </p>
        </div>
      </div>

      {/* Form Questions */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {POST_TEST_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="glass-card p-5 rounded-xl space-y-3 bg-slate-50/50 border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Pregunta {idx + 1} de 3</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">{q.dimension}</span>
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
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center justify-center gap-1">
                    <Star className={`w-3 h-3 ${answers[q.id] === val ? 'fill-amber-300 text-amber-300' : 'text-slate-400'}`} />
                    <span className="text-sm font-extrabold">{val}</span>
                  </span>
                  <span className="text-[9px] font-medium block truncate opacity-80 mt-0.5">
                    {val === 1 ? 'Poco' : val === 3 ? 'Regular' : val === 5 ? 'Mucho' : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01]"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Finalizar y Enviar Evaluación</span>
        </button>
      </form>

    </div>
  );
}
