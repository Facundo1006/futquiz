import React, { useState } from 'react';

const QuestionCard = ({
  question,
  currentQuestion,
  totalQuestions,
  onAnswer,
}) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (index) => {
    setSelected(index);
    setTimeout(() => {
      onAnswer(index);
      setSelected(null);
    }, 600);
  };

  return (
    <div className="question-container">
      <div className="question-card">
        <div>
          <div className="progress-header">
            <span className="question-badge">
              Pregunta {currentQuestion} de {totalQuestions}
            </span>
            <span className="percentage-text">
              {Math.round((currentQuestion / totalQuestions) * 100)}%
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <h2 className="question-text">{question.question}</h2>

        <div className="options-container">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              className={`option-button ${
                selected === index ? 'selected' : ''
              }`}
            >
              <span className="option-content">
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
