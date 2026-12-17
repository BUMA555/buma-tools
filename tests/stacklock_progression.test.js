import assert from "node:assert/strict";
import test from "node:test";
import { CAMPAIGN_SEED, generateStage, verifyKnownRoute } from "../src/games/stacklock.js";

test("all 12 Reef Quest islands are deterministic and have a verified clear path", () => {
  for (const seed of [1, 42, 20261218, 4294967295]) {
    for (let stageIndex = 0; stageIndex < 12; stageIndex++) {
      const stage = generateStage(seed, stageIndex);
      assert.deepEqual(generateStage(seed, stageIndex), stage);
      assert.equal(stage.stacks.length, stage.lanes);
      assert.equal(stage.route.length, stage.symbols * 3);
      assert.equal(verifyKnownRoute(stage.stacks, stage.route), stage.maxTray);
      assert.ok(stage.maxTray < 7, `stage ${stageIndex + 1} must not fill the basket on its solution`);

      const stacks = stage.stacks.map((stack) => [...stack]);
      const basket = [];
      for (let move = 0; move < stage.route.length; move++) {
        const lane = move % stage.lanes;
        const kind = stage.route[move];
        assert.equal(stacks[lane].shift(), kind);
        basket.push(kind);
        if (basket.filter((item) => item === kind).length === 3) {
          let removed = 0;
          for (let index = basket.length - 1; index >= 0 && removed < 3; index--) {
            if (basket[index] === kind) {
              basket.splice(index, 1);
              removed++;
            }
          }
        }
        assert.ok(basket.length < 7);
      }
      assert.ok(stacks.every((stack) => stack.length === 0));
      assert.equal(basket.length, 0);
    }
  }
});

test("campaign levels steadily add choices and visible stack depth", () => {
  let previousSymbols = 0;
  let previousLanes = 0;
  for (let stageIndex = 0; stageIndex < 12; stageIndex++) {
    const stage = generateStage(1, stageIndex);
    assert.ok(stage.symbols >= previousSymbols);
    assert.ok(stage.lanes >= previousLanes);
    previousSymbols = stage.symbols;
    previousLanes = stage.lanes;
  }
  assert.equal(previousSymbols, 9);
  assert.equal(previousLanes, 6);
});

test("the first three campaign islands teach safely and have a three-star route", () => {
  const first = generateStage(CAMPAIGN_SEED, 0);
  const second = generateStage(CAMPAIGN_SEED, 1);
  const third = generateStage(CAMPAIGN_SEED, 2);

  assert.equal(first.symbols, 3);
  assert.equal(second.symbols, 3);
  assert.equal(third.symbols, 4);
  assert.ok(second.lanes > first.lanes);
  assert.ok(third.route.length > second.route.length);
  for (const stage of [first, second, third]) {
    assert.equal(verifyKnownRoute(stage.stacks, stage.route), stage.maxTray);
    assert.ok(stage.maxTray <= 3, "guided solution should earn three stars");
  }
});
