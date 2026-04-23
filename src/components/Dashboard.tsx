

export function Dashboard() {
  return (
    <div className="card" style={{ width: '100%' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>User Progress & Gamification</h2>
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem' }}>
        <div style={{ flex: 1, padding: '2rem 1rem', background: '#000', border: '1px solid var(--border-color)', borderRadius: '4px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', color: 'var(--accent-neon-green)', fontFamily: 'var(--font-mono)', textShadow: '0 0 10px rgba(57, 255, 20, 0.4)', lineHeight: 1 }}>150</div>
          <div className="card-desc" style={{ marginTop: '0.75rem' }}>Total XP</div>
        </div>
        <div style={{ flex: 1, padding: '2rem 1rem', background: '#000', border: '1px solid var(--border-color)', borderRadius: '4px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', textShadow: '0 0 10px rgba(0, 229, 255, 0.4)', lineHeight: 1 }}>2 / 10</div>
          <div className="card-desc" style={{ marginTop: '0.75rem' }}>Badges Earned</div>
        </div>
      </div>
      
      <h3 className="card-title" style={{ marginBottom: '1rem' }}>Earned Badges</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ padding: '0.5rem 1rem', border: '1px solid var(--accent-arch)', borderRadius: '20px', color: 'var(--accent-arch)', background: 'rgba(15, 148, 210, 0.1)', fontWeight: 700 }}>
          🐧 First Boot
        </div>
        <div style={{ padding: '0.5rem 1rem', border: '1px solid var(--accent-neon-green)', borderRadius: '20px', color: 'var(--accent-neon-green)', background: 'rgba(57, 255, 20, 0.1)', fontWeight: 700 }}>
          💻 Terminal Tyro
        </div>
      </div>
    </div>
  );
}
