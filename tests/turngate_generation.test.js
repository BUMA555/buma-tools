import assert from "node:assert/strict";
import test from "node:test";
import { findSolution, generateStage, isValidRoute } from "../src/games/turngate.js";

test("Turngate boards are deterministic and every generated stage is solvable", () => {
  for (const seed of [0, 1, 2, 3, 42, 20261217, 4294967295]) {
    for (const stage of [0, 1, 2]) {
      const board = generateStage(seed, stage);
      const replay = generateStage(seed, stage);
      assert.deepEqual(replay, board, `seed ${seed}, stage ${stage} must replay exactly`);
      assert.ok(board.solution.length > 1);
      assert.ok(isValidRoute(board, board.solution));
      assert.deepEqual(findSolution(board), board.solution);
    }
  }
});

test("the tutorial is short and the next stages make a clear difficulty jump", () => {
  const tutorial = generateStage(20261217, 0);
  const stageTwo = generateStage(20261217, 1);
  const stageThree = generateStage(20261217, 2);
  assert.equal(tutorial.solution.length - 1, 4);
  assert.ok(stageTwo.solution.length - 1 >= 12);
  assert.ok(stageThree.solution.length - 1 >= 16);
  assert.ok(stageTwo.moveLimit > stageTwo.solution.length - 1);
  assert.ok(stageThree.moveLimit > stageThree.solution.length - 1);
});
