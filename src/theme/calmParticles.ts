type CalmParticlesOptions = {
  maxParticles?: number;
  minRadius?: number;
  maxRadius?: number;
  color?: string;
  trailOpacity?: number;
};

type Particle = {
  x: number;
  y: number;
  radius: number;
  velocityX: number;
  velocityY: number;
};

const prefersReducedMotionMedia = '(prefers-reduced-motion: reduce)';

const shouldFallbackToStatic = () => {
  if (typeof window === 'undefined') {
    return true;
  }

  const prefersReducedMotion = window.matchMedia(prefersReducedMotionMedia).matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = connection?.saveData;
  const isVerySmallScreen = window.matchMedia('(max-width: 420px)').matches;
  const lowThreads = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency < 4;

  return prefersReducedMotion || saveData || (isVerySmallScreen && lowThreads);
};

const createParticle = (width: number, height: number, options: Required<CalmParticlesOptions>): Particle => {
  const direction = Math.random() > 0.5 ? 1 : -1;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: options.minRadius + Math.random() * (options.maxRadius - options.minRadius),
    velocityX: (0.05 + Math.random() * 0.15) * direction,
    velocityY: (0.03 + Math.random() * 0.12) * direction,
  };
};

export const startCalmParticles = (options: CalmParticlesOptions = {}) => {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  if (shouldFallbackToStatic()) {
    document.body.classList.add('bg-static');
    return () => {
      document.body.classList.remove('bg-static');
    };
  }

  const resolvedOptions: Required<CalmParticlesOptions> = {
    maxParticles: options.maxParticles ?? (window.matchMedia('(max-width: 768px)').matches ? 18 : 48),
    minRadius: options.minRadius ?? 0.4,
    maxRadius: options.maxRadius ?? 1.5,
    color: options.color ?? 'rgba(255, 255, 255, 0.18)',
    trailOpacity: options.trailOpacity ?? 0.08,
  };

  const existingCanvas = document.querySelector<HTMLCanvasElement>('canvas[data-calm-particles]');
  if (existingCanvas) {
    existingCanvas.remove();
  }

  const canvas = document.createElement('canvas');
  canvas.dataset.calmParticles = 'true';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '0';
  canvas.style.mixBlendMode = 'screen';

  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return () => undefined;
  }

  let drawWidth = window.innerWidth;
  let drawHeight = window.innerHeight;

  const setSize = () => {
    const dpr = window.devicePixelRatio || 1;
    drawWidth = window.innerWidth;
    drawHeight = window.innerHeight;
    canvas.width = drawWidth * dpr;
    canvas.height = drawHeight * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  };

  setSize();

  const particles: Particle[] = Array.from({ length: resolvedOptions.maxParticles }, () =>
    createParticle(drawWidth, drawHeight, resolvedOptions)
  );

  let frame: number;

  const render = () => {
    ctx.fillStyle = `rgba(0, 0, 0, ${resolvedOptions.trailOpacity})`;
    ctx.fillRect(0, 0, drawWidth, drawHeight);

    ctx.fillStyle = resolvedOptions.color;
    particles.forEach((particle) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();

      particle.x += particle.velocityX;
      particle.y += particle.velocityY;

      if (particle.x < -50) particle.x = drawWidth + 50;
      if (particle.x > drawWidth + 50) particle.x = -50;
      if (particle.y < -50) particle.y = drawHeight + 50;
      if (particle.y > drawHeight + 50) particle.y = -50;
    });

    frame = window.requestAnimationFrame(render);
  };

  frame = window.requestAnimationFrame(render);

  const handleResize = () => {
    window.cancelAnimationFrame(frame);
    setSize();

    if (particles.length > resolvedOptions.maxParticles) {
      particles.length = resolvedOptions.maxParticles;
    }

    while (particles.length < resolvedOptions.maxParticles) {
      particles.push(createParticle(drawWidth, drawHeight, resolvedOptions));
    }

    frame = window.requestAnimationFrame(render);
  };

  window.addEventListener('resize', handleResize);

  const cleanup = () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener('resize', handleResize);
    canvas.remove();
  };

  return cleanup;
};

export const stopCalmParticles = () => {
  const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-calm-particles]');
  if (canvas) {
    canvas.remove();
  }
};

