import { useState } from "react";
import { calculateWinner, isDraw, moveLocation } from "./game";

function Square({ value, onSquareClick, highlight, label }) {
  return (
    <button
      type="button"
      className={highlight ? "square square-win" : "square"}
      onClick={onSquareClick}
      aria-label={label}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares).winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const { winner, line } = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (isDraw(squares)) {
    status = "Draw";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  const rows = [];
  for (let row = 0; row < 3; row++) {
    const cells = [];
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      cells.push(
        <Square
          key={index}
          value={squares[index]}
          highlight={line.includes(index)}
          label={`Row ${row + 1}, column ${col + 1}`}
          onSquareClick={() => handleClick(index)}
        />,
      );
    }
    rows.push(
      <div className="board-row" key={row}>
        {cells}
      </div>,
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {rows}
    </>
  );
}

function moveDescription(move, location) {
  if (move === 0) {
    return "game start";
  }
  return `move #${move} (${location.row}, ${location.col})`;
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    const location = move > 0 ? moveLocation(history[move - 1], squares) : null;
    const description = moveDescription(move, location);
    const content =
      move === currentMove ? (
        `You are at ${description}`
      ) : (
        <button type="button" onClick={() => jumpTo(move)}>
          {move === 0 ? "Go to game start" : `Go to ${description}`}
        </button>
      );
    return <li key={move}>{content}</li>;
  });
  const orderedMoves = isAscending ? moves : [...moves].reverse();

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button type="button" className="sort-toggle" onClick={() => setIsAscending((value) => !value)}>
          {isAscending ? "Sort descending" : "Sort ascending"}
        </button>
        <ol reversed={!isAscending}>{orderedMoves}</ol>
      </div>
    </div>
  );
}
