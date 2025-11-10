import React, { useState } from 'react';
import { Trophy, Play, RotateCcw, Star } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="landing-container">
      <div className="landing-card">
        <div>
          <Trophy className="trophy-icon" />
        </div>
        <h1 className="landing-title">Quiz de Fútbol Argentino</h1>
        <p className="landing-subtitle">
          ¿Cuánto sabés sobre el fútbol argentino?
          <br />
          Ponete a prueba con 10 preguntas desafiantes
        </p>
        <div className="stars-container">
          <Star className="star-icon" />
          <Star className="star-icon" />
          <Star className="star-icon" />
        </div>
        <button onClick={onStart} className="start-button">
          <Play style={{ width: '1.5rem', height: '1.5rem' }} />
          Comenzar Quiz
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
