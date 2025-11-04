import { useState } from 'react';
import Confetti from 'react-confetti';

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay,playerNames, onWinner }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
   onWinner(playerNames[winner]); // <-- AICI apelăm onWinner
 status = 'Winner: ' + playerNames[winner];
 } else {
 status = 'Next player: ' + (xIsNext ? playerNames.X : playerNames.O);
 }

  return (
    <>
    {winner && <Confetti recycle={false} numberOfPieces={300} />}
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const [gameStarted, setGameStarted] = useState(false);
  const [playerNames, setPlayerNames] = useState({ X: '', O: '' });
  const [showWinnerPopup, setShowWinnerPopup] = useState(false);
  const [winnerName, setWinnerName] = useState('');

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setShowWinnerPopup(false);
  }

function handleNameSubmit(event) {
 event.preventDefault(); 
 const formData = new FormData(event.target);
 setPlayerNames({
 X: formData.get('playerX') || 'Player X', 
 O: formData.get('playerO') || 'Player O', 
 });
 setGameStarted(true); 
 }

 function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setGameStarted(false); 
    setPlayerNames({ X: '', O: '' });
    setShowWinnerPopup(false);
    setWinnerName('');
  }

  const handleWinnerFound = (name) => {
    setWinnerName(name);
    setShowWinnerPopup(true);
  };

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

if (!gameStarted) {
    return (
      <div className="game-setup">
        <h2>Introduceți numele jucătorilor:</h2>
        <form onSubmit={handleNameSubmit}>
          <div className="form-group">
            <label htmlFor="playerX">Player X:</label>
            <input type="text" id="playerX" name="playerX" placeholder="Nume Jucător X" />
          </div>
          <div className="form-group">
            <label htmlFor="playerO">Player O:</label>
            <input type="text" id="playerO" name="playerO" placeholder="Nume Jucător O" />
          </div>
          <button type="submit" className="start-button">Începe Jocul</button>
        </form>
      </div>
    );
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board 
          xIsNext={xIsNext} 
          squares={currentSquares} 
          onPlay={handlePlay} 
          playerNames={playerNames}
          onWinner={handleWinnerFound} 
        />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
        <button className="reset-button" onClick={resetGame}>
          Restart Joc
        </button>
      </div>

{showWinnerPopup && (
        <div className="winner-popup-overlay">
          <div className="winner-popup-content">
            <h2>🎉 Felicitări! 🎉</h2>
            <p>{winnerName} este Câștigătorul!</p>
            <button onClick={resetGame} className="popup-button">Jucați din nou</button>
          </div>
        </div>
      )}
 </div>
    );
  }

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}