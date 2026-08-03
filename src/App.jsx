import React, { useState } from 'react';
import Header from './components/Header';
import PreTestStep from './components/PreTestStep';
import ThematicEvaluationStep from './components/ThematicEvaluationStep';
import ProcessingAnimationStep from './components/ProcessingAnimationStep';
import ResultsDashboard from './components/ResultsDashboard';
import PostTestStep from './components/PostTestStep';
import ResearcherPanel from './components/ResearcherPanel';
import { runHybridRecommendationEngine } from './utils/hybridEngine';
import { CheckCircle2, RotateCcw } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('test'); // 'test' | 'researcher'
  const [currentStep, setCurrentStep] = useState(1);  // 1: PreTest, 2: Thematic, 3: Processing, 4: Results, 5: PostTest, 6: Complete

  // Respuestas del usuario
  const [preTestAnswers, setPreTestAnswers] = useState(null);
  const [itemAnswers, setItemAnswers] = useState(null);
  const [reflectionsByBlock, setReflectionsByBlock] = useState(null);
  const [postTestAnswers, setPostTestAnswers] = useState(null);

  // Historial de evaluaciones para el investigador
  const [evaluationsHistory, setEvaluationsHistory] = useState([]);

  // Handler 1: Completar Pre-Test
  const handlePreTestComplete = (answers) => {
    setPreTestAnswers(answers);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler 2: Completar Evaluación Temática Integrada
  const handleEvaluationComplete = (riasecAnswers, reflections) => {
    setItemAnswers(riasecAnswers);
    setReflectionsByBlock(reflections);
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler 3: Finalizar Animación de Procesamiento
  const handleProcessingComplete = () => {
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler 4: Continuar al Post-Test
  const handleProceedToPostTest = () => {
    setCurrentStep(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler 5: Completar Post-Test y Guardar en Historial
  const handlePostTestComplete = (answers) => {
    setPostTestAnswers(answers);

    // Calcular el resultado final para el historial de investigación
    const engineOutput = runHybridRecommendationEngine(itemAnswers, reflectionsByBlock, 0.5);
    const newRecord = {
      group: "Experimental",
      preTest: preTestAnswers,
      postTest: answers,
      riasecVector: engineOutput.riasecVector,
      semanticVector: engineOutput.semanticVector,
      totalWords: engineOutput.totalWords,
      topCareer: engineOutput.recommendations[0] ? {
        name: engineOutput.recommendations[0].career.name,
        finalHybridScore: engineOutput.recommendations[0].finalHybridScore,
        scoreRiasec: engineOutput.recommendations[0].scoreRiasec,
        scorePln: engineOutput.recommendations[0].scorePln
      } : null
    };

    setEvaluationsHistory(prev => [newRecord, ...prev]);
    setCurrentStep(6); // Pantalla de Finalización
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reiniciar prueba
  const handleRestart = () => {
    setPreTestAnswers(null);
    setItemAnswers(null);
    setReflectionsByBlock(null);
    setPostTestAnswers(null);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans">
      
      {/* Top Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-4">
        {activeTab === 'researcher' ? (
          <ResearcherPanel evaluationsHistory={evaluationsHistory} />
        ) : (
          <div className="space-y-6">
            
            {/* Step 1: Pre-Test */}
            {currentStep === 1 && (
              <PreTestStep onComplete={handlePreTestComplete} />
            )}

            {/* Step 2: Thematic Integrated Evaluation */}
            {currentStep === 2 && (
              <ThematicEvaluationStep onComplete={handleEvaluationComplete} />
            )}

            {/* Step 3: Processing Animation */}
            {currentStep === 3 && (
              <ProcessingAnimationStep onComplete={handleProcessingComplete} />
            )}

            {/* Step 4: Results Dashboard */}
            {currentStep === 4 && (
              <ResultsDashboard
                itemAnswers={itemAnswers}
                reflectionsByBlock={reflectionsByBlock}
                onProceedToPostTest={handleProceedToPostTest}
              />
            )}

            {/* Step 5: Post-Test Survey */}
            {currentStep === 5 && (
              <PostTestStep onComplete={handlePostTestComplete} />
            )}

            {/* Step 6: Completion Screen */}
            {currentStep === 6 && (
              <div className="max-w-xl mx-auto glass-panel p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 bg-white text-center space-y-6 my-8">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900">¡Evaluación Completada!</h2>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Muchas gracias por tu participación. Tus respuestas han sido guardadas y contribuirán a la investigación sobre orientación vocacional en la Universidad Nacional del Altiplano.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleRestart}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Realizar Otra Evaluación</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('researcher')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
                  >
                    <span>Ver Módulo del Investigador</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-center py-4 px-4 text-xs text-slate-500 font-medium">
        <p>Universidad Nacional del Altiplano - Puno (UNAP) © 2026. Sistema de Recomendación Vocacional.</p>
      </footer>

    </div>
  );
}
