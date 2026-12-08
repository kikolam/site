// Initialize the preview's artwork and controls after the homepage mounts.
export default function initializeHome(root) {
  const cleanups = [];
  function listen(element, event, handler) {
    element.addEventListener(event, handler);
    cleanups.push(() => element.removeEventListener(event, handler));
  }
  function observe(element, callback) {
    const observer = new ResizeObserver(callback);
    observer.observe(element);
    cleanups.push(() => observer.disconnect());
  }

  const tau = Math.PI * 2;
  const palettes = [
    ['#f2cad2', '#8d1737', '#d23250', '#ea627e', '#9d5eb0', '#343c93', '#f6a64e', '#ad2041'],
    ['#e7d8ed', '#302871', '#4c4aaf', '#9061b0', '#cd537f', '#a52e63', '#e68b60', '#423785'],
    ['#f4d7b5', '#972830', '#d74437', '#eb7341', '#ec9f5d', '#6b556f', '#8b4779', '#a52e41'],
    ['#e0e4c5', '#394732', '#41694e', '#61916c', '#cd9f45', '#a74939', '#644481', '#475541']
  ];
  const canvas = root.querySelector('#bloom');
  const thumbnail = root.querySelector('#mini-bloom');
  const regenerate = root.querySelector('#regenerate');
  const hint = root.querySelector('.art-hint');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let seed = 47;
  let frame = 0;
  let pointer = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let bloom = makeBloom(seed);
  const thumbnailBloom = makeBloom(164);

  function randomFrom(seedValue) {
    let state = seedValue >>> 0;
    return () => {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  // Each thread is a cross-section of a twisted, wavy tube. Sort the
  // sections back to front so the tips and folds overlap as it turns.
  function makeBloom(number) {
    const random = randomFrom(number);
    const palette = palettes[(number + 1) % palettes.length];
    const phase = number === 47 ? .35 : random() * tau;
    const twist = 2 + Math.floor(random() * 2);
    const sections = [];
    const steps = 88;
    const threadCount = 348;
    for (let i = 0; i < threadCount; i += 1) {
      const angle = tau * i / threadCount;
      const radius = .57 + .105 * Math.sin(3 * angle + phase) + .06 * Math.cos(2 * angle - phase);
      const cross = .27 + .085 * Math.cos(3 * angle + phase) + .045 * Math.sin(5 * angle);
      const height = .15 * Math.sin(2 * angle + phase) + .075 * Math.cos(3 * angle);
      const points = new Float32Array((steps + 1) * 3);
      for (let step = 0; step <= steps; step += 1) {
        const t = tau * step / steps;
        const ripple = 1 + .12 * Math.cos(3 * t + twist * angle) + .06 * Math.sin(5 * t - 2 * angle);
        const turn = t + angle * twist + phase;
        const offset = cross * ripple * Math.cos(turn);
        const side = cross * ripple * Math.sin(turn);
        const shift = .09 * Math.sin(t + 2 * angle) + .055 * Math.cos(2 * t - angle);
        const index = step * 3;
        points[index] = (radius + offset) * Math.cos(angle + shift);
        points[index + 1] = (radius + offset) * Math.sin(angle + shift);
        points[index + 2] = height + side * .96;
      }
      const colorBand = 1 + Math.floor(((angle + phase * .3) % tau) / tau * (palette.length - 1));
      sections.push({
        points,
        color: palette[i % 11 === 0 ? 6 : colorBand],
        opacity: .36 + random() * .38,
        depthY: radius * Math.sin(angle),
        depthZ: height
      });
    }
    const grainRandom = randomFrom(number * 31);
    const grain = Array.from({ length: 2900 }, () => [grainRandom(), grainRandom(), grainRandom()]);
    return { palette, sections, grain };
  }

  function paint(surface, art, movement, small = false) {
    const width = surface.clientWidth;
    const height = surface.clientHeight;
    if (!width || !height) return;
    const density = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (surface.width !== pixelWidth || surface.height !== pixelHeight) {
      surface.width = pixelWidth;
      surface.height = pixelHeight;
    }

    const ctx = surface.getContext('2d', { alpha: false });
    if (!ctx) return;
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = art.palette[0];
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = .12;
    ctx.fillStyle = art.palette[1];
    for (const [x, y, size] of art.grain) {
      ctx.fillRect(x * width, y * height, .45 + size * .65, .45 + size * .65);
    }

    const pitch = .54 + movement.y * .26;
    const roll = -.40 + movement.x * .45;
    const sinPitch = Math.sin(pitch);
    const cosPitch = Math.cos(pitch);
    const sinRoll = Math.sin(roll);
    const cosRoll = Math.cos(roll);
    const scale = Math.min(width, height) * (small ? .50 : .455);
    const centerX = width * .50;
    const centerY = height * (small ? .52 : .49);
    const threads = art.sections.map((section) => ({
      section,
      depth: section.depthZ * cosPitch + section.depthY * sinPitch
    })).sort((a, b) => a.depth - b.depth);

    ctx.lineWidth = small ? .57 : Math.max(.68, width / 680);
    ctx.lineJoin = 'round';
    for (const { section } of threads) {
      ctx.globalAlpha = section.opacity;
      ctx.strokeStyle = section.color;
      ctx.beginPath();
      const { points } = section;
      for (let i = 0; i < points.length; i += 3) {
        const x = points[i];
        const y = points[i + 1];
        const z = points[i + 2];
        const projectedY = y * cosPitch - z * sinPitch;
        const perspective = 1 + (z * cosPitch + y * sinPitch) * .12;
        const screenX = centerX + (x * cosRoll - projectedY * sinRoll) * scale * perspective;
        const screenY = centerY + (x * sinRoll + projectedY * cosRoll) * scale * perspective;
        if (i === 0) ctx.moveTo(screenX, screenY);
        else ctx.lineTo(screenX, screenY);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function animate() {
    frame = 0;
    const speed = reducedMotion.matches ? 1 : .21;
    pointer.x += (target.x - pointer.x) * speed;
    pointer.y += (target.y - pointer.y) * speed;
    paint(canvas, bloom, pointer);
    if (Math.abs(target.x - pointer.x) + Math.abs(target.y - pointer.y) > .008) schedulePaint();
  }

  function schedulePaint() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function pointAt(event) {
    const bounds = canvas.getBoundingClientRect();
    target = {
      x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: (event.clientY - bounds.top) / bounds.height * 2 - 1
    };
    schedulePaint();
  }

  if (canvas.getContext('2d')) {
    observe(canvas, schedulePaint);
    observe(thumbnail, () => paint(thumbnail, thumbnailBloom, { x: .45, y: -.6 }, true));
    listen(canvas, 'pointermove', (event) => {
      if (event.pointerType !== 'touch' && !reducedMotion.matches) pointAt(event);
    });
    listen(canvas, 'pointerdown', pointAt);
    listen(canvas, 'pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      target = { x: 0, y: 0 };
      schedulePaint();
    });
    listen(regenerate, 'click', () => {
      seed = (seed + 1 + Math.floor(Math.random() * 998)) % 1000;
      bloom = makeBloom(seed);
      root.querySelector('#seed').textContent = `Seed ${String(seed).padStart(3, '0')}`;
      schedulePaint();
    });
  } else {
    regenerate.hidden = true;
    hint.hidden = true;
  }

  const typeButton = root.querySelector('#change-type');
  const typeSample = root.querySelector('#type-sample');
  const letters = ['Aa', 'Oo', 'Kk'];
  let variant = 0;
  listen(typeButton, 'click', () => {
    variant = (variant + 1) % letters.length;
    typeSample.textContent = letters[variant];
    typeButton.dataset.variant = variant;
  });

  function indicateSection() {
    const current = location.hash || '#home';
    root.querySelectorAll('nav a').forEach((link) => {
      if (link.hash === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  listen(window, 'hashchange', indicateSection);
  indicateSection();

  return () => {
    cancelAnimationFrame(frame);
    cleanups.forEach(cleanup => cleanup());
  };
}
