import assert from "node:assert/strict";
import test from "node:test";
import { applyMove, generateStage, selectShareTarget } from "../src/games/collapse.js";

test("Crossfall shares only tighten a challenge target after an on-time clear", () => {
  assert.equal(selectShareTarget(false, 2, 11, 11), 11);
  assert.equal(selectShareTarget(true, 12, 11, 11), 11);
  assert.equal(selectShareTarget(true, 11, 11, 11), 11);
  assert.equal(selectShareTarget(true, 7, null, 11), 7);
});

test("Crossfall stages are deterministic and keep their declared shape", () => {
  for (const seed of [0, 1, 42, 20261218, 4294967295]) {
    for (const stageIndex of [0, 1, 2]) {
      const stage = generateStage(seed, stageIndex);
      const replay = generateStage(seed, stageIndex);
      assert.deepEqual(replay, stage, `seed ${seed}, stage ${stageIndex} must replay exactly`);
      assert.equal(stage.cells.length, stage.size * stage.size);
      assert.equal(stage.blocked.size, stage.blockers);
      assert.ok(stage.cells.every((value) => value >= -1 && value < stage.kinds));
    }
  }
});

test("Crossfall collapses a horizontal triple and records a chain", () => {
  const stage = generateStage(20261218, 0);
  const cells = Array.from({ length: stage.size * stage.size }, (_, index) =>
    index < 3 ? 0 : (index % stage.kinds)
  );
  const result = applyMove(cells, stage.size, stage, "left", 20261218, 0);
  assert.ok(result.changed);
  assert.ok(result.removed >= 3);
  assert.ok(result.chain >= 1);
  assert.equal(result.cells.length, cells.length);
  assert.ok(result.cells.includes(-2), "collapsed gaps remain visible");
  assert.ok(result.cells.every((value) => value >= -2 && value < stage.kinds));
  assert.deepEqual(result, applyMove(cells, stage.size, stage, "left", 20261218, 0));
});

test("Crossfall slides tiles into gaps and does not match across stones", () => {
  const stage = generateStage(42, 0);
  const cells = Array.from({ length: stage.size * stage.size }, (_, index) => index % stage.kinds);
  cells.splice(0, 5, 0, 1, 2, -2, 3);
  const moved = applyMove(cells, stage.size, stage, "left", 42, 0);
  assert.ok(moved.changed);
  assert.equal(moved.removed, 0);
  assert.deepEqual(moved.cells.slice(0, 5).slice(0, 4), [0, 1, 2, 3]);

  const blocked = Array.from({ length: stage.size * stage.size }, (_, index) =>
    Math.floor(index / stage.size) === 0
      ? [0, 0, -1, 0, 0][index % stage.size]
      : index % stage.size
  );
  const acrossStone = applyMove(blocked, stage.size, stage, "left", 42, 0);
  assert.equal(acrossStone.removed, 0);
  assert.equal(acrossStone.cells[2], -1);
});
