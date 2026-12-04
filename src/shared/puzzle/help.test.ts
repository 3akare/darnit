import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HELP_CROSS, HELP_ORDER, HELP_TURN } from './help.ts';
import { checkThread, compile, isComplete, stepProblem } from './pattern.ts';

test('the How to play boards are real, finished solves', () => {
  for (const { pattern, thread } of [HELP_ORDER, HELP_CROSS]) {
    const board = compile(pattern);
    assert.deepEqual(checkThread(board, thread), { ok: true });
    assert.equal(isComplete(board, thread), true);
  }
});

test('the cross-stitch board passes its X across, then up and down', () => {
  const at = HELP_CROSS.thread.indexOf(5);
  assert.deepEqual(HELP_CROSS.thread.slice(at - 1, at + 2), [6, 5, 4]);
  const again = HELP_CROSS.thread.indexOf(5, at + 1);
  assert.deepEqual(HELP_CROSS.thread.slice(again - 1, again + 2), [1, 5, 9]);
});

test('the wrong-turn picture shows a step the game refuses', () => {
  const board = compile(HELP_TURN.pattern);
  for (let i = 1; i < HELP_TURN.thread.length; i++) {
    assert.equal(stepProblem(board, HELP_TURN.thread.slice(0, i), HELP_TURN.thread[i] ?? -1), null);
  }
  assert.equal(stepProblem(board, HELP_TURN.thread, HELP_TURN.refused), 'must-go-straight');
  // Straight on is fine.
  assert.equal(stepProblem(board, HELP_TURN.thread, 9), null);
});
