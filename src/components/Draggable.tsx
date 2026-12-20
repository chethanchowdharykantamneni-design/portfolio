"use client";

import { useRef } from "react";

let topZ = 10;

type Props = {
  className?: string;
  style?: React.CSSProperties;
  rotate?: number;
  label: string;
  children: React.ReactNode;
};

/**
 * Something on the desk you can pick up and move (with a mouse or pen; on touch screens
 * the page keeps scrolling normally). A press without movement still clicks links inside.
 */
export default function Draggable({ className, style, rotate = 0, label, children }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  const apply = (lift: boolean) => {
    const node = el.current;
    if (!node) return;
    const { x, y } = pos.current;
    node.style.transform = `translate(${x}px, ${y}px) rotate(${rotate + (lift ? -1.5 : 0)}deg) scale(${lift ? 1.03 : 1})`;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    if (window.matchMedia("(max-width: 820px)").matches) return;
    const node = el.current;
    if (!node) return;
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y, moved: false };
    node.style.zIndex = String(++topZ);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    if (!d.moved) {
      d.moved = true;
      el.current?.setPointerCapture(e.pointerId);
      el.current?.setAttribute("data-dragging", "true");
    }
    pos.current = { x: d.ox + dx, y: d.oy + dy };
    apply(true);
  };

  const end = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.moved) {
      el.current?.removeAttribute("data-dragging");
      apply(false);
      // Swallow the click that follows a drag so links don't open.
      const stop = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.current?.addEventListener("click", stop, { capture: true, once: true });
      window.setTimeout(() => el.current?.removeEventListener("click", stop, { capture: true }), 0);
    }
    drag.current = null;
  };

  // Arrow keys nudge it, for keyboard users.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    const step = e.shiftKey ? 40 : 12;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    pos.current = { x: pos.current.x + m[0], y: pos.current.y + m[1] };
    if (el.current) el.current.style.zIndex = String(++topZ);
    apply(false);
  };

  return (
    <div
      ref={el}
      className={className}
      style={{ ...style, transform: `rotate(${rotate}deg)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="group"
      aria-roledescription="movable item"
      aria-label={`${label}. Use arrow keys to move it.`}
      data-draggable
    >
      {children}
    </div>
  );
}
