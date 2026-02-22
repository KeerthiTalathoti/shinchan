import { useState } from 'react';

export default function Footer() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && email && message) {
            setSent(true);
            setTimeout(() => setSent(false), 4000);
            setName(''); setEmail(''); setMessage('');
        }
    };

    return (
        <footer className="section-wrapper" style={{
            background: 'rgba(4,0,15,0.7)',
            borderTop: '1px solid rgba(255,60,154,0.2)',
            paddingBottom: '3rem',
            justifyContent: 'flex-start',
        }}>
            <div className="light-beam" style={{ animationDelay: '4s', background: 'linear-gradient(120deg, transparent 30%, rgba(139,0,255,0.08) 50%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-6xl" style={{ paddingTop: '2rem' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem', animation: 'floatY 3s ease-in-out infinite' }}>🚀</div>
                    <h2 style={{
                        fontFamily: 'Bangers, cursive',
                        fontSize: 'clamp(2rem, 5vw, 4rem)',
                        letterSpacing: '0.05em',
                        background: 'linear-gradient(135deg, #FFE600, #FF3C9A)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>
                        Made for Shinchan Fans ❤️
                    </h2>
                    <p style={{ color: '#aaa', marginTop: '0.5rem', fontSize: '1.05rem' }}>
                        Where every gravitational law bows to Shinchan's chaos 🌌
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
                    {/* Contact Form */}
                    <div>
                        <h3 style={{
                            fontFamily: 'Bangers, cursive',
                            fontSize: '1.8rem',
                            color: '#FF3C9A',
                            letterSpacing: '0.05em',
                            textShadow: '0 0 15px #FF3C9A',
                            marginBottom: '1.5rem',
                        }}>
                            📡 Send a Signal
                        </h3>

                        {sent ? (
                            <div style={{
                                background: 'linear-gradient(135deg, rgba(178,247,100,0.2), rgba(0,212,255,0.1))',
                                border: '1px solid #B2F764',
                                borderRadius: '16px',
                                padding: '2rem',
                                textAlign: 'center',
                                color: '#B2F764',
                                fontSize: '1.1rem',
                                fontWeight: 700,
                                animation: 'bubblePop 0.3s ease',
                            }}>
                                ✅ Message launched into space! 🚀<br />
                                <span style={{ fontSize: '0.9rem', opacity: 0.7, marginTop: '0.5rem', display: 'block' }}>Shinchan will receive it soon!</span>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                style={{
                                    background: 'rgba(255,60,154,0.05)',
                                    border: '1px solid rgba(255,60,154,0.2)',
                                    borderRadius: '16px',
                                    padding: '1.75rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1rem',
                                }}
                            >
                                <div>
                                    <label style={{ color: '#aaa', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Your Name</label>
                                    <input
                                        className="footer-input"
                                        type="text"
                                        placeholder="e.g. Action Mask"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ color: '#aaa', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Email</label>
                                    <input
                                        className="footer-input"
                                        type="email"
                                        placeholder="you@kasukabe.jp"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ color: '#aaa', fontSize: '0.85rem', display: 'block', marginBottom: '6px' }}>Message</label>
                                    <textarea
                                        className="footer-input"
                                        rows={4}
                                        placeholder="Write something to float across space..."
                                        value={message}
                                        onChange={e => setMessage(e.target.value)}
                                        required
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    style={{
                                        background: 'linear-gradient(135deg, #FF3C9A, #8B00FF)',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '30px',
                                        padding: '0.75rem',
                                        fontFamily: 'Bangers, cursive',
                                        fontSize: '1.15rem',
                                        letterSpacing: '0.08em',
                                        cursor: 'pointer',
                                        boxShadow: '0 0 20px rgba(255,60,154,0.4)',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                    }}
                                    onMouseEnter={e => { e.target.style.transform = 'scale(1.04)'; e.target.style.boxShadow = '0 0 35px rgba(255,60,154,0.7)'; }}
                                    onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 0 20px rgba(255,60,154,0.4)'; }}
                                >
                                    🚀 Launch Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Right panels */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {/* Quick Links */}
                        <div style={{
                            background: 'rgba(255,230,0,0.05)',
                            border: '1px solid rgba(255,230,0,0.2)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                        }}>
                            <h4 style={{ fontFamily: 'Bangers, cursive', fontSize: '1.4rem', color: '#FFE600', letterSpacing: '0.05em', marginBottom: '1rem', textShadow: '0 0 10px #FFE600' }}>
                                🌟 Navigate
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                {[
                                    { label: '🎥 Movies Galaxy', href: '#movies' },
                                    { label: '📺 Episodes Nebula', href: '#episodes' },
                                    { label: '🎭 Characters', href: '#characters' },
                                ].map(l => (
                                    <a key={l.href} href={l.href} style={{
                                        color: '#ccc',
                                        textDecoration: 'none',
                                        fontSize: '1rem',
                                        padding: '0.4rem 0',
                                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                                        transition: 'color 0.2s',
                                        display: 'block',
                                    }}
                                        onMouseEnter={e => e.target.style.color = '#FFE600'}
                                        onMouseLeave={e => e.target.style.color = '#ccc'}
                                    >
                                        {l.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Social Links */}
                        <div style={{
                            background: 'rgba(0,212,255,0.05)',
                            border: '1px solid rgba(0,212,255,0.2)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                        }}>
                            <h4 style={{ fontFamily: 'Bangers, cursive', fontSize: '1.4rem', color: '#00D4FF', letterSpacing: '0.05em', marginBottom: '1rem', textShadow: '0 0 10px #00D4FF' }}>
                                🌐 Follow the Chaos
                            </h4>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                {[
                                    { name: 'YouTube', icon: '▶', color: '#FF4132', href: '#' },
                                    { name: 'Twitter', icon: '𝕏', color: '#00D4FF', href: '#' },
                                    { name: 'Instagram', icon: '📸', color: '#FF3C9A', href: '#' },
                                    { name: 'Reddit', icon: '🤖', color: '#FF9D00', href: '#' },
                                ].map(s => (
                                    <a
                                        key={s.name}
                                        href={s.href}
                                        onClick={e => e.preventDefault()}
                                        style={{
                                            width: '48px', height: '48px',
                                            borderRadius: '50%',
                                            background: `${s.color}22`,
                                            border: `2px solid ${s.color}66`,
                                            color: s.color,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '1.2rem',
                                            textDecoration: 'none',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.15)'; e.currentTarget.style.boxShadow = `0 0 20px ${s.color}`; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                                        title={s.name}
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <div style={{
                    marginTop: '3rem',
                    padding: '1.5rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.06)',
                    textAlign: 'center',
                    color: '#555',
                    fontSize: '0.8rem',
                    lineHeight: 1.8,
                }}>
                    <div style={{ color: '#888', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.85rem' }}>⚠️ Fan-Made Content Disclaimer</div>
                    This is a <strong style={{ color: '#777' }}>non-commercial fan-made website</strong> created for entertainment and appreciation purposes only.
                    Crayon Shin-chan™ and all related characters, trademarks, and content are the exclusive property of
                    <strong style={{ color: '#777' }}> Yoshito Usui / Futabasha Publishers / Shin-Ei Animation</strong>.
                    No copyright infringement is intended. All fan-made content is created with love for the series.
                    <br /><br />
                    <span style={{ color: '#444' }}>Made with ❤️ by Shinchan fans, for Shinchan fans. 2024 · Anti-Gravity Fan Project</span>
                </div>
            </div>
        </footer>
    );
}
