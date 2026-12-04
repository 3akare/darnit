// A small board for How to play, drawn with the real board code: the thread lays itself
// stitch by stitch, holds, and starts again. With `refused`, the thread stops in front of a
// step the game refuses; that step is drawn faintly under a no-entry sign.

import { useEffect, useMemo, useRef } from 'react';
import { compile } from '../../shared/puzzle/pattern.ts';
import type { HelpBoard } from '../../shared/puzzle/help.ts';
import { centre, drawBackdrop, drawThreadRange, drawTopLayer, drawWool, layout, newLayer, woolWidth } from './draw.ts';

const STEP_MS = 300;
const HOLD_MS = 1600;

type Props = HelpBoard & { edge: number; refused?: number; label: string };

export const MiniBoard = ({ pattern, thread, refused, edge, label }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const board = useMemo(() => compile(pattern), [pattern]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const geo = layout(edge, pattern.size);
    canvas.width = Math.round(edge * geo.dpr);
    canvas.height = Math.round(edge * geo.dpr);
    const backdrop = drawBackdrop(geo, pattern);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const steps = thread.length - 1 + (refused === undefined ? 0 : 1);
    const cycle = steps * STEP_MS + HOLD_MS;
    let raf = 0;
    let shown = -1;

    const paint = (upTo: number) => {
      const laid = thread.slice(0, Math.min(thread.length, upTo + 1));
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(backdrop, 0, 0);
      const [layer, lctx] = newLayer(geo);
      if (lctx) {
        drawThreadRange(lctx, geo, board, laid, 0, laid.length - 1);
        if (refused !== undefined && upTo >= thread.length) {
          // The refused turn: a faint stub of wool, under a no-entry sign drawn last.
          const [ax, ay] = centre(geo, laid[laid.length - 1] ?? 0);
          const [bx, by] = centre(geo, refused);
          const tx = ax + (bx - ax) * 0.7;
          const ty = ay + (by - ay) * 0.7;
          lctx.globalAlpha = 0.4;
          drawWool(lctx, [[ax, ay], [tx, ty]], woolWidth(geo), { seeds: [0, 5] });
          lctx.globalAlpha = 1;
        }
      }
      ctx.drawImage(layer, 0, 0);
      ctx.drawImage(drawTopLayer(geo, board, laid, false), 0, 0);
      if (refused !== undefined && upTo >= thread.length) {
        // A no-entry sign, not an X: an X already means a cross-stitch square.
        const [ax, ay] = centre(geo, laid[laid.length - 1] ?? 0);
        const [bx, by] = centre(geo, refused);
        const nx = ax + (bx - ax) * 0.85;
        const ny = ay + (by - ay) * 0.85;
        const r = geo.cell * 0.3;
        ctx.setTransform(geo.dpr, 0, 0, geo.dpr, 0, 0);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#86091a';
        ctx.lineWidth = Math.max(2.5, geo.cell * 0.09);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.moveTo(nx - r * 0.7, ny + r * 0.7);
        ctx.lineTo(nx + r * 0.7, ny - r * 0.7);
        ctx.stroke();
      }
    };

    const frame = (now: number) => {
      const upTo = Math.min(steps, Math.floor((now % cycle) / STEP_MS));
      if (upTo !== shown) {
        shown = upTo;
        paint(upTo);
      }
      raf = requestAnimationFrame(frame);
    };
    if (reduced) paint(steps);
    else raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [board, edge, pattern, thread, refused]);

  return <canvas ref={ref} className="mini" role="img" aria-label={label} style={{ width: edge, height: edge }} />;
};
