import React, { useEffect, useRef, useState } from 'react';

const PADDLE_HEIGHT = 8;
const PADDLE_MARGIN = 16;
const BALL_RADIUS = 6;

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

  const [isActive, setIsActive] = useState(false);
  const [score, setScore] = useState({ player: 0, bot: 0 });

  const gameRef = useRef({
    width: 960,
    height: 220,
    paddleWidth: 110,
    baseSpeed: 5.4,
    maxSpeed: 11.5,
    playerX: 425,
    botX: 425,
    ballX: 480,
    ballY: 110,
    vx: 3.4,
    vy: 4.2,
    speed: 5.4,
    trail: [],
    initialized: false,
  });

  const resetBall = (direction = 1) => {
    const g = gameRef.current;
    g.ballX = g.width / 2;
    g.ballY = g.height / 2;
    g.speed = g.baseSpeed;
    const angle = Math.random() * 0.8 - 0.4; // -0.4 to +0.4 rad
    g.vx = Math.sin(angle) * g.speed;
    g.vy = Math.cos(angle) * g.speed * direction;
    g.trail = [];
  };

  // Predicts where the ball will reach the top paddle (including left/right wall bounces)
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
    return minX + relative;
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
      const height = Math.floor(rect.height) || (isMobile ? 280 : 220);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = gameRef.current;
      g.width = width;
      g.height = height;
      g.paddleWidth = isMobile
        ? Math.min(96, Math.max(72, Math.floor(width * 0.25)))
        : 110;
      g.baseSpeed = isMobile ? 4.6 : 5.4;
      g.maxSpeed = isMobile ? 9.5 : 11.5;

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

    // Non-passive touch listeners so mobile browsers do NOT scroll the page while playing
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
        // Keep touch guard briefly so synthetic mouse events don't re-trigger play
        setTimeout(() => {
          isTouchActiveRef.current = false;
        }, 300);
      }
    };

    container.addEventListener('touchstart', onNativeTouchStart, { passive: false });
    container.addEventListener('touchmove', onNativeTouchMove, { passive: false });
    container.addEventListener('touchend', onNativeTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onNativeTouchEnd, { passive: true });

    const draw = () => {
      const g = gameRef.current;
      const { width, height, paddleWidth } = g;

      ctx.clearRect(0, 0, width, height);

      // Subtle center dashed line
      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(16, height / 2);
      ctx.lineTo(width - 16, height / 2);
      ctx.stroke();
      ctx.restore();

      // Ball trail
      for (let i = 0; i < g.trail.length; i++) {
        const pt = g.trail[i];
        const alpha = ((i + 1) / g.trail.length) * 0.3;
        const radius = BALL_RADIUS * (0.4 + 0.5 * ((i + 1) / g.trail.length));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${alpha})`;
        ctx.fill();
      }

      // Top Paddle (Bot)
      ctx.save();
      ctx.shadowColor = 'rgba(244, 63, 94, 0.65)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fb7185';
      drawRoundedRect(ctx, g.botX, PADDLE_MARGIN, paddleWidth, PADDLE_HEIGHT, 4);
      ctx.fill();
      ctx.restore();

      // Bottom Paddle (Player)
      ctx.save();
      ctx.shadowColor = 'rgba(56, 189, 248, 0.7)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#38bdf8';
      drawRoundedRect(
        ctx,
        g.playerX,
        height - PADDLE_MARGIN - PADDLE_HEIGHT,
        paddleWidth,
        PADDLE_HEIGHT,
        4
      );
      ctx.fill();
      ctx.restore();

      // Ball
      ctx.save();
      ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const step = (timestamp) => {
      const g = gameRef.current;

      if (isActiveRef.current) {
        // Normalize frame delta to 60fps so 120Hz mobile screens run at the same speed
        const rawDt = lastTimeRef.current ? timestamp - lastTimeRef.current : 16.667;
        const dtScale = Math.min(rawDt, 32) / 16.667;
        lastTimeRef.current = timestamp;

        // Save trail
        g.trail.push({ x: g.ballX, y: g.ballY });
        if (g.trail.length > 8) g.trail.shift();

        // Move ball
        g.ballX += g.vx * dtScale;
        g.ballY += g.vy * dtScale;

        // Left / Right wall bounce
        if (g.ballX - BALL_RADIUS <= 0) {
          g.ballX = BALL_RADIUS;
          g.vx = Math.abs(g.vx);
        } else if (g.ballX + BALL_RADIUS >= g.width) {
          g.ballX = g.width - BALL_RADIUS;
          g.vx = -Math.abs(g.vx);
        }

        // Tough Bot AI movement
        const targetX = predictBotTargetX(g);
        const botCenter = g.botX + g.paddleWidth / 2;
        const diff = targetX - botCenter;
        const maxBotSpeed = (g.vy < 0 ? 11.2 : 5.5) * dtScale;
        if (Math.abs(diff) > 1.5) {
          g.botX += Math.sign(diff) * Math.min(Math.abs(diff) * 0.38 * dtScale, maxBotSpeed);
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
          g.speed = Math.min(g.maxSpeed, g.speed + 0.35);
          const bounceAngle = hitPos * (Math.PI / 3);
          g.vx = Math.sin(bounceAngle) * g.speed;
          g.vy = Math.abs(Math.cos(bounceAngle) * g.speed);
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
          g.speed = Math.min(g.maxSpeed, g.speed + 0.35);
          const bounceAngle = hitPos * (Math.PI / 3);
          g.vx = Math.sin(bounceAngle) * g.speed;
          g.vy = -Math.abs(Math.cos(bounceAngle) * g.speed);
        }

        // Scoring
        if (g.ballY < -BALL_RADIUS) {
          setScore((prev) => ({ ...prev, player: prev.player + 1 }));
          resetBall(1);
        } else if (g.ballY > g.height + BALL_RADIUS) {
          setScore((prev) => ({ ...prev, bot: prev.bot + 1 }));
          resetBall(-1);
        }
      } else {
        lastTimeRef.current = null;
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
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (e) => {
    if (isTouchActiveRef.current) return;
    isActiveRef.current = true;
    lastTimeRef.current = null;
    setIsActive(true);
    updatePlayerPaddle(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isTouchActiveRef.current) return;
    if (!isActiveRef.current) {
      isActiveRef.current = true;
      lastTimeRef.current = null;
      setIsActive(true);
    }
    updatePlayerPaddle(e.clientX);
  };

  const handleMouseLeave = () => {
    if (isTouchActiveRef.current) return;
    isActiveRef.current = false;
    setIsActive(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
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
        className={`relative w-full h-[290px] sm:h-[220px] rounded-xl overflow-hidden bg-gray-950/70 border transition-colors duration-300 select-none touch-none overscroll-none cursor-crosshair ${
          isActive
            ? 'border-purple-500/60 shadow-lg shadow-purple-500/15'
            : 'border-gray-700/80'
        }`}
      >
        <canvas ref={canvasRef} className="block w-full h-full touch-none" />

        {/* Sağ Üst Köşe Skor Tablosu */}
        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3 py-1 rounded-lg bg-gray-900/80 border border-white/10 backdrop-blur-sm text-[11px] sm:text-xs font-mono pointer-events-none">
          <span className="text-rose-400 font-semibold">AI {score.bot}</span>
          <span className="text-gray-500">:</span>
          <span className="text-sky-400 font-semibold">YOU {score.player}</span>
        </div>

        {/* Oyun Duraklatıldığında Gösterilen Hafif Bilgi */}
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center px-4 bg-gray-950/35 backdrop-blur-[1px] pointer-events-none transition-opacity duration-300">
            <span className="px-4 py-1.5 rounded-full bg-gray-900/85 border border-white/10 text-xs sm:text-sm text-gray-300 tracking-wide text-center">
              <span className="hidden sm:inline">
                To play, move the mouse over the area
              </span>
              <span className="sm:hidden">
                Touch &amp; drag here to play
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PingPongGame;
