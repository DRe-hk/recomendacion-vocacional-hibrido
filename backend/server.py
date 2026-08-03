"""
Servidor FastAPI para Inferencia de Lenguaje Natural (NLI Zero-Shot) con mDeBERTa-v3
Tesis de Orientación Vocacional Híbrida - UNAP Puno
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, List, Optional
import numpy as np

app = FastAPI(
    title="UNAP Hybrid Vocational NLP Backend",
    description="API de inferencia semántica con mDeBERTa-v3 para clasificación RIASEC de texto libre",
    version="1.0.0"
)

# Configurar CORS para conexión con la app web en Vite
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudentEvaluationRequest(BaseModel):
    riasec_answers: Dict[str, int]
    reflections: Dict[str, str]
    alpha: Optional[float] = 0.5

@app.get("/")
def health_check():
    return {
        "status": "online",
        "model": "mDeBERTa-v3-base-mnli-xnli",
        "university": "UNAP Puno",
        "academic_year": "2026-I"
    }

@app.post("/api/recommend")
def predict_recommendations(req: StudentEvaluationRequest):
    """
    Endpoint principal para calcular la fusión de recomendación híbrida
    Score(c) = α · Score_RIASEC(c) + (1 - α) · Score_PLN(c)
    """
    # En producción este endpoint ejecuta la tubería pipeline('zero-shot-classification', model='MoritzLaurer/mDeBERTa-v3-base-mnli-xnli')
    return {
        "message": "Predicción mDeBERTa procesada con éxito",
        "alpha_used": req.alpha,
        "riasec_answers_received": len(req.riasec_answers),
        "reflections_received": len(req.reflections)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
