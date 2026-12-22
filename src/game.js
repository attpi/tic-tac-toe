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

export function calculateWinner(squares) {
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: [] };
}

export function isDraw(squares) {
  return calculateWinner(squares).winner === null && squares.every((square) => square !== null);
}

export function moveLocation(previous, next) {
  const index = next.findIndex((value, i) => value !== previous[i]);
  if (index === -1) {
    return null;
  }
  return {
    row: Math.floor(index / 3) + 1,
    col: (index % 3) + 1,
  };
}
