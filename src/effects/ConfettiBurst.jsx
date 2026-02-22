import { useEffect, useState, useRef } from 'react';

const COLORS = ['#FFE600', '#FF3C9A', '#00D4FF', '#FF4132', '#B2F764', '#FF9D00', '#8B00FF'];

export default function ConfettiBurst({ trigger }) {
    const [pieces, setPieces] = useState([]);
    const prevTrigger = useRef(trigger);

    useEffect(() => {
        if (trigger === prevTrigger.current) return;
        prevTrigger.current = trigger;

        const newPieces = Array.from({ length: 60 }, (_, i) => ({
            id: Date.now() + i,
            x: Math.random() * 100,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            size: Math.random() * 10 + 6,
            dur: Math.random() * 2 + 2.5,
            delay: Math.random() * 1,
            shape: Math.random() > 0.5 ? 'circle' : 'square',
        }));
        setPieces(newPieces);
        const t = setTimeout(() => setPieces([]), 4500);
        return () => clearTimeout(t);
    }, [trigger]);

    return (
        <div style={{ pointerEvents: 'none', position: 'fixed', inset: 0, zIndex: 500, overflow: 'hidden' }}>
            {pieces.map(p => (
                <div
                    key={p.id}
                    style={{
                        position: 'absolute',
                        left: `${p.x}%`,
                        top: '-20px',
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: p.color,
                        borderRadius: p.shape === 'circle' ? '50%' : '3px',
                        boxShadow: `0 0 6px ${p.color}`,
                        animation: `confettiFall ${p.dur}s ease-in forwards`,
                        animationDelay: `${p.delay}s`,
                    }}
                />
            ))}
        </div>
    );
}
