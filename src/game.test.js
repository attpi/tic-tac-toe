import { describe, expect, it } from "vitest";
import { calculateWinner, isDraw, moveLocation } from "./game";

const empty = Array(9).fill(null);

describe("calculateWinner", () => {
  it("finds a row, a column, and a diagonal", () => {
    const row = ["X", "X", "X", "O", "O", null, null, null, null];
    const column = ["O", "X", null, "O", "X", null, "O", null, null];
    const diagonal = ["X", "O", null, null, "X", "O", null, null, "X"];

    expect(calculateWinner(row)).toEqual({ winner: "X", line: [0, 1, 2] });
    expect(calculateWinner(column)).toEqual({ winner: "O", line: [0, 3, 6] });
    expect(calculateWinner(diagonal)).toEqual({ winner: "X", line: [0, 4, 8] });
  });

  it("returns no winner for an unfinished board", () => {
    expect(calculateWinner(["X", "O", null, null, null, null, null, null, null])).toEqual({
      winner: null,
      line: [],
    });
  });
});

describe("isDraw", () => {
  it("is a draw only when the board is full and nobody won", () => {
    const draw = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
    const fullWin = ["X", "X", "X", "O", "O", "X", "O", "X", "O"];

    expect(isDraw(draw)).toBe(true);
    expect(isDraw(fullWin)).toBe(false);
    expect(isDraw(empty)).toBe(false);
  });
});

describe("moveLocation", () => {
  it("uses 1-based row and column, with the top-left cell at (1, 1)", () => {
    expect(moveLocation(empty, boardWith(0))).toEqual({ row: 1, col: 1 });
    expect(moveLocation(empty, boardWith(5))).toEqual({ row: 2, col: 3 });
    expect(moveLocation(empty, boardWith(8))).toEqual({ row: 3, col: 3 });
    expect(moveLocation(empty, empty)).toBeNull();
  });
});

function boardWith(index) {
  const squares = [...empty];
  squares[index] = "X";
  return squares;
}
