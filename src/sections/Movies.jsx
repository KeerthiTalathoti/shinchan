import { useState } from 'react';

const MOVIES = [
    {
        id: 1,
        title: "The Adult Empire Strikes Back",
        year: 2001,
        emoji: '🏛️',
        color: '#FFE600',
        summary: "Shin-chan and his gang must rescue their parents, who have been brainwashed by a nostalgia-induced mind control plot to return to the 1960s. One of the most critically acclaimed anime films of all time.",
        rating: 5,
        genre: "Adventure / Emotional",
    },
    {
        id: 2,
        title: "Bungle in the Jungle",
        year: 2000,
        emoji: '🌴',
        color: '#B2F764',
        summary: "The Nohara family goes on a jungle adventure in a fictional South American country and gets caught in thrilling chaos involving ancient treasures and wild animals.",
        rating: 4,
        genre: "Action / Comedy",
    },
    {
        id: 3,
        title: "The Spy",
        year: 2009,
        emoji: '🕵️',
        color: '#00D4FF',
        summary: "Shin-chan becomes unwillingly wrapped in a spy operation. Full of gadgets, action and slapstick comedy that the series is known for.",
        rating: 4,
        genre: "Spy / Comedy",
    },
    {
        id: 4,
        title: "Invoke a Storm",
        year: 1993,
        emoji: '⛈️',
        color: '#FF4132',
        summary: "The very first Shinchan movie. Shin-chan's kindergarten goes on a trip that turns into an epic storm-filled adventure full of laughs.",
        rating: 4,
        genre: "Comedy / Family",
    },
    {
        id: 5,
        title: "Robot Dad Strikes Back",
        year: 2014,
        emoji: '🤖',
        color: '#FF3C9A',
        summary: "Hiroshi is replaced by a perfect robot version of himself. A heartwarming and hilarious exploration of what makes family real.",
        rating: 4,
        genre: "Sci-Fi / Family",
    },
    {
        id: 6,
        title: "Super-Dimension! The Storm Called My Bride",
        year: 2010,
        emoji: '💒',
        color: '#FF9D00',
        summary: "Shin-chan is mistaken for a legendary hero who must marry a princess from another dimension. Classic Shinchan chaos ensues.",
        rating: 4,
        genre: "Fantasy / Comedy",
    },
];

function StarRating({ rating }) {
    return (
        <div style={{ display: 'flex', gap: '4px' }}>
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="star" style={{ opacity: i < rating ? 1 : 0.25 }}>★</span>
            ))}
        </div>
    );
}

function MovieModal({ movie, onClose }) {
    if (!movie) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="glass-card"
                onClick={e => e.stopPropagation()}
                style={{
                    maxWidth: '520px',
                    width: '90%',
                    padding: '2.5rem',
                    border: `2px solid ${movie.color}`,
                    boxShadow: `0 0 40px ${movie.color}55, 0 0 80px ${movie.color}22`,
                    position: 'relative',
                }}
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: '1rem', right: '1rem',
                        background: 'none', border: 'none', color: '#fff',
                        fontSize: '1.5rem', cursor: 'pointer', opacity: 0.7,
                    }}
                >✕</button>

                {/* Poster placeholder */}
                <div style={{
                    width: '100%', height: '180px',
                    background: `linear-gradient(135deg, ${movie.color}33, #1a0050)`,
                    borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '5rem', marginBottom: '1.5rem',
                    border: `1px solid ${movie.color}66`,
                }}>
                    {movie.emoji}
                </div>

                <h2 style={{
                    fontFamily: 'Bangers, cursive',
                    fontSize: '1.8rem',
                    color: movie.color,
                    letterSpacing: '0.04em',
                    textShadow: `0 0 20px ${movie.color}`,
                    marginBottom: '0.5rem',
                }}>
                    {movie.title}
                </h2>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <StarRating rating={movie.rating} />
                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>{movie.year} · {movie.genre}</span>
                </div>

                <p style={{ color: '#ccc', lineHeight: 1.7, fontSize: '1rem', marginBottom: '1.5rem' }}>
                    {movie.summary}
                </p>

                <a
                    href="#"
                    style={{
                        display: 'inline-block',
                        padding: '0.65rem 2rem',
                        borderRadius: '30px',
                        background: `linear-gradient(135deg, ${movie.color}, #8B00FF)`,
                        color: '#000',
                        fontFamily: 'Bangers, cursive',
                        fontSize: '1.1rem',
                        letterSpacing: '0.08em',
                        textDecoration: 'none',
                        boxShadow: `0 0 20px ${movie.color}66`,
                    }}
                    onClick={e => e.preventDefault()}
                >
                    ▶ Watch Now (Placeholder)
                </a>
            </div>
        </div>
    );
}

function MovieCube({ movie, onClick }) {
    const [hovered, setHovered] = useState(false);
    const angleOffset = { 1: 0, 2: 60, 3: 120, 4: 180, 5: 240, 6: 300 }[movie.id] || 0;

    return (
        <div
            className="movie-cube-wrapper"
            style={{
                animation: `floatY ${3 + movie.id * 0.3}s ease-in-out infinite`,
                animationDelay: `${movie.id * 0.4}s`,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => onClick(movie)}
        >
            <div
                className="movie-cube-inner"
                style={{
                    width: '200px',
                    padding: '1.5rem 1rem',
                    background: `linear-gradient(135deg, ${movie.color}22, rgba(10,0,30,0.9))`,
                    border: `2px solid ${movie.color}`,
                    boxShadow: hovered
                        ? `0 0 40px ${movie.color}, 0 0 80px ${movie.color}66`
                        : `0 0 15px ${movie.color}55`,
                    transform: hovered
                        ? 'rotateY(15deg) rotateX(-10deg) scale(1.12) translateY(-10px)'
                        : 'rotateY(0) rotateX(0) scale(1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.75rem',
                    transition: 'transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275), box-shadow 0.3s ease',
                    cursor: 'pointer',
                }}
            >
                <div style={{ fontSize: '3.5rem', filter: `drop-shadow(0 0 10px ${movie.color})` }}>
                    {movie.emoji}
                </div>
                <div style={{
                    fontFamily: 'Bangers, cursive',
                    fontSize: '1.05rem',
                    letterSpacing: '0.04em',
                    color: movie.color,
                    textAlign: 'center',
                    textShadow: `0 0 10px ${movie.color}`,
                    lineHeight: 1.3,
                }}>
                    {movie.title}
                </div>
                <StarRating rating={movie.rating} />
                <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{movie.year}</div>
                <div style={{
                    fontSize: '0.75rem',
                    color: hovered ? '#fff' : '#666',
                    transition: 'color 0.2s',
                }}>
                    Click to explore →
                </div>
            </div>
        </div>
    );
}

export default function Movies() {
    const [selectedMovie, setSelectedMovie] = useState(null);

    return (
        <div className="section-wrapper" style={{ background: 'rgba(5,0,20,0.4)' }}>
            <div className="light-beam" style={{ animationDelay: '2s', background: 'linear-gradient(120deg, transparent 30%, rgba(0,212,255,0.1) 50%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-6xl">
                <p style={{ textAlign: 'center', color: '#00D4FF', fontFamily: 'Nunito', marginBottom: '0.5rem', letterSpacing: '0.2em', fontSize: '0.9rem' }}>
                    🎬 MOVIES GALAXY
                </p>
                <h2 className="section-title text-neon-blue" style={{ marginBottom: '1rem' }}>
                    Shinchan Movie Universe
                </h2>
                <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    Explore the iconic Shinchan movies floating in orbital space. Hover to expand, click to discover!
                </p>

                {/* Orbital container */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem',
                    justifyItems: 'center',
                    padding: '1rem',
                }}>
                    {MOVIES.map(movie => (
                        <MovieCube key={movie.id} movie={movie} onClick={setSelectedMovie} />
                    ))}
                </div>
            </div>

            {selectedMovie && (
                <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
}
