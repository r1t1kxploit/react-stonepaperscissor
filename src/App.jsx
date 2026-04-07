import React, { useState } from 'react';
import './index.css';

const SYMBOLS = {
  rock: '🪨',
  paper: '📄',
  scissors: '✂️',
};

const WIN_MAP = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
};

const App = () => {
  const [rounds, setRounds] = useState(0);
  const [wins, setWins] = useState(0);
  const [compWins, setCompWins] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState({
    message: 'ROCK PAPER SCISSORS',
    sub: 'Choose to start',
  });

  const playRound = (playerChoice) => {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    setRounds(prev => prev + 1);
    
    let result = '';
    let statusMsg = '';

    if (playerChoice === computerChoice) {
      result = 'tie';
      statusMsg = "Draw";
      setStreak(0);
    } else if (WIN_MAP[playerChoice] === computerChoice) {
      result = 'win';
      statusMsg = 'You won!';
      setWins(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      result = 'loss';
      statusMsg = 'Computer won';
      setCompWins(prev => prev + 1);
      setStreak(0);
    }

    setStatus({
      message: statusMsg,
      sub: `Computer chose ${computerChoice.toUpperCase()}`,
    });

    setHistory(prev => [{
      player: SYMBOLS[playerChoice],
      result: result,
      id: Date.now()
    }, ...prev].slice(0, 10));
  };

  const resetGame = () => {
    setRounds(0);
    setWins(0);
    setCompWins(0);
    setStreak(0);
    setHistory([]);
    setStatus({
      message: 'ROCK PAPER SCISSORS',
      sub: 'Choose to start',
    });
  };

  return (
    <div className="app-container">
      <div className="stats-panel">
        <div className="stat-item">
          <span className="stat-label">Rounds</span>
          <span className="stat-value">{rounds}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Player</span>
          <span className="stat-value">{wins}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">CPU</span>
          <span className="stat-value">{compWins}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Streak</span>
          <span className="stat-value">{streak}</span>
        </div>
      </div>

      <div className="status-display">
        <h1 className="status-message">{status.message}</h1>
        <p className="status-sub">{status.sub}</p>
      </div>

      <div className="controls">
        <button className="game-btn" onClick={() => playRound('rock')}>{SYMBOLS.rock}</button>
        <button className="game-btn" onClick={() => playRound('paper')}>{SYMBOLS.paper}</button>
        <button className="game-btn" onClick={() => playRound('scissors')}>{SYMBOLS.scissors}</button>
      </div>

      <div className="history-section">
        <span className="stat-label">Recent Moves</span>
        <div className="history-list">
          {history.map(item => (
            <div key={item.id} className="history-item">
              {item.player}
            </div>
          ))}
        </div>
      </div>

      <button className="reset-btn" onClick={resetGame}>Reset Game</button>
    </div>
  );
};

export default App;
