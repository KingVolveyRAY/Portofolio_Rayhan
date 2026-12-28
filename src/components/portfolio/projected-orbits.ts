const twoPi = Math.PI * 2;
const orbitRings = [
  { incline: 0.28, heading: 0.2, radius: 1.05, color: '143,132,255' },
  { incline: 1.14, heading: 1.9, radius: 1.13, color: '92,218,239' },
  { incline: 0.79, heading: 3.5, radius: 1.21, color: '150,157,255' },
];
const ringSteps = 48;
const ringAngles = Array.from({ length: ringSteps + 1 }, (_, index) => (index / ringSteps) * twoPi);
const stars = Array.from({ length: 44 }, (_, index) => ({
  angle: index * 2.39996,
  depth: (index / 43) * 2 - 1,
  radius: 0.86 + (index % 6) * 0.058,
  size: index % 9 === 0 ? 1.85 : index % 4 === 0 ? 1.2 : 0.85,
  cyan: index % 5 === 0,
}));

export function mountOrbitRenderer(frame: HTMLDivElement, surface: HTMLCanvasElement) {
  const drawingContext = surface.getContext('2d');
  if (!drawingContext || typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  const context = drawingContext;

  let active = false;
  let animation = 0;
  let width = 0;
  let height = 0;
  let targetX = 0;
  let targetY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let hoverTarget = 0;
  let hoverEnergy = 0;
  let phaseOffset = 0;
  let lastTime = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    ({ width, height } = frame.getBoundingClientRect());
    surface.width = Math.round(width * ratio);
    surface.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function paint(time: number) {
    const dt = lastTime ? Math.min(48, time - lastTime) : 16;
    lastTime = time;

    mouseX += (targetX - mouseX) * 0.068;
    mouseY += (targetY - mouseY) * 0.068;
    hoverEnergy += (hoverTarget - hoverEnergy) * 0.06;

    // Gentle orbital velocity boost when pointer engages the stage
    phaseOffset += dt * (0.000075 + hoverEnergy * 0.000065);

    const breatheY = Math.sin(time * 0.0012) * 3.5;
    frame.style.setProperty('--core-x', (mouseX * 16).toFixed(2) + 'px');
    frame.style.setProperty('--core-y', (mouseY * 12 + breatheY).toFixed(2) + 'px');
    frame.style.setProperty('--core-rx', (-mouseY * 5.5).toFixed(2) + 'deg');
    frame.style.setProperty('--core-ry', (mouseX * 6.5).toFixed(2) + 'deg');

    context.clearRect(0, 0, width, height);
    const scale = Math.min(width, height) * 0.39;
    const tilt = 0.46 + mouseY * 0.26;
    const rotation = mouseX * 0.32;

    context.lineWidth = 0.75;
    for (const ring of orbitRings) {
      const angle = ring.heading + phaseOffset * 0.35 + rotation;
      const ringTilt = ring.incline - mouseY * 0.22;
      const sinHeading = Math.sin(angle);
      const cosHeading = Math.cos(angle);
      const cosTilt = Math.cos(ringTilt);
      const sinTilt = Math.sin(ringTilt);
      let previous: [number, number] | undefined;
      for (const point of ringAngles) {
        const a = Math.cos(point) * ring.radius;
        const b = Math.sin(point) * ring.radius;
        const depth = b * sinTilt;
        const perspective = 2.8 / (2.8 - depth);
        const x = width / 2 + (a * cosHeading - b * cosTilt * sinHeading) * perspective * scale;
        const y = height / 2 + (a * sinHeading + b * cosTilt * cosHeading) * perspective * scale;
        if (previous) {
          context.beginPath();
          context.moveTo(...previous);
          context.lineTo(x, y);
          const alpha = depth > 0 ? 0.24 + hoverEnergy * 0.12 : 0.07;
          context.strokeStyle = 'rgba(' + ring.color + ',' + alpha.toFixed(3) + ')';
          context.stroke();
        }
        previous = [x, y];
      }
    }

    const projected: Array<{ x: number; y: number; depth: number; r: number; cyan: boolean }> = [];
    for (const star of stars) {
      const radius = Math.sqrt(Math.max(0, 1 - star.depth ** 2)) * star.radius;
      const phase = (star.angle + phaseOffset + mouseX * 0.42) % twoPi;
      const x3 = Math.cos(phase) * radius;
      const z3 = Math.sin(phase) * radius;
      const y3 = star.depth * Math.cos(tilt) - z3 * Math.sin(tilt);
      const depth = star.depth * Math.sin(tilt) + z3 * Math.cos(tilt);
      const perspective = 2.8 / (2.8 - depth);
      const x = width / 2 + x3 * perspective * scale;
      const y = height / 2 + y3 * perspective * scale;
      const r = star.size * perspective;
      projected.push({ x, y, depth, r, cyan: star.cyan });
    }

    // Subtle constellation links between nearby foreground particles
    const linkRadius = Math.max(54, Math.min(width, height) * 0.13);
    const linkRadiusSq = linkRadius * linkRadius;
    context.lineWidth = 0.65;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (a.depth <= 0.15) continue;
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        if (b.depth <= 0.15) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < linkRadiusSq) {
          const proximity = 1 - Math.sqrt(distSq) / linkRadius;
          const alpha = proximity * (0.11 + hoverEnergy * 0.1);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = a.cyan || b.cyan
            ? 'rgba(92,218,239,' + alpha.toFixed(3) + ')'
            : 'rgba(154,163,255,' + alpha.toFixed(3) + ')';
          context.stroke();
        }
      }
    }

    // Render orbital particles with soft foreground halos
    for (const p of projected) {
      const rgb = p.cyan ? '124,222,237' : '154,163,255';
      const alpha = Math.min(0.95, 0.2 + (p.depth + 1) * 0.24 + hoverEnergy * 0.08);

      if (p.depth > 0.35 && p.r > 1.35) {
        context.beginPath();
        context.arc(p.x, p.y, p.r * 3.1, 0, twoPi);
        context.fillStyle = 'rgba(' + rgb + ',' + (alpha * 0.16).toFixed(3) + ')';
        context.fill();
      }

      context.beginPath();
      context.arc(p.x, p.y, p.r, 0, twoPi);
      context.fillStyle = 'rgba(' + rgb + ',' + alpha.toFixed(3) + ')';
      context.fill();
    }

    animation = requestAnimationFrame(paint);
  }

  function sync() {
    cancelAnimationFrame(animation);
    lastTime = 0;
    if (active && !document.hidden) {
      animation = requestAnimationFrame(paint);
    }
  }

  function move(event: PointerEvent) {
    const bounds = frame.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    hoverTarget = 1;
  }

  function reset() {
    targetX = 0;
    targetY = 0;
    hoverTarget = 0;
  }

  const sizing = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    sync();
  });
  sizing.observe(frame);
  visibility.observe(frame);
  document.addEventListener('visibilitychange', sync);
  frame.addEventListener('pointermove', move, { passive: true });
  frame.addEventListener('pointerleave', reset);
  return () => {
    sizing.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(animation);
    document.removeEventListener('visibilitychange', sync);
    frame.removeEventListener('pointermove', move);
    frame.removeEventListener('pointerleave', reset);
    context.clearRect(0, 0, width, height);
    for (const name of ['--core-x', '--core-y', '--core-rx', '--core-ry']) frame.style.removeProperty(name);
  };
}
