import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

type Props = {
  kind: 'Project' | 'Certificate';
  index: number;
  count: number;
  children: ReactNode;
  onClose: () => void;
  onChange: (index: number) => void;
};

export default function Dialog({ kind, index, count, onClose, onChange, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const step = (by: number) => onChange((index + by + count) % count);
  useLayoutEffect(() => {
    const node = dialog.current!;
    // Close before React removes the dialog so the browser can restore focus to its trigger.
    const trigger = document.activeElement;
    node.showModal();
    node.querySelector<HTMLElement>('.dialog-bar button:last-child')?.focus();
    return () => {
      node.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  useLayoutEffect(() => { dialog.current!.scrollTop = 0; }, [index]);

  return (
    <dialog
      className={`dialog ${kind.toLowerCase()}-dialog`}
      ref={dialog}
      aria-labelledby="dialog-name"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
    >
      <div className="dialog-bar">
        <p aria-live="polite">{kind} {index + 1} / {count}</p>
        <button className="icon-button" type="button" aria-label={`Previous ${kind.toLowerCase()}`} onClick={() => step(-1)}><ArrowLeft size={20} /></button>
        <button className="icon-button" type="button" aria-label={`Next ${kind.toLowerCase()}`} onClick={() => step(1)}><ArrowRight size={20} /></button>
        <button className="icon-button" type="button" aria-label={`Close ${kind.toLowerCase()}`} onClick={onClose}><X size={20} /></button>
      </div>
      <div
        className="dialog-content"
        aria-live="polite"
        onTouchStart={event => {
          const touch = event.touches[0];
          swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={event => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || event.touches.length || (window.visualViewport?.scale ?? 1) > 1) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 2)) step(dx < 0 ? 1 : -1);
        }}
      >{children}</div>
    </dialog>
  );
}
