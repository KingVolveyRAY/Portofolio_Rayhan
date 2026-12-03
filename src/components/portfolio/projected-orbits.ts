const twoPi = Math.PI * 2;
const orbitRings = [
  { incline: 0.28, heading: 0.2, radius: 1.05, color: '143,132,255' },
  { incline: 1.14, heading: 1.9, radius: 1.13, color: '92,218,239' },
  { incline: 0.79, heading: 3.5, radius: 1.21, color: '150,157,255' },
];
const ringSteps = 48;
const ringAngles = Array.from({ length: ringSteps + 1 }, (_, index) => index / ringSteps * twoPi);
const stars = Array.from({ length: 42 }, (_, index) => ({
  angle: index * 2.39996,
  depth: index / 41 * 2 - 1,
  radius: 0.87 + (index % 6) * 0.055,
  size: index % 9 === 0 ? 1.7 : 0.85,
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

  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    ({ width, height } = frame.getBoundingClientRect());
    surface.width = Math.round(width * ratio);
    surface.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function paint(time: number) {
    mouseX += (targetX - mouseX) * 0.065;
    mouseY += (targetY - mouseY) * 0.065;
    frame.style.setProperty('--core-x', mouseX * 15 + 'px');
    frame.style.setProperty('--core-y', mouseY * 12 + 'px');
    frame.style.setProperty('--core-rx', -mouseY * 5 + 'deg');
    frame.style.setProperty('--core-ry', mouseX * 6 + 'deg');
    context.clearRect(0, 0, width, height);
    const scale = Math.min(width, height) * 0.39;
    const offset = time * 0.000075;
    const tilt = 0.46 + mouseY * 0.26;

    const rotation = mouseX * 0.3;
    context.lineWidth = 0.7;
    for (const ring of orbitRings) {
      const angle = ring.heading + offset * 0.33 + rotation;
      const tilt = ring.incline - mouseY * 0.22;
      const sinHeading = Math.sin(angle);
      const cosHeading = Math.cos(angle);
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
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
          context.strokeStyle = 'rgba(' + ring.color + ',' + (depth > 0 ? 0.24 : 0.07) + ')';
          context.stroke();
        }
        previous = [x, y];
      }
    }

    for (const star of stars) {
      const radius = Math.sqrt(1 - star.depth ** 2) * star.radius;
      const phase = (star.angle + offset + mouseX * 0.4) % twoPi;
      const x = Math.cos(phase) * radius;
      const z = Math.sin(phase) * radius;
      const y = star.depth * Math.cos(tilt) - z * Math.sin(tilt);
      const depth = star.depth * Math.sin(tilt) + z * Math.cos(tilt);
      const perspective = 2.8 / (2.8 - depth);
      context.beginPath();
      context.arc(width / 2 + x * perspective * scale, height / 2 + y * perspective * scale, star.size * perspective, 0, twoPi);
      context.fillStyle = 'rgba(154,163,255,' + (0.19 + (depth + 1) * 0.23) + ')';
      context.fill();
    }
    animation = requestAnimationFrame(paint);
  }

  function sync() {
    cancelAnimationFrame(animation);
    if (active && !document.hidden) {
      animation = requestAnimationFrame(paint);
    }
  }

  function move(event: PointerEvent) {
    const bounds = frame.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  }

  function reset() {
    targetX = 0;
    targetY = 0;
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
