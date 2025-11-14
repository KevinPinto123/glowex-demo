import { useState, useEffect } from 'react';
import { fodaAPI } from '../services/api';
import type { FODAQuestion } from '../types';

interface Props {
  userId: string;
  onComplete: (profile: any) => void;
}

export default function FODAQuestionnaire({ userId, onComplete }: Props) {
  const [questions, setQuestions] = useState<FODAQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const data = await fodaAPI.getQuestions();
      setQuestions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading questions:', error);
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleOptionToggle = (option: string) => {
    const questionId = currentQuestion.id;
    const currentAnswers = answers[questionId] || [];

    if (currentQuestion.type === 'single') {
      setAnswers({ ...answers, [questionId]: [option] });
    } else {
      const newAnswers = currentAnswers.includes(option)
        ? currentAnswers.filter(a => a !== option)
        : [...currentAnswers, option];
      setAnswers({ ...answers, [questionId]: newAnswers });
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const profile = await fodaAPI.analyzeFODA(userId, answers);
      onComplete(profile);
    } catch (error) {
      console.error('Error submitting FODA:', error);
      alert('Error al procesar el cuestionario');
    } finally {
      setSubmitting(false);
    }
  };

  const isAnswered = () => {
    const questionId = currentQuestion?.id;
    return answers[questionId] && answers[questionId].length > 0;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Cargando cuestionario...</div>
      </div>
    );
  }

  if (!currentQuestion) {
    return <div>No hay preguntas disponibles</div>;
  }

  const categoryColors = {
    fortalezas: 'bg-green-100 text-green-800',
    debilidades: 'bg-red-100 text-red-800',
    oportunidades: 'bg-blue-100 text-blue-800',
    amenazas: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span>Pregunta {currentIndex + 1} de {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Category Badge */}
      <div className="mb-4">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[currentQuestion.category]}`}>
          {currentQuestion.category.toUpperCase()}
        </span>
      </div>

      {/* Question */}
      <h2 className="text-2xl font-bold mb-6">{currentQuestion.question}</h2>

      {/* Options */}
      <div className="space-y-3 mb-8">
        {currentQuestion.options.map((option) => {
          const isSelected = answers[currentQuestion.id]?.includes(option);
          return (
            <button
              key={option}
              onClick={() => handleOptionToggle(option)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                }`}>
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="px-6 py-2 rounded-lg border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Anterior
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={!isAnswered() || submitting}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
          >
            {submitting ? 'Procesando...' : 'Finalizar'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!isAnswered()}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
          >
            Siguiente
          </button>
        )}
      </div>
    </div>
  );
}
