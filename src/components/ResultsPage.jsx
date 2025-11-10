import React from 'react';
import { Trophy, Play, RotateCcw, Star } from 'lucide-react';

const ResultsPage = ({ score, totalQuestions, onRestart }) => {
  const percentage = (score / totalQuestions) * 100;

  const getMessage = () => {
    if (percentage === 100)
      return '¡Perfecto! Sos un crack del fútbol argentino 🏆';
    if (percentage >= 70) return '¡Muy bien! Sabés un montón 👏';
    if (percentage >= 50) return '¡Bien hecho! Conocés bastante ⚽';
    return 'Seguí practicando, vas a mejorar 💪';
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <Trophy className="results-trophy" />

        <h2 className="results-title">¡Quiz Completado!</h2>

        <div className="score-container">
          <div className="score-number">
            {score}/{totalQuestions}
          </div>
          <div className="score-percentage">
            {percentage.toFixed(0)}% correctas
          </div>
        </div>

        <p className="results-message">{getMessage()}</p>

        <button onClick={onRestart} className="restart-button">
          <RotateCcw style={{ width: '1.5rem', height: '1.5rem' }} />
          Jugar de Nuevo
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;
