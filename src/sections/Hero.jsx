import { useEffect, useRef, useState } from 'react';

// Shinchan SVG character (cartoon style)
function ShinchanSVG() {
    return (
        <svg width="220" height="280" viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="110" cy="200" rx="52" ry="58" fill="#FFD700" stroke="#FF4132" strokeWidth="3" />
            {/* Shirt */}
            <ellipse cx="110" cy="210" rx="45" ry="45" fill="#FF4132" />
            {/* Head */}
            <ellipse cx="110" cy="105" rx="58" ry="62" fill="#FFDBA0" stroke="#331a00" strokeWidth="2.5" />
            {/* Hair top */}
            <ellipse cx="110" cy="52" rx="52" ry="25" fill="#2C1A00" />
            <ellipse cx="70" cy="65" rx="18" ry="20" fill="#2C1A00" />
            <ellipse cx="150" cy="65" rx="18" ry="20" fill="#2C1A00" />
            {/* Eyes */}
            <ellipse cx="90" cy="105" rx="13" ry="15" fill="white" stroke="#2C1A00" strokeWidth="2" />
            <ellipse cx="130" cy="105" rx="13" ry="15" fill="white" stroke="#2C1A00" strokeWidth="2" />
            <ellipse cx="91" cy="108" rx="7" ry="8" fill="#2C1A00" />
            <ellipse cx="131" cy="108" rx="7" ry="8" fill="#2C1A00" />
            <circle cx="94" cy="105" r="2.5" fill="white" />
            <circle cx="134" cy="105" r="2.5" fill="white" />
            {/* Eyebrows */}
            <path d="M78 93 Q90 86 102 93" stroke="#2C1A00" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M118 93 Q130 86 142 93" stroke="#2C1A00" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Cheeks */}
            <ellipse cx="76" cy="118" rx="10" ry="6" fill="#FFAAAA" opacity="0.6" />
            <ellipse cx="144" cy="118" rx="10" ry="6" fill="#FFAAAA" opacity="0.6" />
            {/* Nose */}
            <ellipse cx="110" cy="115" rx="6" ry="4" fill="#FFBAAA" />
            {/* Mouth */}
            <path d="M95 130 Q110 143 125 130" stroke="#2C1A00" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Ears */}
            <ellipse cx="50" cy="110" rx="12" ry="14" fill="#FFDBA0" stroke="#331a00" strokeWidth="2" />
            <ellipse cx="170" cy="110" rx="12" ry="14" fill="#FFDBA0" stroke="#331a00" strokeWidth="2" />
            {/* Arms */}
            <ellipse cx="58" cy="195" rx="14" ry="38" fill="#FFDBA0" stroke="#331a00" strokeWidth="2" transform="rotate(-10 58 195)" />
            <ellipse cx="162" cy="195" rx="14" ry="38" fill="#FFDBA0" stroke="#331a00" strokeWidth="2" transform="rotate(10 162 195)" />
            {/* Pants */}
            <ellipse cx="95" cy="257" rx="22" ry="15" fill="#222288" />
            <ellipse cx="125" cy="257" rx="22" ry="15" fill="#222288" />
            {/* Shoes */}
            <ellipse cx="90" cy="270" rx="18" ry="8" fill="#331a00" />
            <ellipse cx="130" cy="270" rx="18" ry="8" fill="#331a00" />
            {/* Star sparkles around */}
            <text x="10" y="80" fontSize="22" fill="#FFE600">✦</text>
            <text x="185" y="60" fontSize="16" fill="#FF3C9A">★</text>
            <text x="170" y="200" fontSize="18" fill="#00D4FF">✦</text>
            <text x="15" y="220" fontSize="14" fill="#B2F764">★</text>
        </svg>
    );
}

// Mini floating objects around hero
function FloatingOrb({ style, emoji, color }) {
    return (
        <div className="absolute animate-drift" style={style}>
            <div style={{
                fontSize: '2rem',
                filter: `drop-shadow(0 0 10px ${color})`,
                userSelect: 'none',
            }}>{emoji}</div>
        </div>
    );
}

export default function Hero({ onEnter }) {
    const titleRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        // GSAP-like letter animation via CSS classes
        const el = titleRef.current;
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        setTimeout(() => {
            el.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300);
    }, []);

    const orbs = [
        { top: '12%', left: '6%', animDelay: '0s' },
        { top: '20%', right: '8%', animDelay: '1.2s' },
        { top: '65%', left: '4%', animDelay: '0.7s' },
        { top: '70%', right: '5%', animDelay: '1.8s' },
        { top: '40%', left: '2%', animDelay: '0.3s' },
        { top: '50%', right: '3%', animDelay: '2.2s' },
    ];
    const emojiList = ['🍡', '🏠', '⭐', '🎈', '🌸', '🎭'];
    const colors = ['#FFE600', '#FF3C9A', '#00D4FF', '#FF4132', '#B2F764', '#FF9D00'];

    return (
        <div className="section-wrapper" style={{ minHeight: '100vh', position: 'relative' }}>
            {/* Light beam */}
            <div className="light-beam" />

            {/* Floating emoji orbs */}
            {orbs.map((pos, i) => (
                <FloatingOrb
                    key={i}
                    style={{ position: 'absolute', ...pos, animationDelay: pos.animDelay, zIndex: 3 }}
                    emoji={emojiList[i]}
                    color={colors[i]}
                />
            ))}

            {/* Ring of spinning elements */}
            <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: '700px', height: '700px',
                transform: 'translate(-50%,-50%)',
                animation: 'spinSlow 30s linear infinite',
                opacity: 0.18,
                zIndex: 3,
                pointerEvents: 'none',
            }}>
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        width: '20px', height: '20px',
                        borderRadius: '50%',
                        background: colors[i % 6],
                        top: `${50 + 47 * Math.sin((i / 12) * Math.PI * 2)}%`,
                        left: `${50 + 47 * Math.cos((i / 12) * Math.PI * 2)}%`,
                        boxShadow: `0 0 15px ${colors[i % 6]}`,
                    }} />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center gap-8 text-center px-4">
                {/* Shinchan upside-down */}
                <div className="shinchan-char" style={{ transform: 'rotate(180deg)', marginBottom: '-1rem' }}>
                    <ShinchanSVG />
                </div>

                {/* Title */}
                <div ref={titleRef}>
                    <h1 className="hero-title" style={{ maxWidth: '900px' }}>
                        Welcome to Shinchan's<br />Anti-Gravity World
                    </h1>
                    <p style={{
                        fontFamily: 'Nunito, sans-serif',
                        fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                        color: '#ccc',
                        marginTop: '1rem',
                        maxWidth: '600px',
                        margin: '1rem auto 0',
                    }}>
                        Where gravity is reversed, toys float freely,<br />
                        and Shin-chan's adventures defy the laws of physics 🚀
                    </p>
                </div>

                {/* CTA Button */}
                <button
                    className="cta-btn"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onClick={onEnter}
                    style={{
                        transform: hovered ? 'scale(1.12)' : 'scale(1)',
                        marginTop: '1rem',
                    }}
                >
                    🚀 Enter the Universe
                </button>

                {/* Scroll hint */}
                <div style={{ marginTop: '1rem', opacity: 0.5, animation: 'floatY 2s ease-in-out infinite' }}>
                    <div style={{ fontSize: '0.85rem', letterSpacing: '0.15em', color: '#aaa' }}>SCROLL TO EXPLORE</div>
                    <div style={{ fontSize: '1.5rem', color: '#FFE600' }}>↓</div>
                </div>
            </div>
        </div>
    );
}
