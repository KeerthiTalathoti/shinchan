import { useState, useMemo } from 'react';

const SEASONS = ['All', 'Season 1', 'Season 2', 'Season 3', 'Season 4', 'Season 5'];
const YEARS = ['All', '1992', '1993', '1994', '1995', '1996', '1997', '1998', '2000'];

const EPISODES = [
    { id: 1, title: "Action Mask is Here!", season: 'Season 1', year: '1992', ep: 'S01E01', color: '#FFE600', summary: "Shin-chan's obsession with his favorite hero Action Mask begins a legendary journey full of cartoon chaos and kindergarten misadventures." },
    { id: 2, title: "The Bath Time Disaster", season: 'Season 1', year: '1992', ep: 'S01E02', color: '#FF3C9A', summary: "Shin-chan causes absolute mayhem at bath time. Misae struggles to get him clean while he escapes with hilarious maneuvers." },
    { id: 3, title: "Misae's Special Curry", season: 'Season 1', year: '1992', ep: 'S01E03', color: '#B2F764', summary: "Mom makes curry and Shin-chan invites half the neighborhood for dinner. Chaos, cuteness, and curry flying everywhere!" },
    { id: 4, title: "Hiroshi's Nightmare Day", season: 'Season 1', year: '1993', ep: 'S01E04', color: '#00D4FF', summary: "Dad has the worst Monday imaginable, and Shin-chan's well-meaning help makes everything delightfully worse." },
    { id: 5, title: "Himawari's First Word", season: 'Season 2', year: '1994', ep: 'S02E01', color: '#FF9D00', summary: "Baby Himawari is about to say her first word and the whole family is on edge — until she says something totally unexpected." },
    { id: 6, title: "The Great Watermelon Heist", season: 'Season 2', year: '1994', ep: 'S02E03', color: '#8B00FF', summary: "Shin-chan and Kazama attempt to steal the biggest watermelon from a neighbor's garden with an elaborate plan that fails spectacularly." },
    { id: 7, title: "Action Mask vs Evil Spider", season: 'Season 2', year: '1994', ep: 'S02E04', color: '#FF4132', summary: "Shin-chan's imagination runs wild as he battles a spider in the garden, believing himself to be Action Mask." },
    { id: 8, title: "School Sports Festival", season: 'Season 3', year: '1995', ep: 'S03E01', color: '#FFE600', summary: "The Futaba Kindergarten sports day arrives and Shin-chan somehow wins the sack race while doing the Elephant dance." },
    { id: 9, title: "Shiro the Brave", season: 'Season 3', year: '1995', ep: 'S03E05', color: '#00D4FF', summary: "The family dog Shiro goes missing, and Shin-chan leads the neighborhood kids in an epic rescue mission." },
    { id: 10, title: "Valentine's Chocolate War", season: 'Season 4', year: '1996', ep: 'S04E02', color: '#FF3C9A', summary: "All the kindergarten girls compete to give Shin-chan chocolate. He misunderstands completely and shares it all with Action Mask." },
    { id: 11, title: "The Robot from the Future", season: 'Season 4', year: '1997', ep: 'S04E07', color: '#B2F764', summary: "A robot that looks exactly like Hiroshi shows up and tries to be the perfect father, making the real one jealous." },
    { id: 12, title: "Carnival of Dreams", season: 'Season 5', year: '1998', ep: 'S05E01', color: '#FF9D00', summary: "The Nohara family visits a dream carnival and each person experiences their wildest fantasy — with Shin-chan making it reality." },
];

function EpisodeModal({ ep, onClose }) {
    if (!ep) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="glass-card"
                onClick={e => e.stopPropagation()}
                style={{
                    maxWidth: '480px',
                    width: '90%',
                    padding: '2rem',
                    border: `2px solid ${ep.color}`,
                    boxShadow: `0 0 50px ${ep.color}44`,
                    animation: 'bubblePop 0.3s ease',
                }}
            >
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', opacity: 0.7 }}
                >✕</button>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center', filter: `drop-shadow(0 0 15px ${ep.color})` }}>📺</div>
                <div style={{ color: ep.color, fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                    {ep.ep} · {ep.season} · {ep.year}
                </div>
                <h3 style={{ fontFamily: 'Bangers, cursive', fontSize: '1.8rem', color: ep.color, textShadow: `0 0 20px ${ep.color}`, marginBottom: '1rem', letterSpacing: '0.04em' }}>
                    {ep.title}
                </h3>
                <p style={{ color: '#ccc', lineHeight: 1.7, marginBottom: '1.5rem' }}>{ep.summary}</p>
                <div style={{
                    padding: '0.5rem 1.2rem',
                    borderRadius: '20px',
                    background: `${ep.color}22`,
                    border: `1px solid ${ep.color}66`,
                    display: 'inline-block',
                    color: ep.color,
                    fontSize: '0.85rem',
                }}>
                    Fan Favourite ⭐
                </div>
            </div>
        </div>
    );
}

export default function Episodes({ gravityInverted }) {
    const [search, setSearch] = useState('');
    const [season, setSeason] = useState('All');
    const [year, setYear] = useState('All');
    const [selectedEp, setSelectedEp] = useState(null);

    const filtered = useMemo(() => {
        return EPISODES.filter(ep => {
            const matchSearch = ep.title.toLowerCase().includes(search.toLowerCase()) || ep.ep.toLowerCase().includes(search.toLowerCase());
            const matchSeason = season === 'All' || ep.season === season;
            const matchYear = year === 'All' || ep.year === year;
            return matchSearch && matchSeason && matchYear;
        });
    }, [search, season, year]);

    return (
        <div className="section-wrapper" style={{ background: 'rgba(0,5,20,0.35)' }}>
            <div className="light-beam" style={{ animationDelay: '1s', background: 'linear-gradient(120deg, transparent 30%, rgba(255,60,154,0.08) 50%, transparent 70%)' }} />

            <div className="relative z-10 w-full max-w-6xl">
                <p style={{ textAlign: 'center', color: '#FF3C9A', fontFamily: 'Nunito', marginBottom: '0.5rem', letterSpacing: '0.2em', fontSize: '0.9rem' }}>
                    📺 EPISODES NEBULA
                </p>
                <h2 className="section-title text-neon-pink" style={{ marginBottom: '0.5rem' }}>
                    Episode Universe
                </h2>
                <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Floating through the nebula of Shinchan episodes. Click any bubble to explore!
                </p>

                {/* Filter Panel */}
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    marginBottom: '2.5rem',
                    padding: '1.5rem',
                    background: 'rgba(255,60,154,0.05)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,60,154,0.2)',
                }}>
                    <input
                        className="filter-input"
                        placeholder="🔍 Search episodes..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ minWidth: '200px' }}
                    />
                    <select className="filter-input" value={season} onChange={e => setSeason(e.target.value)}>
                        {SEASONS.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select className="filter-input" value={year} onChange={e => setYear(e.target.value)}>
                        {YEARS.map(y => <option key={y}>{y}</option>)}
                    </select>
                    <button
                        className="gravity-btn"
                        style={{ cursor: 'default' }}
                        onClick={() => {/* gravity toggle handled externally */ }}
                    >
                        {gravityInverted ? '⬇️ Gravity: Inverted' : '⬆️ Gravity: Normal'} &nbsp;(use ⇄ button)
                    </button>
                </div>

                {/* Bubbles */}
                {filtered.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#666', padding: '3rem' }}>
                        No episodes found. Try different filters! 🌌
                    </div>
                ) : (
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '1.5rem',
                        justifyContent: 'center',
                        padding: '1rem',
                    }}>
                        {filtered.map((ep, i) => (
                            <div
                                key={ep.id}
                                className="episode-bubble"
                                style={{
                                    '--delay': `${(i * 0.35) % 3}s`,
                                    animationName: gravityInverted ? 'floatYInv' : 'floatY',
                                    width: `${130 + (i % 4) * 20}px`,
                                    height: `${130 + (i % 4) * 20}px`,
                                    background: `radial-gradient(circle at 35% 35%, ${ep.color}33, rgba(10,0,30,0.9))`,
                                    border: `2px solid ${ep.color}`,
                                    boxShadow: `0 0 20px ${ep.color}55, inset 0 0 20px ${ep.color}11`,
                                    color: ep.color,
                                    flexDirection: 'column',
                                    gap: '4px',
                                    padding: '0.75rem',
                                }}
                                onClick={() => setSelectedEp(ep)}
                            >
                                <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', opacity: 0.8 }}>{ep.ep}</div>
                                <div style={{
                                    fontSize: `${0.72 + (130 + (i % 4) * 20 > 155 ? 0.04 : 0)}rem`,
                                    fontFamily: 'Nunito, sans-serif',
                                    fontWeight: 700,
                                    textAlign: 'center',
                                    lineHeight: 1.25,
                                    textShadow: `0 0 8px ${ep.color}`,
                                }}>
                                    {ep.title}
                                </div>
                                <div style={{ fontSize: '0.65rem', opacity: 0.6, marginTop: '2px' }}>{ep.year}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {selectedEp && <EpisodeModal ep={selectedEp} onClose={() => setSelectedEp(null)} />}
        </div>
    );
}
