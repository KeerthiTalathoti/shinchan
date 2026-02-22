import { useRef, useState } from 'react';

const CHARACTERS = [
    {
        id: 1,
        name: 'Shinnosuke Nohara',
        alias: 'Shinchan',
        emoji: '👦',
        color: '#FFE600',
        bg: 'linear-gradient(135deg, #FFE60022, #FF41320f)',
        bio: 'The mischievous 5-year-old protagonist of Kasukabe, Saitama. Known for his Action Mask obsession, Elephant dance, and unique way of driving everyone crazy — yet melting every heart.',
        traits: ['Cheeky', 'Brave', 'Loving', 'Action Mask Fan'],
        age: '5 years',
        catchphrase: '"Ora Kasukabe no Shinchan da zo!" 🐘',
    },
    {
        id: 2,
        name: 'Himawari Nohara',
        alias: 'Hima-chan',
        emoji: '👶',
        color: '#FF3C9A',
        bg: 'linear-gradient(135deg, #FF3C9A22, #8B00FF0f)',
        bio: "Shin-chan's adorable baby sister. Don't let her cuteness fool you — she's attracted to diamonds and handsome boys from birth, showing Nohara genes run strong.",
        traits: ['Adorable', 'Sneaky', 'Fashionable', 'Gem-obsessed'],
        age: '1 year',
        catchphrase: '"Ma-ma! Pa-pa! ✨ [reaches for diamonds]"',
    },
    {
        id: 3,
        name: 'Misae Nohara',
        alias: 'Mom',
        emoji: '👩',
        color: '#B2F764',
        bg: 'linear-gradient(135deg, #B2F76422, #00D4FF0f)',
        bio: "The energetic and fiercely determined mother of the Nohara household. She juggles housework, chaperoning Shin-chan's disasters, and her own dreams with unmatched spirit.",
        traits: ['Strong-willed', 'Caring', 'Caffeinated', 'Bargain Hunter'],
        age: '29 years',
        catchphrase: '"SHINNOSUKE! Get inside RIGHT NOW!" 🔥',
    },
    {
        id: 4,
        name: 'Hiroshi Nohara',
        alias: 'Dad',
        emoji: '👨',
        color: '#00D4FF',
        bg: 'linear-gradient(135deg, #00D4FF22, #1A05330f)',
        bio: 'Hardworking salary-man and gentle father of the family. His life alternates between office stress, Misae\'s wrath, and those precious fleeting moments of beer and TV bliss.',
        traits: ['Hard-working', 'Gentle', 'Beer Lover', 'Beer Lover'],
        age: '35 years',
        catchphrase: '"A cold beer after work... this is paradise!" 🍺',
    },
];

function CharCard({ char }) {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
    const [hovered, setHovered] = useState(false);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -20;
        const ry = ((x / rect.width) - 0.5) * 20;
        setTilt({ rx, ry });
    };

    const handleLeave = () => {
        setTilt({ rx: 0, ry: 0 });
        setHovered(false);
    };

    return (
        <div
            ref={cardRef}
            className="char-card animate-float"
            style={{
                '--delay': `${char.id * 0.5}s`,
                animationDelay: `${char.id * 0.5}s`,
                width: '260px',
                background: char.bg,
                border: `2px solid ${char.color}`,
                borderRadius: '20px',
                padding: '2rem 1.5rem',
                backdropFilter: 'blur(12px)',
                boxShadow: hovered
                    ? `0 0 50px ${char.color}88, 0 0 100px ${char.color}33`
                    : `0 0 20px ${char.color}44`,
                transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${hovered ? 'scale(1.04)' : 'scale(1)'}`,
                transition: 'box-shadow 0.3s ease, transform 0.1s linear',
                cursor: 'pointer',
                textAlign: 'center',
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={handleLeave}
        >
            {/* Character avatar */}
            <div style={{
                width: '100px', height: '100px',
                borderRadius: '50%',
                margin: '0 auto 1.25rem',
                background: `radial-gradient(circle at 35% 35%, ${char.color}55 0%, ${char.color}11 100%)`,
                border: `3px solid ${char.color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '3.5rem',
                boxShadow: `0 0 25px ${char.color}66, inset 0 0 20px ${char.color}22`,
                animation: `glowPulse 2.5s ease-in-out infinite`,
            }}>
                {char.emoji}
            </div>

            {/* Name */}
            <h3 style={{
                fontFamily: 'Bangers, cursive',
                fontSize: '1.6rem',
                color: char.color,
                textShadow: `0 0 15px ${char.color}`,
                letterSpacing: '0.04em',
                marginBottom: '0.25rem',
            }}>
                {char.name}
            </h3>
            <div style={{ color: '#aaa', fontSize: '0.85rem', marginBottom: '0.25rem', fontStyle: 'italic' }}>
                "{char.alias}" · Age: {char.age}
            </div>

            {/* Traits */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', margin: '0.75rem 0' }}>
                {char.traits.slice(0, 3).map((t, i) => (
                    <span key={i} style={{
                        padding: '2px 10px',
                        borderRadius: '20px',
                        background: `${char.color}22`,
                        border: `1px solid ${char.color}66`,
                        color: char.color,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                    }}>{t}</span>
                ))}
            </div>

            {/* Bio */}
            <p style={{
                color: '#ccc',
                fontSize: '0.82rem',
                lineHeight: 1.65,
                marginBottom: '1rem',
                opacity: hovered ? 1 : 0.8,
                transition: 'opacity 0.3s',
            }}>
                {char.bio}
            </p>

            {/* Catchphrase */}
            <div style={{
                padding: '0.5rem 0.75rem',
                background: `${char.color}15`,
                borderRadius: '10px',
                border: `1px solid ${char.color}33`,
                color: char.color,
                fontSize: '0.75rem',
                fontStyle: 'italic',
                lineHeight: 1.5,
            }}>
                {char.catchphrase}
            </div>

            {/* Tilt hint */}
            <div style={{ color: '#555', fontSize: '0.65rem', marginTop: '0.75rem' }}>
                🖱 Move mouse to tilt
            </div>
        </div>
    );
}

export default function Characters() {
    return (
        <div className="section-wrapper" style={{ background: 'rgba(8,0,21,0.3)' }}>
            <div className="light-beam" style={{ animationDelay: '3s', background: 'linear-gradient(120deg, transparent 30%, rgba(176,247,100,0.07) 50%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-6xl">
                <p style={{ textAlign: 'center', color: '#B2F764', fontFamily: 'Nunito', marginBottom: '0.5rem', letterSpacing: '0.2em', fontSize: '0.9rem' }}>
                    🎭 CHARACTER DIMENSION
                </p>
                <h2 className="section-title" style={{ color: '#B2F764', textShadow: '0 0 20px #B2F764', marginBottom: '0.5rem' }}>
                    Meet the Noharas
                </h2>
                <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    The family defying gravity together. Move your mouse over each card for the 3D tilt effect!
                </p>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '2rem',
                    justifyContent: 'center',
                }}>
                    {CHARACTERS.map(char => (
                        <CharCard key={char.id} char={char} />
                    ))}
                </div>
            </div>
        </div>
    );
}
