import { useEffect, useRef } from 'react';

const LoadingScreen = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation loop
    const animate = () => {
      timeRef.current += 0.016; // ~60fps

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const baseRadius = Math.min(canvas.width, canvas.height) * 0.2;

      // Clear canvas with dark background
      ctx.fillStyle = 'oklch(0.12 0.02 280)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Pulsing animation parameters
      const pulseSpeed = 1.5;
      const pulseAmount = 0.15;
      const pulse = Math.sin(timeRef.current * pulseSpeed) * pulseAmount + 1;
      const currentRadius = baseRadius * pulse;

      // Rotation for light streaks
      const rotationSpeed = 0.3;
      const rotation = timeRef.current * rotationSpeed;

      // Draw multiple layered rings for depth
      const ringLayers = 8;
      for (let i = 0; i < ringLayers; i++) {
        const layerOffset = i * 0.05;
        const layerPulse = Math.sin(timeRef.current * pulseSpeed + layerOffset * Math.PI * 2) * pulseAmount + 1;
        const layerRadius = baseRadius * layerPulse;
        const layerThickness = 40 - i * 3;
        const layerOpacity = 0.15 - i * 0.015;

        // Outer glow ring
        const glowGradient = ctx.createRadialGradient(
          centerX, centerY, layerRadius - layerThickness,
          centerX, centerY, layerRadius + layerThickness
        );
        glowGradient.addColorStop(0, `oklch(0.65 0.25 290 / 0)`);
        glowGradient.addColorStop(0.3, `oklch(0.70 0.28 285 / ${layerOpacity * 0.8})`);
        glowGradient.addColorStop(0.5, `oklch(0.75 0.30 280 / ${layerOpacity})`);
        glowGradient.addColorStop(0.7, `oklch(0.70 0.28 285 / ${layerOpacity * 0.8})`);
        glowGradient.addColorStop(1, `oklch(0.65 0.25 290 / 0)`);

        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, layerRadius + layerThickness, 0, Math.PI * 2);
        ctx.arc(centerX, centerY, layerRadius - layerThickness, 0, Math.PI * 2, true);
        ctx.fill();
      }

      // Main energy ring with intense glow
      const mainGradient = ctx.createRadialGradient(
        centerX, centerY, currentRadius - 30,
        centerX, centerY, currentRadius + 30
      );
      mainGradient.addColorStop(0, 'oklch(0.65 0.25 290 / 0)');
      mainGradient.addColorStop(0.2, 'oklch(0.75 0.30 285 / 0.3)');
      mainGradient.addColorStop(0.5, 'oklch(0.80 0.32 280 / 0.6)');
      mainGradient.addColorStop(0.8, 'oklch(0.75 0.30 285 / 0.3)');
      mainGradient.addColorStop(1, 'oklch(0.65 0.25 290 / 0)');

      ctx.shadowBlur = 40;
      ctx.shadowColor = 'oklch(0.75 0.30 280 / 0.8)';
      ctx.fillStyle = mainGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, currentRadius + 30, 0, Math.PI * 2);
      ctx.arc(centerX, centerY, currentRadius - 30, 0, Math.PI * 2, true);
      ctx.fill();

      // Rotating light streaks (lens flare effect)
      const streakCount = 6;
      for (let i = 0; i < streakCount; i++) {
        const angle = rotation + (i / streakCount) * Math.PI * 2;
        const streakLength = currentRadius * 0.8;
        const streakWidth = 3;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle);

        const streakGradient = ctx.createLinearGradient(0, 0, streakLength, 0);
        streakGradient.addColorStop(0, 'oklch(0.85 0.32 280 / 0.6)');
        streakGradient.addColorStop(0.3, 'oklch(0.80 0.30 285 / 0.4)');
        streakGradient.addColorStop(0.6, 'oklch(0.75 0.28 290 / 0.2)');
        streakGradient.addColorStop(1, 'oklch(0.70 0.25 295 / 0)');

        ctx.shadowBlur = 20;
        ctx.shadowColor = 'oklch(0.80 0.30 280 / 0.6)';
        ctx.fillStyle = streakGradient;
        ctx.fillRect(0, -streakWidth / 2, streakLength, streakWidth);

        ctx.restore();
      }

      // Wave-like light patterns around the ring
      const waveCount = 24;
      for (let i = 0; i < waveCount; i++) {
        const waveAngle = (i / waveCount) * Math.PI * 2;
        const wavePhase = timeRef.current * 2 + i * 0.3;
        const waveIntensity = (Math.sin(wavePhase) + 1) / 2;
        const waveRadius = currentRadius + Math.sin(wavePhase) * 15;

        const waveX = centerX + Math.cos(waveAngle) * waveRadius;
        const waveY = centerY + Math.sin(waveAngle) * waveRadius;

        const waveGradient = ctx.createRadialGradient(waveX, waveY, 0, waveX, waveY, 20);
        waveGradient.addColorStop(0, `oklch(0.85 0.32 280 / ${waveIntensity * 0.6})`);
        waveGradient.addColorStop(0.5, `oklch(0.80 0.30 285 / ${waveIntensity * 0.3})`);
        waveGradient.addColorStop(1, 'oklch(0.75 0.28 290 / 0)');

        ctx.shadowBlur = 15;
        ctx.shadowColor = `oklch(0.80 0.30 280 / ${waveIntensity * 0.5})`;
        ctx.fillStyle = waveGradient;
        ctx.beginPath();
        ctx.arc(waveX, waveY, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Central bright core
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 40);
      coreGradient.addColorStop(0, 'oklch(0.90 0.30 280 / 0.8)');
      coreGradient.addColorStop(0.5, 'oklch(0.80 0.28 285 / 0.4)');
      coreGradient.addColorStop(1, 'oklch(0.70 0.25 290 / 0)');

      ctx.shadowBlur = 50;
      ctx.shadowColor = 'oklch(0.85 0.30 280 / 1)';
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
      ctx.fill();

      // Reset shadow
      ctx.shadowBlur = 0;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[oklch(0.12_0.02_280)] via-[oklch(0.15_0.03_285)] to-[oklch(0.10_0.02_290)] flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      <noscript>
        <div className="relative z-10 text-center">
          <p className="text-2xl font-semibold text-purple-300">Loading…</p>
        </div>
      </noscript>
      <div className="relative z-10 text-center pointer-events-none">
        <h2 
          className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-200 to-purple-300 animate-pulse"
          style={{ 
            textShadow: '0 0 30px oklch(0.75 0.30 280 / 0.6), 0 0 60px oklch(0.70 0.28 285 / 0.4)' 
          }}
        >
          Loading
        </h2>
      </div>
    </div>
  );
};

export default LoadingScreen;
