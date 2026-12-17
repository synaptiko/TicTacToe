import { test, expect } from "bun:test";
import { Board } from "./Board.js";

for (const [dx, dy] of [[1,0],[0,1],[1,1],[1,-1]]) {
  test("five in a row " + [dx,dy], () => {
    const board = new Board(9, "x", 5);
    for (const i of [0,1,3,4,2]) {
      board.putCurrentPlayer(i * dx, 4 + i * dy);
      expect(board.putCurrentPlayer(i * dx, 4 + i * dy)).toBeFalse();
      if (i !== 2) board.putCurrentPlayer(8, i);
    }
    expect(board.getWinnerCoords()).toEqual([{x:0,y:4},{x:4*dx,y:4+4*dy}]);
    expect(board.putCurrentPlayer(7,7)).toBeFalse();
    board.clear();
    expect(board.score.x).toBe(1);
    board.clearScore();
    expect(board.score.x).toBe(0);
  });
}
