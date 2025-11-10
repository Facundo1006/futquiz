import React, { useState } from 'react';
import ResultsPage from './ResultsPage';
import QuestionCard from './QuestionCard';
import LandingPage from './LandingPage';

const FutbolQuizApp = () => {
  const [gameState, setGameState] = useState('landing');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: '¿En qué año ganó Argentina su primer Mundial de Fútbol?',
      options: ['1978', '1986', '1930', '1970'],
      correct: 0,
    },
    {
      question: '¿Cuál es el clásico más famoso del fútbol argentino?',
      options: [
        'Racing vs Independiente',
        'Boca vs River',
        'San Lorenzo vs Huracán',
        "Newell's vs Rosario Central",
      ],
      correct: 1,
    },
    {
      question:
        '¿Quién es el máximo goleador histórico de la Selección Argentina?',
      options: [
        'Diego Maradona',
        'Gabriel Batistuta',
        'Lionel Messi',
        'Hernán Crespo',
      ],
      correct: 2,
    },
    {
      question: '¿En qué estadio juega de local Boca Juniors?',
      options: [
        'El Monumental',
        'La Bombonera',
        'El Cilindro',
        'El Libertadores de América',
      ],
      correct: 1,
    },
    {
      question: '¿Cuántas Copas América ha ganado Argentina?',
      options: ['12', '15', '16', '14'],
      correct: 2,
    },
    {
      question: '¿Qué jugador argentino ganó el Balón de Oro en 1986?',
      options: [
        'Diego Maradona',
        'Jorge Valdano',
        'Daniel Passarella',
        'Mario Kempes',
      ],
      correct: 0,
    },
    {
      question: '¿Cuál es el apodo de la Selección Argentina?',
      options: ['Los Gauchos', 'La Albiceleste', 'Los Pampas', 'Los Tangueros'],
      correct: 1,
    },
    {
      question: '¿Qué equipo argentino ganó más Copas Libertadores?',
      options: ['River Plate', 'Boca Juniors', 'Independiente', 'Estudiantes'],
      correct: 2,
    },
    {
      question: "¿En qué año Maradona hizo el famoso 'Gol del Siglo'?",
      options: ['1986', '1990', '1982', '1994'],
      correct: 0,
    },
    {
      question: '¿Cuántos mundiales ganó Argentina hasta 2022?',
      options: ['2', '3', '4', '1'],
      correct: 1,
    },
  ];

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestion(0);
    setScore(0);
  };

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setGameState('results');
    }
  };

  const handleRestart = () => {
    setGameState('landing');
    setCurrentQuestion(0);
    setScore(0);
  };

  if (gameState === 'landing') {
    return <LandingPage onStart={handleStart} />;
  }

  if (gameState === 'playing') {
    return (
      <QuestionCard
        question={questions[currentQuestion]}
        currentQuestion={currentQuestion + 1}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
      />
    );
  }

  if (gameState === 'results') {
    return (
      <ResultsPage
        score={score}
        totalQuestions={questions.length}
        onRestart={handleRestart}
      />
    );
  }
};

export default FutbolQuizApp;
