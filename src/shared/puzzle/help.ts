// The small boards drawn in How to play. Hand-picked; the tests prove each one follows the
// real rules, so the help never shows a move the game would refuse, or allow one it refuses.

import type { Pattern } from './pattern.ts';

export type HelpBoard = { pattern: Pattern; thread: number[] };

/** Buttons in order, every square filled: the practice snake. */
export const HELP_ORDER: HelpBoard = {
  pattern: { id: 'help-order', size: 4, buttons: [0, 3, 4, 14], seams: [], crosses: [], difficulty: 'easy' },
  thread: [0, 1, 2, 3, 7, 6, 5, 4, 8, 12, 13, 9, 10, 11, 15, 14],
};

/** One cross-stitch square, passed across first and then up and down, straight both times. */
export const HELP_CROSS: HelpBoard = {
  pattern: { id: 'help-cross', size: 4, buttons: [2, 0, 8], seams: [], crosses: [5], difficulty: 'easy' },
  thread: [2, 3, 7, 11, 15, 14, 10, 6, 5, 4, 0, 1, 5, 9, 13, 12, 8],
};

/** The same board with the thread coming down into the X: turning there is refused. */
export const HELP_TURN: HelpBoard & { refused: number } = {
  pattern: HELP_CROSS.pattern,
  thread: [2, 1, 5],
  refused: 6,
};
