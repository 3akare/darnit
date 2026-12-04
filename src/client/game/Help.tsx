// How to play, any time, from the ? on the play screen. Three small boards drawn with the
// real board code: buttons in order, the cross-stitch square done right, and the turn the
// game refuses inside one. CrossLesson is also the one-time intro on the first X board.

import { useEffect } from 'react';
import { HELP_CROSS, HELP_ORDER, HELP_TURN } from '../../shared/puzzle/help.ts';
import { MiniBoard } from './MiniBoard.tsx';

const EDGE = 148;

/** The X rule: right way and wrong way, side by side. */
export const CrossLesson = () => (
  <section className="help-part">
    <h3>Squares marked X</h3>
    <div className="help-pair">
      <figure>
        <MiniBoard {...HELP_CROSS} edge={EDGE} label="The thread goes straight across the X square, then later straight down through it." />
        <figcaption>Through twice: once across, once up and down</figcaption>
      </figure>
      <figure>
        <MiniBoard {...HELP_TURN} edge={EDGE} label="The thread comes down into the X square and cannot turn there." />
        <figcaption className="no">Never turn inside an X</figcaption>
      </figure>
    </div>
    <p>
      An X square takes the thread twice, and both times it goes <strong>straight through</strong>. It is the only place the
      thread may cross itself. After the first pass, arrows on the square show which way the second pass must go.
    </p>
  </section>
);

type Props = { hasCross: boolean; started: boolean; onClose: () => void };

export const Help = ({ hasCross, started, onClose }: Props) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const cross = <CrossLesson />;
  return (
    <div className="intro help" role="dialog" aria-modal="true" aria-label="How to play" onClick={onClose}>
      <div className="intro-card help-card" onClick={(e) => e.stopPropagation()}>
        <h2>How to play</h2>
        {hasCross ? cross : null}
        <section className="help-part">
          <h3>One thread, in order</h3>
          <div className="help-pair">
            <figure>
              <MiniBoard {...HELP_ORDER} edge={EDGE} label="One thread joins the buttons 1, 2, 3, 4 in order and fills every square." />
            </figure>
            <p className="side">
              Drag from <strong>1</strong> through every number in order and fill <strong>every square</strong> on the way.
            </p>
          </div>
        </section>
        {hasCross ? null : cross}
        <section className="help-part">
          <h3>Went the wrong way?</h3>
          <p>
            Drag back along your thread to unpick it, or tap <strong>Undo</strong>. <strong>Hint</strong> shows the next square.
          </p>
        </section>
        {started ? <p className="fine">The clock keeps running while this is open.</p> : null}
        <button type="button" className="patch wool help-done" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
};
