type Mode = 'draw' | 'type';
type Item = {
  node: HTMLElement;
  mode: Mode;
  state: 'waiting' | 'queued' | 'active' | 'done';
  entered: number;
  clip: string;
};
type Line = { left: number; top: number; width: number; height: number };
type Task = { item: Item; start: number; duration: number; lines: Line[]; box: DOMRect; scaleX: number; scaleY: number };
type Member = { node: HTMLElement; pointer: HTMLElement; selection: HTMLElement; caret: HTMLElement; x: number; y: number; task?: Task };

// Target content, not its layout containers: sticky cards, grids and the WORK zoom
// retain their original geometry. No text is split, cloned or removed from React.
const DRAW = [
  '.portrait', '.hero-actions', '.about-lower dl > div', '.about-lower > .row',
  '.skill-group ul', '.skill-example', '.project-card header', '.project-info .row',
  '.project-info > .project-credit', '.project-media', '.more-builds article',
  '.sheet', '.honors article', '.gallery > li', '.project-form', '.direct > a',
  '.social-links > li', '.footer-meta', '.signature',
].join(',');
const TYPE = [
  '.hero-title > span', '.role', '.pitch', '.statement', '.biography > p',
  '#skills > h2', '.skill-intro', '.skill-group > h3', '.skill-group > p',
  '.project-info > p', '.more-builds > h2', '#experience > h2',
  '#achievements > h2', '#certificates > h2', '#contact > h2', '.direct > p',
].join(',');

/** Measure actual text lines once per task, not a Range or a React render per character. */
function textLines(node: HTMLElement, box: DOMRect, sx: number, sy: number): Line[] {
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines: Line[] = [];
  while (walker.nextNode()) {
    if (!walker.currentNode.textContent?.trim()) continue;
    range.selectNodeContents(walker.currentNode);
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue;
      const left = (rect.left - box.left) / sx;
      const top = (rect.top - box.top) / sy;
      const width = rect.width / sx;
      const height = rect.height / sy;
      const same = lines.find(line => Math.abs(line.top - top) < 4);
      if (same) {
        const right = Math.max(same.left + same.width, left + width);
        same.left = Math.min(same.left, left);
        same.width = right - same.left;
        same.height = Math.max(same.height, height);
      } else lines.push({ left, top, width, height });
    }
  }
  return lines.sort((a, b) => a.top - b.top);
}

export function startCursorBuild(host: HTMLDivElement) {
  const root = document.documentElement;
  const compact = matchMedia('(max-width: 700px), (pointer: coarse)');
  const items: Item[] = [];
  const queue: Item[] = [];
  const groups = new Map<Element, Item[]>();
  const visibleGroups = new Set<Element>();
  const members: Member[] = [...host.querySelectorAll<HTMLElement>('.crew-member')].map(node => ({
    node, pointer: node.querySelector('.crew-pointer')!, selection: node.querySelector('.crew-selection')!,
    caret: node.querySelector('.crew-caret')!, x: -50, y: -50,
  }));
  let frame = 0;
  let disposed = false;
  let dirty = true;
  let lastFrame = 0;
  let slowFrames = 0;
  let economical = root.dataset.motion === 'calm';

  const finish = (item: Item) => {
    item.state = 'done';
    item.node.dataset.buildState = 'done';
    if (item.clip) item.node.style.clipPath = item.clip;
    else item.node.style.removeProperty('clip-path');
  };
  const release = (member: Member) => {
    if (member.task) finish(member.task.item);
    member.task = undefined;
    delete member.node.dataset.active;
  };
  const blocked = () => !!root.dataset.intro || document.hidden || !!document.querySelector('dialog[open], .masthead[data-open="true"]');
  const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(tick); };
  const measure = (task: Task) => {
    const { node, mode } = task.item;
    task.box = node.getBoundingClientRect();
    task.scaleX = task.box.width / (node.offsetWidth || task.box.width) || 1;
    task.scaleY = task.box.height / (node.offsetHeight || task.box.height) || 1;
    if (mode === 'type' && !task.lines.length) task.lines = textLines(node, task.box, task.scaleX, task.scaleY);
  };
  const begin = (member: Member, item: Item, now: number) => {
    item.state = 'active';
    item.node.dataset.buildState = 'active';
    const chars = item.node.textContent?.trim().length || 0;
    const duration = item.mode === 'type' ? Math.max(620, Math.min(1850, chars * 13)) : compact.matches ? 820 : 1040;
    const task: Task = { item, start: now, duration, lines: [], box: item.node.getBoundingClientRect(), scaleX: 1, scaleY: 1 };
    measure(task);
    member.task = task;
    member.node.dataset.mode = item.mode;
    member.node.dataset.active = 'true';
    if (member.x < 0) {
      member.x = Math.min(innerWidth - 30, Math.max(16, task.box.left + 45));
      member.y = Math.min(innerHeight - 40, Math.max(90, task.box.top + 70));
    }
  };
  function tick(now: number) {
    frame = 0;
    const elapsed = lastFrame ? now - lastFrame : 16;
    lastFrame = now;
    if (!economical && elapsed < 180 && members.some(member => member.task)) {
      slowFrames = Math.max(0, slowFrames + (elapsed > 38 ? 1 : -1));
      if (slowFrames >= 8) {
        economical = true;
        root.dataset.motion = 'calm';
        window.dispatchEvent(new Event('af-motion-budget'));
      }
    }
    if (blocked()) {
      host.dataset.paused = 'true';
      members.forEach(release);
      queue.forEach(item => item.entered = now);
      return;
    }
    delete host.dataset.paused;
    if (dirty) {
      for (const parent of visibleGroups) {
        for (const item of groups.get(parent) || []) {
          if (item.state !== 'waiting') continue;
          const box = item.node.getBoundingClientRect();
          if (!box.width || !box.height || box.top >= innerHeight * .95 || box.bottom <= 88) continue;
          item.state = 'queued';
          item.entered = now;
          item.node.dataset.buildState = 'queued';
          queue.push(item);
        }
      }
    }
    const crew = compact.matches || economical ? members.slice(0, 2) : members;
    for (const member of members) if (!crew.includes(member)) release(member);
    // Never hold a visitor's content hostage to the animation queue.
    for (let i = queue.length - 1; i >= 0; i--) {
      const item = queue[i];
      const box = item.node.getBoundingClientRect();
      if (item.state === 'done' || box.bottom < 85 || box.top > innerHeight || now - item.entered > 2400) {
        if (item.state !== 'done') finish(item);
        queue.splice(i, 1);
      }
    }
    for (const member of crew) {
      if (!member.task && queue.length) {
        const preferred: Mode = member === members[0] ? 'draw' : 'type';
        const match = queue.findIndex(item => item.mode === preferred);
        begin(member, queue.splice(Math.max(0, match), 1)[0], now);
      }
    }
    // Read positions together before doing style writes. Existing scroll effects
    // can move a sticky card without changing the document's layout.
    if (dirty) {
      for (const member of crew) if (member.task) measure(member.task);
      dirty = false;
    }
    for (const member of crew) {
      const task = member.task;
      if (!task) continue;
      const { item, box, lines, scaleX, scaleY } = task;
      if (!box.width || !box.height || box.bottom < 78 || box.top > innerHeight || item.state === 'done') {
        release(member);
        continue;
      }
      const raw = Math.min(1, Math.max(0, (now - task.start - 140) / task.duration));
      let x = box.left;
      let y = box.top;
      if (item.mode === 'type' && lines.length) {
        const chars = Math.max(1, item.node.textContent?.length || 1);
        const p = Math.floor(raw * chars) / chars;
        const total = lines.reduce((sum, line) => sum + line.width, 0);
        let distance = total * p;
        let line = lines[lines.length - 1];
        for (const candidate of lines) {
          line = candidate;
          if (distance <= line.width) break;
          distance -= line.width;
        }
        const at = line.left + Math.min(line.width, distance);
        const top = line.top - 3;
        const bottom = line.top + line.height + 3;
        item.node.style.clipPath = `polygon(-3px -5px, 101% -5px, 101% ${top}px, ${at}px ${top}px, ${at}px ${bottom}px, -3px ${bottom}px)`;
        const cx = box.left + at * scaleX;
        const cy = box.top + line.top * scaleY;
        member.caret.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        member.caret.style.height = `${line.height * scaleY}px`;
        x = cx + 5;
        y = cy + line.height * scaleY + 5;
      } else {
        const p = 1 - (1 - raw) ** 2;
        item.node.style.clipPath = `inset(-3px ${(1 - p) * 100}% ${(1 - p) * 100}% -3px)`;
        const width = Math.max(1, box.width * p);
        const height = Math.max(1, box.height * p);
        member.selection.style.transform = `translate3d(${box.left}px, ${box.top}px, 0)`;
        member.selection.style.width = `${width}px`;
        member.selection.style.height = `${height}px`;
        x += width;
        y += height;
      }
      const approach = now - task.start < 140 ? .2 : .46;
      member.x += (Math.min(innerWidth - (compact.matches ? 58 : 82), Math.max(8, x)) - member.x) * approach;
      member.y += (Math.min(innerHeight - 38, Math.max(88, y)) - member.y) * approach;
      member.pointer.style.transform = `translate3d(${member.x.toFixed(1)}px, ${member.y.toFixed(1)}px, 0)`;
      if (raw === 1) {
        // Restore at completion, including shadows and the text's antialiasing.
        if (item.clip) item.node.style.clipPath = item.clip;
        else item.node.style.removeProperty('clip-path');
        if (now - task.start > task.duration + 320) release(member);
      }
    }
    if (queue.length || members.some(member => member.task)) schedule();
    else lastFrame = 0;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleGroups.add(entry.target);
      else visibleGroups.delete(entry.target);
    }
    dirty = true;
    schedule();
  }, { rootMargin: '-78px 0px -5% 0px', threshold: 0 });

  // Hide only after the engine has successfully initialized. No JS or reduced
  // motion means the complete, server-rendered page is readable immediately.
  for (const node of document.querySelectorAll<HTMLElement>(`${DRAW},${TYPE}`)) {
    if (!node.closest('.site') || node.closest('dialog')) continue;
    const item: Item = { node, mode: node.matches(TYPE) ? 'type' : 'draw', state: 'waiting', entered: 0, clip: node.style.clipPath };
    items.push(item);
    if (node.getBoundingClientRect().bottom < 78 && !root.dataset.intro) {
      finish(item);
      continue;
    }
    node.dataset.buildState = 'waiting';
    node.style.clipPath = 'inset(0 100% 100% 0)';
    // Observe the untouched layout parent. A fully clipped target has no
    // intersection area and cannot observe its own future reveal reliably.
    const parent = node.closest<HTMLElement>('.hero') || node.parentElement!;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent)!.push(item);
  }
  for (const parent of groups.keys()) observer.observe(parent);
  const layout = () => { dirty = true; schedule(); };
  const resize = () => {
    // Reflow must never leave half a line hidden at the old viewport width.
    members.forEach(release);
    layout();
  };
  const focus = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    for (const item of items) if (item.state !== 'done' && item.node.contains(target)) finish(item);
    schedule();
  };
  const visibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      members.forEach(release);
    } else {
      queue.forEach(item => item.entered = performance.now());
      layout();
    }
  };
  const mutations = new MutationObserver(layout);
  mutations.observe(root, { attributes: true, attributeFilter: ['data-intro'] });
  mutations.observe(document.querySelector('.site')!, { subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'data-open', 'hidden'] });
  window.addEventListener('scroll', layout, { passive: true });
  window.addEventListener('resize', resize);
  window.addEventListener('af-theme', layout);
  document.addEventListener('visibilitychange', visibility);
  document.addEventListener('focusin', focus);
  document.addEventListener('pointerdown', focus, { passive: true });
  compact.addEventListener('change', resize);
  document.fonts.ready.then(() => { if (!disposed) resize(); });
  schedule();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    mutations.disconnect();
    observer.disconnect();
    for (const item of items) {
      if (item.clip) item.node.style.clipPath = item.clip;
      else item.node.style.removeProperty('clip-path');
      delete item.node.dataset.buildState;
    }
    members.forEach(member => { delete member.node.dataset.active; member.task = undefined; });
    delete host.dataset.paused;
    window.removeEventListener('scroll', layout);
    window.removeEventListener('resize', resize);
    window.removeEventListener('af-theme', layout);
    document.removeEventListener('visibilitychange', visibility);
    document.removeEventListener('focusin', focus);
    document.removeEventListener('pointerdown', focus);
    compact.removeEventListener('change', resize);
  };
}
