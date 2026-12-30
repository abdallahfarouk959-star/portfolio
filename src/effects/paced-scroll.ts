/** A short, bounded wheel ease. Touch, zoom, keyboard and nested scrolling remain native. */
export function startPacedScroll() {
  const fine = matchMedia('(pointer: fine)');
  let frame = 0;
  let target = scrollY;
  let expected = scrollY;
  let last = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    target = expected = scrollY;
  };
  const draw = (now: number) => {
    const dt = Math.min(40, now - last || 16);
    last = now;
    if (document.hidden || document.documentElement.dataset.intro || Math.abs(scrollY - expected) > 3) return stop();
    target = Math.min(target, document.documentElement.scrollHeight - innerHeight);
    const next = scrollY + (target - scrollY) * (1 - Math.exp(-dt / 85));
    window.scrollTo({ top: Math.abs(target - next) < .8 ? target : next, behavior: 'instant' });
    expected = scrollY;
    if (Math.abs(target - scrollY) > .8) frame = requestAnimationFrame(draw);
    else frame = 0;
  };
  const wheel = (event: WheelEvent) => {
    if (!fine.matches || !event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const node = event.target instanceof Element ? event.target : null;
    if (document.documentElement.dataset.intro || node?.closest('dialog, .mobile-sheet, input, textarea, select, [contenteditable="true"]')) return;
    for (let parent = node; parent && parent !== document.body; parent = parent.parentElement) {
      if (parent.scrollHeight > parent.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(parent).overflowY)) return;
    }
    if (getComputedStyle(document.documentElement).overflowY === 'hidden') return stop();
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1;
    const delta = Math.max(-innerHeight * .65, Math.min(innerHeight * .65, event.deltaY * unit)) * .82;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (!delta || (scrollY <= 0 && delta < 0) || (scrollY >= max - 1 && delta > 0)) return;
    event.preventDefault();
    if (!frame) target = expected = scrollY;
    // No growing backlog after an enthusiastic wheel gesture.
    target = Math.max(0, Math.min(max, scrollY + innerHeight, Math.max(scrollY - innerHeight, target + delta)));
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  };
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('pointerdown', stop, { passive: true });
  window.addEventListener('keydown', stop);
  window.addEventListener('hashchange', stop);
  window.addEventListener('resize', stop);
  document.addEventListener('visibilitychange', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', wheel);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('hashchange', stop);
    window.removeEventListener('resize', stop);
    document.removeEventListener('visibilitychange', stop);
  };
}
