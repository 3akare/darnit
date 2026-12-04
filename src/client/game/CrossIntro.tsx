// Shown once, over the first board with a cross-stitch square: the X rule, right way and
// wrong way. It closes only on "Got it", so a quick tap on the board can't skip past it;
// the same lesson is always one tap away under the ? on the play screen.

import { CrossLesson } from './Help.tsx';

export const CrossIntro = ({ onClose }: { onClose: () => void }) => (
  <div className="intro help" role="dialog" aria-modal="true" aria-label="Cross-stitch squares">
    <div className="intro-card help-card">
      <h2>New: X squares</h2>
      <CrossLesson />
      <button type="button" className="patch wool help-done" onClick={onClose}>
        Got it
      </button>
      <p className="fine">Forget the rule? Tap ? at the top any time.</p>
    </div>
  </div>
);
