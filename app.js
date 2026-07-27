(() => {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  const hint = document.getElementById('hint');
  const toggleBtn = document.getElementById('toggle');
  const controls = document.getElementById('controls');
  const clearBtn = document.getElementById('clear');

  const hueModeEl = document.getElementById('hueMode');
  const hueEl = document.getElementById('hue');
  const hueRow = document.getElementById('hueRow');
  const countEl = document.getElementById('count');
  const spreadEl = document.getElementById('spread');
  const gravityEl = document.getElementById('gravity');
  const fadeEl = document.getElementById('fade');
  const sizeEl = document.getElementById('size');

  let width, height;
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let particles = [];
  let rainbowHue = Math.random() * 360;
  let pointerDown = false;
  let lastX = 0, lastY = 0;
  let lastSpawnTime = 0;
  let hasInteracted = false;

  function currentHue() {
    const mode = hueModeEl.value;
    if (mode === 'rainbow') return rainbowHue;
    return parseFloat(hueEl.value);
  }

  function spawnBloom(x, y) {
    const count = parseInt(countEl.value, 10);
    const spread = parseFloat(spreadEl.value);
    const size = parseFloat(sizeEl.value);
    const mode = hueModeEl.value;
    const baseHue = currentHue();

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * spread + 0.5;
      const hue = mode === 'mono'
        ? baseHue
        : (baseHue + (Math.random() * 40 - 20) + 360) % 360;
      const sat = mode === 'mono' ? 20 + Math.random() * 20 : 70 + Math.random() * 30;
      const light = mode === 'mono' ? 35 + Math.random() * 45 : 50 + Math.random() * 20;

      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 60 + Math.random() * 80,
        size: size * (0.5 + Math.random()),
        hue, sat, light,
      });
    }
  }

  function pointerToCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function onPointerDown(e) {
    pointerDown = true;
    if (!hasInteracted) {
      hasInteracted = true;
      hint.classList.add('hidden');
    }
    const { x, y } = pointerToCanvas(e);
    lastX = x; lastY = y;
    spawnBloom(x, y);
  }

  function onPointerMove(e) {
    if (!pointerDown) return;
    const { x, y } = pointerToCanvas(e);
    const now = performance.now();
    if (now - lastSpawnTime > 30) {
      spawnBloom(x, y);
      lastSpawnTime = now;
    }
    lastX = x; lastY = y;
  }

  function onPointerUp() {
    pointerDown = false;
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  function updateHueRowState() {
    hueRow.classList.toggle('disabled', hueModeEl.value === 'rainbow');
  }
  hueModeEl.addEventListener('change', updateHueRowState);
  updateHueRowState();

  toggleBtn.addEventListener('click', () => {
    controls.classList.toggle('hidden');
  });

  clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#06070a';
    ctx.fillRect(0, 0, width, height);
    particles = [];
  });

  function tick() {
    const gravity = parseFloat(gravityEl.value) * 0.01;
    const fadeAmount = parseFloat(fadeEl.value) / 1000;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(6, 7, 10, ${fadeAmount})`;
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = 'lighter';

    rainbowHue = (rainbowHue + 0.15) % 360;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.vy += gravity;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;

      const t = p.life / p.maxLife;
      const alpha = 1 - t;
      const radius = p.size * (1 - t * 0.6);

      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 4);
      gradient.addColorStop(0, `hsla(${p.hue}, ${p.sat}%, ${p.light}%, ${alpha})`);
      gradient.addColorStop(1, `hsla(${p.hue}, ${p.sat}%, ${p.light}%, 0)`);

      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(p.x, p.y, radius * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  ctx.fillStyle = '#06070a';
  ctx.fillRect(0, 0, width, height);
  requestAnimationFrame(tick);
})();
