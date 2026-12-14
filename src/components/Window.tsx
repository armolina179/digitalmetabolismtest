import { useId, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react';

// Which window is in front. Tiny shared store so every window can show its active state.
let active = '';
let topZ = 10;
const subs = new Set<() => void>();
const focus = (id: string) => { active = id; subs.forEach((f) => f()); };
const subscribe = (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; };

interface WindowProps {
  title: string;
  children: ReactNode;
  width?: number;
  modal?: boolean;
  dock?: boolean;
  folded?: boolean;
  pad?: number;
  className?: string;
  style?: CSSProperties;
}

const wide = () => window.innerWidth >= 768;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function Window({ title, children, width, modal, dock, folded: startFolded = false, pad, className = '', style }: WindowProps) {
  const id = useId();
  const isActive = useSyncExternalStore(subscribe, () => active === id);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [folded, setFolded] = useState(startFolded);
  const [z, setZ] = useState(1);
  const el = useRef<HTMLElement>(null);
  const drag = useRef<{ dx: number; dy: number; sx: number; sy: number; moved: boolean; box: number[] } | null>(null);
  const movable = !modal && !dock;

  const front = () => { focus(id); setZ(++topZ); };
  const toggle = () => setFolded((f) => !f);

  // How far the window may travel: anywhere on the page, keeping 80px of it in reach.
  const bounds = () => {
    const r = el.current!.getBoundingClientRect();
    const left = r.left - pos.x, top = r.top + window.scrollY - pos.y;
    return [-(left + r.width - 80), window.innerWidth - left - 80, -top + 8, document.documentElement.scrollHeight - top - 48];
  };

  const onBarDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!movable || !wide() || (e.target as HTMLElement).closest('button')) return;
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y, sx: e.clientX, sy: e.clientY, moved: false, box: bounds() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onBarMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 4) d.moved = true;
    setPos({ x: clamp(e.clientX - d.dx, d.box[0], d.box[1]), y: clamp(e.clientY - d.dy, d.box[2], d.box[3]) });
  };
  const onBarUp = () => {
    const d = drag.current;
    drag.current = null;
    if (folded && d && !d.moved) setFolded(false); // a click on a folded title bar opens it
  };
  const onBarKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const mv = ({ ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] } as Record<string, number[]>)[e.key];
    if (!mv || !movable || !wide() || e.target !== e.currentTarget) return;
    e.preventDefault();
    const b = bounds();
    setPos((p) => ({ x: clamp(p.x + mv[0], b[0], b[1]), y: clamp(p.y + mv[1], b[2], b[3]) }));
  };

  const cls = ['win', isActive && 'on', folded && 'shade', modal && 'modal', dock && 'dock', className].filter(Boolean).join(' ');
  const transform = movable && (pos.x || pos.y) ? `translate(${pos.x}px, ${pos.y}px)` : undefined;

  return (
    <section ref={el} className={cls} aria-label={title} onPointerDown={front} style={{ width: width ? `min(${width}px, 100%)` : undefined, zIndex: z, transform, ...style }}>
      <div className="tb" tabIndex={movable ? 0 : -1} title={movable ? 'Drag to move' : undefined}
        onPointerDown={onBarDown} onPointerMove={onBarMove} onPointerUp={onBarUp} onPointerCancel={onBarUp}
        onDoubleClick={(e) => { if (!(e.target as HTMLElement).closest('button') && !modal) toggle(); }} onKeyDown={onBarKey}>
        {!modal && (
          <>
            <button type="button" className="dot y" aria-label={`${folded ? 'Unfold' : 'Fold'} ${title}`} aria-expanded={!folded} onClick={toggle} />
            {/* Same action as the yellow dot; hidden from assistive tech so there is one control. */}
            <button type="button" className="dot g" aria-hidden="true" tabIndex={-1} onClick={toggle} />
          </>
        )}
        <span>{title}</span>
      </div>
      <div className="bd" style={pad !== undefined ? { padding: pad } : undefined}>{children}</div>
    </section>
  );
}
