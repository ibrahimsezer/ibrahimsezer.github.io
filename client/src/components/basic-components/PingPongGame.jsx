import React, { useEffect, useRef, useState } from 'react';
import { FaVolumeUp, FaVolumeMute, FaRedo, FaFire, FaTrophy } from 'react-icons/fa';

const PADDLE_HEIGHT = 10;
const PADDLE_MARGIN = 18;
const BALL_RADIUS = 7;

const DIFFICULTIES = {
  normal: {
    label: 'Normal',
    botSpeed: 5.6,
    idleSpeed: 3.5,
    responsiveness: 0.18,
    aimJitter: 24,
  },
  pro: {
    label: 'Pro',
    botSpeed: 8.4,
    idleSpeed: 4.5,
    responsiveness: 0.28,
    aimJitter: 10,
  },
  impossible: {
    label: 'Impossible',
    botSpeed: 12.2,
    idleSpeed: 6.0,
    responsiveness: 0.42,
    aimJitter: 0,
  },
};

const drawRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
};

const PingPongGame = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isActiveRef = useRef(false);
  const isTouchActiveRef = useRef(false);
  const animationFrameRef = useRef(null);
  const lastTimeRef = useRef(null);
  const audioCtxRef = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const [score, setScore] = useState({ player: 0, bot: 0 });
  const [rally, setRally] = useState(0);
  const [bestRally, setBestRally] = useState(() => {
    try {
      return Number(localStorage.getItem('pingpong_best_rally') || 0);
    } catch {
      return 0;
    }
  });
  const [difficulty, setDifficulty] = useState('impossible');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [callout, setCallout] = useState(null);

  const difficultyRef = useRef(difficulty);
  const soundEnabledRef = useRef(soundEnabled);
  const bestRallyRef = useRef(bestRally);
  const calloutTimerRef = useRef(null);

  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const triggerCallout = (text, tone = 'purple') => {
    setCallout({ text, tone, id: Date.now() });
    if (calloutTimerRef.current) clearTimeout(calloutTimerRef.current);
    calloutTimerRef.current = setTimeout(() => {
      setCallout(null);
    }, 1150);
  };

  const playTone = (freq, duration = 0.07, type = 'sine', volume = 0.08, endFreq = null) => {
    if (!soundEnabledRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
      }
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors on restricted devices
    }
  };

  const gameRef = useRef({
    width: 960,
    height: 260,
    paddleWidth: 116,
    baseSpeed: 5.5,
    maxSpeed: 12.2,
    playerX: 422,
    botX: 422,
    ballX: 480,
    ballY: 130,
    vx: 3.4,
    vy: 4.3,
    speed: 5.5,
    rallyCount: 0,
    trail: [],
    particles: [],
    shockwaves: [],
    shake: 0,
    playerFlash: 0,
    botFlash: 0,
    playerRecoil: 0,
    botRecoil: 0,
    aimOffset: 0,
    pulsePhase: 0,
    initialized: false,
  });

  const spawnParticles = (x, y, color, count = 16, spreadSpeed = 4.5) => {
    const g = gameRef.current;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * spreadSpeed;
      g.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 1,
        decay: 0.025 + Math.random() * 0.03,
        size: 1.8 + Math.random() * 2.8,
        color,
      });
    }
  };

  const spawnShockwave = (x, y, color, maxRadius = 46) => {
    gameRef.current.shockwaves.push({
      x,
      y,
      radius: 6,
      maxRadius,
      life: 1,
      color,
    });
  };

  const resetBall = (direction = 1) => {
    const g = gameRef.current;
    g.ballX = g.width / 2;
    g.ballY = g.height / 2;
    g.speed = g.baseSpeed;
    g.rallyCount = 0;
    setRally(0);
    const angle = Math.random() * 0.8 - 0.4;
    g.vx = Math.sin(angle) * g.speed;
    g.vy = Math.cos(angle) * g.speed * direction;
    g.trail = [];
    const diffCfg = DIFFICULTIES[difficultyRef.current];
    g.aimOffset = (Math.random() * 2 - 1) * diffCfg.aimJitter;
  };

  const handleResetGame = () => {
    setScore({ player: 0, bot: 0 });
    resetBall(1);
    triggerCallout('MATCH RESET', 'purple');
    playTone(340, 0.09, 'triangle', 0.07, 520);
  };

  const predictBotTargetX = (g) => {
    if (g.vy >= 0) {
      return g.width * 0.5 * 0.65 + g.ballX * 0.35;
    }

    const targetY = PADDLE_MARGIN + PADDLE_HEIGHT + BALL_RADIUS;
    const timeToReach = (targetY - g.ballY) / g.vy;
    if (timeToReach <= 0) return g.ballX;

    const predictedX = g.ballX + g.vx * timeToReach;
    const minX = BALL_RADIUS;
    const maxX = g.width - BALL_RADIUS;
    const span = maxX - minX;

    if (span <= 0) return g.width / 2;

    let relative = predictedX - minX;
    const period = span * 2;
    relative = ((relative % period) + period) % period;
    if (relative > span) {
      relative = period - relative;
    }
    return minX + relative + g.aimOffset;
  };

  const updatePlayerPaddle = (clientX) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const g = gameRef.current;
    g.playerX = Math.max(0, Math.min(g.width - g.paddleWidth, x - g.paddleWidth / 2));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(260, Math.floor(rect.width));
      const isMobile = width < 640;
      const height = Math.floor(rect.height) || (isMobile ? 310 : 260);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = gameRef.current;
      g.width = width;
      g.height = height;
      g.paddleWidth = isMobile
        ? Math.min(98, Math.max(74, Math.floor(width * 0.25)))
        : 118;
      g.baseSpeed = isMobile ? 4.7 : 5.5;
      g.maxSpeed = isMobile ? 10.2 : 12.2;

      if (!g.initialized) {
        g.playerX = width / 2 - g.paddleWidth / 2;
        g.botX = width / 2 - g.paddleWidth / 2;
        resetBall(1);
        g.initialized = true;
      } else {
        g.playerX = Math.max(0, Math.min(width - g.paddleWidth, g.playerX));
        g.botX = Math.max(0, Math.min(width - g.paddleWidth, g.botX));
        g.ballX = Math.max(BALL_RADIUS, Math.min(width - BALL_RADIUS, g.ballX));
        g.ballY = Math.max(BALL_RADIUS, Math.min(height - BALL_RADIUS, g.ballY));
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const onNativeTouchStart = (e) => {
      if (e.cancelable) e.preventDefault();
      isTouchActiveRef.current = true;
      isActiveRef.current = true;
      lastTimeRef.current = null;
      setIsActive(true);
      if (e.touches[0]) {
        updatePlayerPaddle(e.touches[0].clientX);
      }
    };

    const onNativeTouchMove = (e) => {
      if (e.cancelable) e.preventDefault();
      if (!isActiveRef.current) {
        isActiveRef.current = true;
        lastTimeRef.current = null;
        setIsActive(true);
      }
      if (e.touches[0]) {
        updatePlayerPaddle(e.touches[0].clientX);
      }
    };

    const onNativeTouchEnd = (e) => {
      if (e.touches.length === 0) {
        isActiveRef.current = false;
        setIsActive(false);
        setTimeout(() => {
          isTouchActiveRef.current = false;
        }, 300);
      }
    };

    container.addEventListener('touchstart', onNativeTouchStart, { passive: false });
    container.addEventListener('touchmove', onNativeTouchMove, { passive: false });
    container.addEventListener('touchend', onNativeTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onNativeTouchEnd, { passive: true });

    const getBallPalette = (rallyCount) => {
      if (rallyCount >= 10) {
        return { core: '#fef08a', glow: 'rgba(251, 146, 60, 0.95)', trail: '251, 146, 60' };
      }
      if (rallyCount >= 5) {
        return { core: '#e0f2fe', glow: 'rgba(56, 189, 248, 0.95)', trail: '56, 189, 248' };
      }
      return { core: '#ffffff', glow: 'rgba(192, 132, 252, 0.9)', trail: '192, 132, 252' };
    };

    const draw = () => {
      const g = gameRef.current;
      const { width, height, paddleWidth } = g;

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      // Screen shake offset
      if (g.shake > 0.2) {
        const sx = (Math.random() - 0.5) * g.shake;
        const sy = (Math.random() - 0.5) * g.shake;
        ctx.translate(sx, sy);
      }

      // Subtle Cyber Grid
      const gridStep = 34;
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.065)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = gridStep; gx < width; gx += gridStep) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = gridStep; gy < height; gy += gridStep) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Goal Zone Proximity Glows
      const topProximity = Math.max(0, 1 - g.ballY / (height * 0.45));
      const topGrad = ctx.createLinearGradient(0, 0, 0, 54);
      topGrad.addColorStop(0, `rgba(244, 63, 94, ${0.12 + topProximity * 0.16})`);
      topGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, width, 54);

      const bottomProximity = Math.max(0, 1 - (height - g.ballY) / (height * 0.45));
      const bottomGrad = ctx.createLinearGradient(0, height, 0, height - 54);
      bottomGrad.addColorStop(0, `rgba(56, 189, 248, ${0.12 + bottomProximity * 0.16})`);
      bottomGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = bottomGrad;
      ctx.fillRect(0, height - 54, width, 54);

      // Center Dashed Line & Arena Circle
      const pulse = 0.5 + 0.5 * Math.sin(g.pulsePhase);
      ctx.save();
      ctx.setLineDash([7, 9]);
      ctx.strokeStyle = `rgba(167, 139, 250, ${0.16 + pulse * 0.08})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(20, height / 2);
      ctx.lineTo(width - 20, height / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(139, 92, 246, ${0.14 + pulse * 0.08})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 28 + pulse * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Shockwaves
      for (let i = 0; i < g.shockwaves.length; i++) {
        const sw = g.shockwaves[i];
        ctx.save();
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = sw.life * 0.65;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Impact Particles
      for (let i = 0; i < g.particles.length; i++) {
        const p = g.particles[i];
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Ball Neon Ribbon Trail
      const palette = getBallPalette(g.rallyCount);
      for (let i = 0; i < g.trail.length; i++) {
        const pt = g.trail[i];
        const ratio = (i + 1) / g.trail.length;
        const alpha = ratio * (g.rallyCount >= 5 ? 0.45 : 0.32);
        const radius = BALL_RADIUS * (0.28 + 0.68 * ratio);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.trail}, ${alpha})`;
        ctx.fill();
      }

      // Top Paddle (Bot) with Recoil & Flash
      const botY = PADDLE_MARGIN - g.botRecoil;
      ctx.save();
      const botGrad = ctx.createLinearGradient(g.botX, botY, g.botX + paddleWidth, botY);
      botGrad.addColorStop(0, g.botFlash > 0.2 ? '#ffffff' : '#fb7185');
      botGrad.addColorStop(0.5, g.botFlash > 0.2 ? '#ffe4e6' : '#f43f5e');
      botGrad.addColorStop(1, g.botFlash > 0.2 ? '#ffffff' : '#fb7185');
      ctx.shadowColor = g.botFlash > 0.2 ? 'rgba(255, 255, 255, 0.95)' : 'rgba(244, 63, 94, 0.8)';
      ctx.shadowBlur = 14 + g.botFlash * 10;
      ctx.fillStyle = botGrad;
      drawRoundedRect(ctx, g.botX, botY, paddleWidth, PADDLE_HEIGHT, 5);
      ctx.fill();
      ctx.restore();

      // Bottom Paddle (Player) with Recoil & Flash
      const playerY = height - PADDLE_MARGIN - PADDLE_HEIGHT + g.playerRecoil;
      ctx.save();
      const playerGrad = ctx.createLinearGradient(g.playerX, playerY, g.playerX + paddleWidth, playerY);
      playerGrad.addColorStop(0, g.playerFlash > 0.2 ? '#ffffff' : '#38bdf8');
      playerGrad.addColorStop(0.5, g.playerFlash > 0.2 ? '#e0f2fe' : '#0ea5e9');
      playerGrad.addColorStop(1, g.playerFlash > 0.2 ? '#ffffff' : '#818cf8');
      ctx.shadowColor = g.playerFlash > 0.2 ? 'rgba(255, 255, 255, 0.95)' : 'rgba(56, 189, 248, 0.85)';
      ctx.shadowBlur = 14 + g.playerFlash * 10;
      ctx.fillStyle = playerGrad;
      drawRoundedRect(ctx, g.playerX, playerY, paddleWidth, PADDLE_HEIGHT, 5);
      ctx.fill();
      ctx.restore();

      // Ball Core & Aura
      ctx.save();
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur = g.rallyCount >= 5 ? 22 : 15;
      ctx.fillStyle = palette.core;
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    };

    const registerRallyHit = () => {
      const g = gameRef.current;
      g.rallyCount += 1;
      setRally(g.rallyCount);

      if (g.rallyCount > bestRallyRef.current) {
        bestRallyRef.current = g.rallyCount;
        setBestRally(g.rallyCount);
        try {
          localStorage.setItem('pingpong_best_rally', String(g.rallyCount));
        } catch {
          // Ignore storage errors
        }
      }

      if (g.rallyCount === 5) {
        triggerCallout('5x RALLY BOOST ⚡', 'cyan');
      } else if (g.rallyCount === 10) {
        triggerCallout('10x OVERDRIVE 🔥', 'amber');
      }
    };

    const step = (timestamp) => {
      const g = gameRef.current;
      const rawDt = lastTimeRef.current ? timestamp - lastTimeRef.current : 16.667;
      const dtScale = Math.min(rawDt, 32) / 16.667;
      lastTimeRef.current = timestamp;

      // Ambient pulse always runs gently even when paused
      g.pulsePhase += 0.03 * dtScale;

      // Decay particles, shockwaves, flashes, recoil, shake
      g.shake *= Math.pow(0.84, dtScale);
      g.playerFlash = Math.max(0, g.playerFlash - 0.07 * dtScale);
      g.botFlash = Math.max(0, g.botFlash - 0.07 * dtScale);
      g.playerRecoil *= Math.pow(0.76, dtScale);
      g.botRecoil *= Math.pow(0.76, dtScale);

      for (let i = g.particles.length - 1; i >= 0; i--) {
        const p = g.particles[i];
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        p.vx *= Math.pow(0.95, dtScale);
        p.vy *= Math.pow(0.95, dtScale);
        p.life -= p.decay * dtScale;
        if (p.life <= 0) g.particles.splice(i, 1);
      }

      for (let i = g.shockwaves.length - 1; i >= 0; i--) {
        const sw = g.shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14 * dtScale + 0.8 * dtScale;
        sw.life -= 0.045 * dtScale;
        if (sw.life <= 0) g.shockwaves.splice(i, 1);
      }

      if (isActiveRef.current) {
        // Save trail
        const maxTrail = g.rallyCount >= 10 ? 16 : g.rallyCount >= 5 ? 12 : 9;
        g.trail.push({ x: g.ballX, y: g.ballY });
        while (g.trail.length > maxTrail) g.trail.shift();

        // Move ball
        g.ballX += g.vx * dtScale;
        g.ballY += g.vy * dtScale;

        // Left / Right wall bounce
        if (g.ballX - BALL_RADIUS <= 0) {
          g.ballX = BALL_RADIUS;
          g.vx = Math.abs(g.vx);
          spawnParticles(BALL_RADIUS, g.ballY, '#a78bfa', 8, 3.2);
          playTone(260, 0.045, 'sine', 0.05);
        } else if (g.ballX + BALL_RADIUS >= g.width) {
          g.ballX = g.width - BALL_RADIUS;
          g.vx = -Math.abs(g.vx);
          spawnParticles(g.width - BALL_RADIUS, g.ballY, '#a78bfa', 8, 3.2);
          playTone(260, 0.045, 'sine', 0.05);
        }

        // Bot AI Movement based on selected difficulty
        const diffCfg = DIFFICULTIES[difficultyRef.current];
        const targetX = predictBotTargetX(g);
        const botCenter = g.botX + g.paddleWidth / 2;
        const diff = targetX - botCenter;
        const maxBotSpeed = (g.vy < 0 ? diffCfg.botSpeed : diffCfg.idleSpeed) * dtScale;
        if (Math.abs(diff) > 1.5) {
          g.botX += Math.sign(diff) * Math.min(Math.abs(diff) * diffCfg.responsiveness * dtScale, maxBotSpeed);
        }
        g.botX = Math.max(0, Math.min(g.width - g.paddleWidth, g.botX));

        // Top Paddle (Bot) collision
        const botBottom = PADDLE_MARGIN + PADDLE_HEIGHT;
        if (
          g.vy < 0 &&
          g.ballY - BALL_RADIUS <= botBottom &&
          g.ballY + BALL_RADIUS >= PADDLE_MARGIN &&
          g.ballX + BALL_RADIUS >= g.botX &&
          g.ballX - BALL_RADIUS <= g.botX + g.paddleWidth
        ) {
          g.ballY = botBottom + BALL_RADIUS;
          const hitPos = (g.ballX - (g.botX + g.paddleWidth / 2)) / (g.paddleWidth / 2);
          g.speed = Math.min(g.maxSpeed, g.speed + 0.36);
          const bounceAngle = hitPos * (Math.PI / 3);
          g.vx = Math.sin(bounceAngle) * g.speed;
          g.vy = Math.abs(Math.cos(bounceAngle) * g.speed);
          g.botFlash = 1;
          g.botRecoil = 4.5;
          g.shake = Math.min(6, 2.2 + g.rallyCount * 0.25);
          g.aimOffset = (Math.random() * 2 - 1) * diffCfg.aimJitter;
          spawnParticles(g.ballX, botBottom, '#fb7185', 14, 4.4);
          spawnShockwave(g.ballX, botBottom, '#fb7185', 42);
          playTone(390 + Math.min(280, g.rallyCount * 22), 0.065, 'triangle', 0.075);
          registerRallyHit();
        }

        // Bottom Paddle (Player) collision
        const playerTop = g.height - PADDLE_MARGIN - PADDLE_HEIGHT;
        if (
          g.vy > 0 &&
          g.ballY + BALL_RADIUS >= playerTop &&
          g.ballY - BALL_RADIUS <= playerTop + PADDLE_HEIGHT &&
          g.ballX + BALL_RADIUS >= g.playerX &&
          g.ballX - BALL_RADIUS <= g.playerX + g.paddleWidth
        ) {
          g.ballY = playerTop - BALL_RADIUS;
          const hitPos = (g.ballX - (g.playerX + g.paddleWidth / 2)) / (g.paddleWidth / 2);
          g.speed = Math.min(g.maxSpeed, g.speed + 0.36);
          const bounceAngle = hitPos * (Math.PI / 3);
          g.vx = Math.sin(bounceAngle) * g.speed;
          g.vy = -Math.abs(Math.cos(bounceAngle) * g.speed);
          g.playerFlash = 1;
          g.playerRecoil = 4.5;
          g.shake = Math.min(6, 2.2 + g.rallyCount * 0.25);
          g.aimOffset = (Math.random() * 2 - 1) * diffCfg.aimJitter;
          spawnParticles(g.ballX, playerTop, '#38bdf8', 16, 4.8);
          spawnShockwave(g.ballX, playerTop, '#38bdf8', 46);
          playTone(480 + Math.min(320, g.rallyCount * 24), 0.07, 'triangle', 0.08);
          registerRallyHit();
        }

        // Scoring
        if (g.ballY < -BALL_RADIUS) {
          setScore((prev) => ({ ...prev, player: prev.player + 1 }));
          g.shake = 9;
          spawnParticles(g.ballX, 10, '#38bdf8', 28, 6.5);
          spawnShockwave(g.ballX, 10, '#38bdf8', 75);
          triggerCallout('YOU SCORED! 🔥', 'cyan');
          playTone(520, 0.16, 'triangle', 0.09, 880);
          resetBall(1);
        } else if (g.ballY > g.height + BALL_RADIUS) {
          setScore((prev) => ({ ...prev, bot: prev.bot + 1 }));
          g.shake = 9;
          spawnParticles(g.ballX, g.height - 10, '#fb7185', 28, 6.5);
          spawnShockwave(g.ballX, g.height - 10, '#fb7185', 75);
          triggerCallout('AI SCORED', 'rose');
          playTone(280, 0.18, 'sawtooth', 0.06, 140);
          resetBall(-1);
        }
      }

      draw();
      animationFrameRef.current = requestAnimationFrame(step);
    };

    animationFrameRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener('resize', updateSize);
      container.removeEventListener('touchstart', onNativeTouchStart);
      container.removeEventListener('touchmove', onNativeTouchMove);
      container.removeEventListener('touchend', onNativeTouchEnd);
      container.removeEventListener('touchcancel', onNativeTouchEnd);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (calloutTimerRef.current) clearTimeout(calloutTimerRef.current);
    };
  }, []);

  const handleMouseEnter = (e) => {
    if (isTouchActiveRef.current) return;
    isActiveRef.current = true;
    setIsActive(true);
    updatePlayerPaddle(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isTouchActiveRef.current) return;
    if (!isActiveRef.current) {
      isActiveRef.current = true;
      setIsActive(true);
    }
    updatePlayerPaddle(e.clientX);
  };

  const handleMouseLeave = () => {
    if (isTouchActiveRef.current) return;
    isActiveRef.current = false;
    setIsActive(false);
  };

  const borderGlowClass =
    rally >= 10
      ? 'from-amber-400/70 via-orange-500/70 to-rose-500/70 shadow-orange-500/25'
      : rally >= 5
      ? 'from-sky-400/70 via-purple-500/70 to-cyan-400/70 shadow-sky-500/25'
      : isActive
      ? 'from-purple-500/60 via-blue-500/60 to-purple-500/60 shadow-purple-500/20'
      : 'from-gray-700/70 via-gray-800/80 to-gray-700/70';

  const calloutToneClass =
    callout?.tone === 'cyan'
      ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
      : callout?.tone === 'rose'
      ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
      : callout?.tone === 'amber'
      ? 'bg-amber-500/25 border-amber-400/60 text-amber-200'
      : 'bg-purple-500/20 border-purple-400/50 text-purple-200';

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Animated Outer Frame */}
      <div
        className={`rounded-2xl p-[1.5px] bg-gradient-to-r shadow-2xl transition-all duration-500 ${borderGlowClass}`}
      >
        <div className="rounded-2xl bg-gray-950/90 backdrop-blur-md overflow-hidden">
          {/* Top Arcade HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 sm:px-5 py-2.5 bg-gray-900/85 border-b border-white/10">
            {/* Left: Title + Difficulty */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full transition-colors ${
                    isActive ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'
                  }`}
                />
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-purple-400 to-rose-400">
                  Cyber Pong
                </span>
              </div>

              <div className="flex items-center rounded-lg bg-gray-950/80 p-0.5 border border-white/10">
                {Object.entries(DIFFICULTIES).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDifficulty(key)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-all ${
                      difficulty === key
                        ? key === 'impossible'
                          ? 'bg-rose-500/25 text-rose-300 border border-rose-400/40'
                          : key === 'pro'
                          ? 'bg-purple-500/25 text-purple-200 border border-purple-400/40'
                          : 'bg-sky-500/25 text-sky-200 border border-sky-400/40'
                        : 'text-gray-400 hover:text-gray-200 border border-transparent'
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Rally + Score + Controls */}
            <div className="flex items-center gap-2 sm:gap-3 ml-auto">
              {/* Rally / Best */}
              <div className="hidden xs:flex sm:flex items-center gap-2 text-[11px] font-mono">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border transition-colors ${
                    rally >= 10
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                      : rally >= 5
                      ? 'bg-sky-500/20 border-sky-400/40 text-sky-300'
                      : 'bg-gray-800/80 border-white/10 text-gray-300'
                  }`}
                >
                  <FaFire className={`w-3 h-3 ${rally >= 5 ? 'text-amber-400' : 'text-gray-500'}`} />
                  <span>{rally}x</span>
                </span>
                <span
                  title="Best Rally"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-800/80 border border-white/10 text-gray-400"
                >
                  <FaTrophy className="w-3 h-3 text-yellow-400/80" />
                  <span>{bestRally}</span>
                </span>
              </div>

              {/* Scoreboard */}
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-gray-950/90 border border-white/10 text-xs font-mono">
                <span className="text-rose-400 font-bold">AI {score.bot}</span>
                <span className="text-gray-600">:</span>
                <span className="text-sky-400 font-bold">YOU {score.player}</span>
              </div>

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                aria-label={soundEnabled ? 'Mute game audio' : 'Unmute game audio'}
                title={soundEnabled ? 'Mute sound' : 'Enable sound'}
                className="p-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-700 border border-white/10 text-gray-300 hover:text-white transition-colors"
              >
                {soundEnabled ? <FaVolumeUp className="w-3.5 h-3.5 text-purple-300" /> : <FaVolumeMute className="w-3.5 h-3.5 text-gray-500" />}
              </button>

              {/* Reset Button */}
              <button
                type="button"
                onClick={handleResetGame}
                aria-label="Reset score"
                title="Reset match"
                className="p-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-700 border border-white/10 text-gray-300 hover:text-white transition-colors"
              >
                <FaRedo className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Interactive Canvas Arena */}
          <div
            ref={containerRef}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              touchAction: 'none',
              WebkitUserSelect: 'none',
              WebkitTouchCallout: 'none',
            }}
            className="relative w-full h-[310px] sm:h-[260px] overflow-hidden select-none touch-none overscroll-none cursor-crosshair bg-[radial-gradient(ellipse_at_center,rgba(88,28,135,0.16)_0%,rgba(3,7,18,0.96)_75%)]"
          >
            <canvas ref={canvasRef} className="block w-full h-full touch-none" />

            {/* Floating Event Callout (Goal / Rally Boost) */}
            {callout && (
              <div
                key={callout.id}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none z-20 animate-bounce"
              >
                <span
                  className={`px-4 py-1 rounded-full border backdrop-blur-md text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg ${calloutToneClass}`}
                >
                  {callout.text}
                </span>
              </div>
            )}

            {/* Pause / Hover-to-Play Overlay */}
            {!isActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 bg-gray-950/40 backdrop-blur-[1.5px] pointer-events-none transition-opacity duration-300">
                <span className="px-4 py-1.5 rounded-full bg-gray-900/90 border border-purple-400/35 shadow-lg shadow-purple-500/15 text-xs sm:text-sm text-gray-200 font-medium tracking-wide text-center">
                  <span className="hidden sm:inline">
                    Move mouse here to play · Leave to pause
                  </span>
                  <span className="sm:hidden">
                    Touch &amp; drag here to play
                  </span>
                </span>
                <span className="text-[11px] text-gray-400 font-mono">
                  Beat the {DIFFICULTIES[difficulty].label} AI · Hit 10x for Overdrive
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PingPongGame;
