import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Game from "./App";

function cell(row, col) {
  return screen.getByRole("button", { name: `Row ${row}, column ${col}` });
}

describe("Game", () => {
  it("announces a win, highlights the line, and ignores later clicks", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.click(cell(1, 1));
    await user.click(cell(2, 1));
    await user.click(cell(1, 2));
    await user.click(cell(2, 2));
    await user.click(cell(1, 3));

    expect(screen.getByText("Winner: X")).toBeInTheDocument();
    expect(cell(1, 1)).toHaveClass("square-win");
    expect(cell(1, 2)).toHaveClass("square-win");
    expect(cell(1, 3)).toHaveClass("square-win");
    expect(screen.getByText("You are at move #5 (1, 3)")).toBeInTheDocument();

    await user.click(cell(3, 1));
    expect(cell(3, 1)).toHaveTextContent("");
    expect(screen.getByText("You are at move #5 (1, 3)")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Go to move #6 (3, 1)" })).not.toBeInTheDocument();
  });

  it("announces a draw when the board is full", async () => {
    const user = userEvent.setup();
    render(<Game />);
    const drawMoves = [
      [1, 1],
      [1, 2],
      [1, 3],
      [2, 3],
      [2, 2],
      [3, 3],
      [2, 1],
      [3, 1],
      [3, 2],
    ];
    for (const [row, col] of drawMoves) {
      await user.click(cell(row, col));
    }

    expect(screen.getByText("Draw")).toBeInTheDocument();
    expect(document.querySelector(".square-win")).toBeNull();
  });

  it("shows the current step as text and can reverse the history", async () => {
    const user = userEvent.setup();
    render(<Game />);
    await user.click(cell(1, 1));
    await user.click(cell(1, 2));

    expect(screen.getByText("You are at move #2 (1, 2)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to move #1 (1, 1)" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "You are at move #2 (1, 2)" })).not.toBeInTheDocument();

    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Go to game start",
      "Go to move #1 (1, 1)",
      "You are at move #2 (1, 2)",
    ]);

    await user.click(screen.getByRole("button", { name: "Sort descending" }));
    expect(within(list).getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "You are at move #2 (1, 2)",
      "Go to move #1 (1, 1)",
      "Go to game start",
    ]);
    expect(screen.getByRole("button", { name: "Sort ascending" })).toBeInTheDocument();
  });

  it("drops moves after the selected step when play continues", async () => {
    const user = userEvent.setup();
    render(<Game />);
    await user.click(cell(1, 1));
    await user.click(cell(1, 2));
    await user.click(screen.getByRole("button", { name: "Go to move #1 (1, 1)" }));
    await user.click(cell(2, 2));

    expect(screen.getByText("You are at move #2 (2, 2)")).toBeInTheDocument();
    expect(screen.queryByText("Go to move #2 (1, 2)")).not.toBeInTheDocument();
    expect(cell(1, 2)).toHaveTextContent("");
    expect(cell(2, 2)).toHaveTextContent("O");
  });
});
