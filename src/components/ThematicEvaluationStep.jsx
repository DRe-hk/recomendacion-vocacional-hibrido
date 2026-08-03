import React, { useState } from 'react';
import { THEMATIC_BLOCKS } from '../data/riasecQuestions';
import { 
  Wrench, Microscope, Palette, HeartHandshake, TrendingUp, ClipboardCheck, 
  ArrowRight, ArrowLeft, Sparkles, CheckCircle2, MessageCircle
} from 'lucide-react';

const ICON_MAP = {
  Wrench, Microscope, Palette, HeartHandshake, TrendingUp, ClipboardCheck
};

export default function ThematicEvaluationStep({ onComplete }) {
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  
  // Respuestas psicométricas RIASEC { R1: 3, R2: 4, ... }
  const [itemAnswers, setItemAnswers] = useState(() => {
    const initial = {};
    THEMATIC_BLOCKS.forEach(b => {
      b.items.forEach(it => { initial[it.id] = 3; });
    });
    return initial;
  });

  // Reflexiones en texto libre por dimensión { R: '', I: '', ... }
  const [reflectionsByBlock, setReflectionsByBlock] = useState({
    R: '', I: '', A: '', S: '', E: '', C: ''
  });

  const activeBlock = THEMATIC_BLOCKS[currentBlockIndex];
  const IconComponent = ICON_MAP[activeBlock.icon] || Wrench;

  const handleItemChange = (itemId, val) => {
    setItemAnswers(prev => ({ ...prev, [itemId]: val }));
  };

  const handleReflectionChange = (text) => {
    setReflectionsByBlock(prev => ({ ...prev, [activeBlock.id]: text }));
  };

  const handleNext = () => {
    if (currentBlockIndex < THEMATIC_BLOCKS.length - 1) {
      setCurrentBlockIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Finalizar ambos tests integrados
      onComplete(itemAnswers, reflectionsByBlock);
    }
  };

  const handlePrev = () => {
    if (currentBlockIndex > 0) {
      setCurrentBlockIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentReflectionText = reflectionsByBlock[activeBlock.id] || '';
  const wordCount = currentReflectionText.trim() ? currentReflectionText.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Progress Bar & Stepper Indicator */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200 shadow-sm">
        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-md"
            style={{ backgroundColor: activeBlock.color }}
          >
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Sección {currentBlockIndex + 1} de {THEMATIC_BLOCKS.length}
            </div>
            <div className="text-sm font-bold text-slate-900">
              {activeBlock.code}
            </div>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto justify-center">
          {THEMATIC_BLOCKS.map((block, idx) => (
            <button
              key={block.id}
              onClick={() => setCurrentBlockIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentBlockIndex 
                  ? 'w-8 bg-indigo-600 shadow-sm' 
                  : idx < currentBlockIndex
                  ? 'w-3 bg-emerald-500'
                  : 'w-3 bg-slate-200 hover:bg-slate-300'
              }`}
              title={block.title}
            />
          ))}
        </div>
      </div>

      {/* Main Section Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8 bg-white">
        
        {/* Section Header */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2">
            <span 
              className="text-xs font-bold px-2.5 py-1 rounded-md text-white shadow-xs"
              style={{ backgroundColor: activeBlock.color }}
            >
              {activeBlock.badge}
            </span>
            <span className="text-xs text-slate-500 font-medium">Test de Orientación</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-2">{activeBlock.title}</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{activeBlock.description}</p>
        </div>

        {/* PART 1: Quantitative Rating Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              Indica qué tanto te identificas con estas aficiones:
            </h3>
            <span className="text-[10px] text-slate-500 font-medium">1 = En desacuerdo | 5 = Totalmente de acuerdo</span>
          </div>

          <div className="space-y-3">
            {activeBlock.items.map((item, itemIdx) => (
              <div key={item.id} className="glass-card p-4 rounded-xl space-y-3 bg-slate-50/50 border border-slate-200/80">
                <p className="text-sm font-medium text-slate-800">
                  <span className="font-bold text-indigo-600 mr-2">{itemIdx + 1}.</span>
                  {item.text}
                </p>
                <div className="grid grid-cols-5 gap-2 pt-1">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => handleItemChange(item.id, val)}
                      className={`py-2 px-1 rounded-lg text-xs font-bold transition-all border ${
                        itemAnswers[item.id] === val
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200 scale-105'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <span className="block text-sm font-extrabold">{val}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: Natural Language Open Reflection */}
        <div className="space-y-3 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-indigo-600" />
              {activeBlock.reflectionPrompt.label}
            </h3>
            <span className="text-[10px] text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full font-medium border border-slate-200">
              {wordCount} palabras escritas
            </span>
          </div>

          <textarea
            rows={4}
            value={currentReflectionText}
            onChange={(e) => handleReflectionChange(e.target.value)}
            placeholder={activeBlock.reflectionPrompt.placeholder}
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all resize-none shadow-xs"
          />

          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-slate-600 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <span><strong>Idea de inspiración:</strong> {activeBlock.reflectionPrompt.hint}</span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentBlockIndex === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs transition-all ${
              currentBlockIndex === 0
                ? 'opacity-30 cursor-not-allowed text-slate-400'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all transform hover:scale-[1.02]"
          >
            <span>
              {currentBlockIndex < THEMATIC_BLOCKS.length - 1 
                ? `Siguiente (${THEMATIC_BLOCKS[currentBlockIndex + 1].code})` 
                : 'Ver Mis Carreras Recomendadas'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
