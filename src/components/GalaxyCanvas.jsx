import { useEffect, useRef } from 'react';

export default function GalaxyCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;
        let scrollY = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('scroll', () => { scrollY = window.scrollY; });

        // Stars
        const STAR_COUNT = 280;
        const stars = Array.from({ length: STAR_COUNT }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: Math.random() * 2 + 0.3,
            speed: Math.random() * 0.0004 + 0.0001,
            twinkleOffset: Math.random() * Math.PI * 2,
            color: ['#ffffff', '#ffe6ff', '#d4eaff', '#fffacd'][Math.floor(Math.random() * 4)],
            depth: Math.random() * 0.8 + 0.2,
        }));

        // Nebula blobs
        const nebulas = [
            { x: 0.2, y: 0.3, r: 250, c: 'rgba(100,0,200,0.18)' },
            { x: 0.75, y: 0.15, r: 200, c: 'rgba(0,80,200,0.15)' },
            { x: 0.55, y: 0.7, r: 180, c: 'rgba(200,0,100,0.12)' },
            { x: 0.1, y: 0.8, r: 150, c: 'rgba(0,200,180,0.1)' },
            { x: 0.9, y: 0.55, r: 170, c: 'rgba(160,0,255,0.13)' },
        ];

        // Floating objects (emoji-like little shapes)
        const floaters = Array.from({ length: 18 }, (_, i) => ({
            x: Math.random() * 0.95 + 0.025,
            y: Math.random(),
            vy: (Math.random() - 0.5) * 0.0002,
            vx: (Math.random() - 0.5) * 0.0001,
            size: Math.random() * 24 + 14,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.01,
            type: i % 6,
            color: ['#FFE600', '#FF3C9A', '#00D4FF', '#FF4132', '#B2F764', '#FF9D00'][i % 6],
        }));

        let t = 0;

        const drawFloater = (ctx, f, w, h) => {
            ctx.save();
            ctx.translate(f.x * w, f.y * h);
            ctx.rotate(f.rot);
            ctx.fillStyle = f.color;
            ctx.strokeStyle = f.color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.55;
            const s = f.size;
            if (f.type === 0) {
                // House
                ctx.beginPath();
                ctx.moveTo(0, -s / 2); ctx.lineTo(s / 2, 0); ctx.lineTo(-s / 2, 0); ctx.closePath(); ctx.fill();
                ctx.fillRect(-s / 3, 0, s * 0.67, s / 2);
            } else if (f.type === 1) {
                // Star
                const pts = 5;
                ctx.beginPath();
                for (let i = 0; i < pts * 2; i++) {
                    const r2 = i % 2 === 0 ? s / 2 : s / 4;
                    const a = (i * Math.PI) / pts - Math.PI / 2;
                    i === 0 ? ctx.moveTo(Math.cos(a) * r2, Math.sin(a) * r2) : ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
                }
                ctx.closePath(); ctx.fill();
            } else if (f.type === 2) {
                // Circle (laddu)
                ctx.beginPath(); ctx.arc(0, 0, s / 2, 0, Math.PI * 2); ctx.fill();
            } else if (f.type === 3) {
                // Diamond toy
                ctx.beginPath();
                ctx.moveTo(0, -s / 2); ctx.lineTo(s / 2, 0); ctx.lineTo(0, s / 2); ctx.lineTo(-s / 2, 0);
                ctx.closePath(); ctx.fill();
            } else if (f.type === 4) {
                // Speech bubble
                ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s * 0.7, 8); ctx.fill();
                ctx.beginPath(); ctx.moveTo(-s / 4, s * 0.2); ctx.lineTo(-s / 2, s / 2); ctx.lineTo(0, s * 0.2); ctx.closePath(); ctx.fill();
            } else {
                // Cloud puff
                ctx.beginPath(); ctx.arc(-s / 4, 0, s / 3, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(s / 4, 0, s / 3, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(0, -s / 5, s / 2.5, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
        };

        const draw = () => {
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            t += 0.005;

            // Nebula blobs
            nebulas.forEach(n => {
                const grad = ctx.createRadialGradient(n.x * w, n.y * h, 0, n.x * w, n.y * h, n.r + Math.sin(t) * 20);
                grad.addColorStop(0, n.c);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.arc(n.x * w, n.y * h, n.r + Math.sin(t) * 20, 0, Math.PI * 2); ctx.fill();
            });

            // Pastel cloud wisps
            ctx.globalAlpha = 0.07;
            [0.2, 0.6, 0.85].forEach((cx, i) => {
                const cy = 0.1 + i * 0.3 + Math.sin(t * 0.3 + i) * 0.05;
                const grad = ctx.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, 180);
                grad.addColorStop(0, '#ffccee');
                grad.addColorStop(0.5, '#cce5ff');
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.ellipse(cx * w, cy * h, 220 + Math.sin(t) * 20, 80, 0, 0, Math.PI * 2); ctx.fill();
            });
            ctx.globalAlpha = 1;

            // Stars with parallax
            stars.forEach(s => {
                const parallaxOffset = (scrollY * s.depth * 0.08) % h;
                const yy = (s.y * h + parallaxOffset) % h;
                const xx = s.x * w;
                const twinkle = 0.5 + 0.5 * Math.sin(t * 3 + s.twinkleOffset);
                ctx.globalAlpha = 0.3 + 0.7 * twinkle;
                ctx.fillStyle = s.color;
                ctx.beginPath();
                ctx.arc(xx, yy, s.r * (0.8 + 0.2 * twinkle), 0, Math.PI * 2);
                ctx.fill();
            });

            // Glowing star occasional large ones
            ctx.globalAlpha = 0.7;
            [{ x: 0.15, y: 0.08 }, { x: 0.82, y: 0.22 }, { x: 0.45, y: 0.55 }, { x: 0.7, y: 0.78 }].forEach((s, i) => {
                const glow = ctx.createRadialGradient(s.x * w, s.y * h, 0, s.x * w, s.y * h, 20 + Math.sin(t * 2 + i) * 5);
                glow.addColorStop(0, 'rgba(255,255,255,0.9)');
                glow.addColorStop(0.3, 'rgba(180,220,255,0.4)');
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath(); ctx.arc(s.x * w, s.y * h, 20, 0, Math.PI * 2); ctx.fill();
            });
            ctx.globalAlpha = 1;

            // Floating objects
            floaters.forEach(f => {
                f.y += f.vy;
                f.x += f.vx;
                f.rot += f.rotSpeed;
                if (f.y < -0.05) f.y = 1.05;
                if (f.y > 1.05) f.y = -0.05;
                if (f.x < -0.05) f.x = 1.05;
                if (f.x > 1.05) f.x = -0.05;
                drawFloater(ctx, f, w, h);
            });

            animId = requestAnimationFrame(draw);
        };

        draw();
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            id="galaxy-canvas"
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1, pointerEvents: 'none' }}
        />
    );
}
