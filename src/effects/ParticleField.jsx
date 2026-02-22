import { useEffect, useRef } from 'react';

export default function ParticleField() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;
        let mx = window.innerWidth / 2, my = window.innerHeight / 2;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const onMove = (e) => {
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            mx = clientX; my = clientY;
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('touchmove', onMove, { passive: true });

        const PARTICLE_COUNT = 80;
        const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 3 + 1,
            color: ['#FFE600', '#FF3C9A', '#00D4FF', '#B2F764', '#FF4132'][Math.floor(Math.random() * 5)],
            alpha: Math.random() * 0.6 + 0.2,
            trailX: [],
            trailY: [],
        }));

        const draw = () => {
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            particles.forEach(p => {
                // Attract toward cursor
                const dx = mx - p.x, dy = my - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 160) {
                    p.vx += (dx / dist) * 0.06;
                    p.vy += (dy / dist) * 0.06;
                }
                // Repel if too close
                if (dist < 50) {
                    p.vx -= (dx / dist) * 0.12;
                    p.vy -= (dy / dist) * 0.12;
                }
                // Drag
                p.vx *= 0.97;
                p.vy *= 0.97;
                p.x += p.vx;
                p.y += p.vy;
                // Wrap
                if (p.x < 0) p.x = w;
                if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h;
                if (p.y > h) p.y = 0;

                // Save trail
                p.trailX.push(p.x); p.trailY.push(p.y);
                if (p.trailX.length > 12) { p.trailX.shift(); p.trailY.shift(); }

                // Draw trail
                if (p.trailX.length > 1) {
                    ctx.beginPath();
                    ctx.moveTo(p.trailX[0], p.trailY[0]);
                    for (let i = 1; i < p.trailX.length; i++) {
                        ctx.lineTo(p.trailX[i], p.trailY[i]);
                    }
                    ctx.strokeStyle = p.color;
                    ctx.lineWidth = p.r * 0.6;
                    ctx.globalAlpha = p.alpha * 0.35;
                    ctx.stroke();
                }

                // Draw particle
                ctx.globalAlpha = p.alpha;
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.5);
                grad.addColorStop(0, p.color);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.globalAlpha = 1;
            animId = requestAnimationFrame(draw);
        };

        draw();
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('touchmove', onMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            id="particle-canvas"
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 2, pointerEvents: 'none' }}
        />
    );
}
