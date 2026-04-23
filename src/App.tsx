import React, { useState } from 'react';
import { Terminal } from './components/Terminal';
import { LearningHub } from './components/LearningHub';
import { CommandEncyclopedia } from './components/CommandEncyclopedia';
import { Dashboard } from './components/Dashboard';
import './index.css';

type Page = 'home' | 'learn' | 'commands' | 'progress';

function App() {
  const [distro, setDistro] = useState<'Arch' | 'Ubuntu' | 'Fedora' | 'Debian'>('Arch');
  const [meltdown, setMeltdown] = useState(false);
  const [page, setPage] = useState<Page>('home');

  const themeColor = 
    distro === 'Ubuntu' ? 'var(--accent-ubuntu)' : 
    distro === 'Arch' ? 'var(--accent-arch)' : 
    'var(--accent-cyan)';

  const handleMeltdown = () => {
    setMeltdown(true);
    setTimeout(() => {
      setMeltdown(false);
    }, 4000);
  };

  if (meltdown) {
    return (
      <div className="app-container scanlines crt-flicker" style={{ backgroundColor: 'var(--accent-danger)', color: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ fontSize: '5rem', fontWeight: 900, letterSpacing: '-2px' }}>SYSTEM MELTDOWN</h1>
        <p style={{ fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>Nice try, kid.</p>
      </div>
    );
  }

  return (
    <div className="app-container scanlines crt-flicker" style={{ '--theme-main': themeColor } as React.CSSProperties}>
      
      {/* Header */}
      <header className="header">
        <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>
           <span style={{ color: 'var(--theme-main)' }}>Arch</span>Lab
        </div>
        
        {/* Navigation */}
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button onClick={() => setPage('learn')} style={{ background: 'none', border: 'none', color: page === 'learn' ? 'var(--theme-main)' : 'var(--text-primary)', fontWeight: page === 'learn' ? 'bold' : 'normal' }}>Learn</button>
          <button onClick={() => setPage('commands')} style={{ background: 'none', border: 'none', color: page === 'commands' ? 'var(--theme-main)' : 'var(--text-primary)', fontWeight: page === 'commands' ? 'bold' : 'normal' }}>Commands</button>
          <button onClick={() => setPage('progress')} style={{ background: 'none', border: 'none', color: page === 'progress' ? 'var(--theme-main)' : 'var(--text-primary)', fontWeight: page === 'progress' ? 'bold' : 'normal' }}>Progress</button>
          
          <select 
            value={distro} 
            onChange={(e) => setDistro(e.target.value as any)}
            className="select-distro"
            style={{ marginLeft: '1rem' }}
          >
            <option value="Arch">Arch Linux</option>
            <option value="Ubuntu">Ubuntu</option>
            <option value="Fedora">Fedora</option>
            <option value="Debian">Debian</option>
          </select>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        
        {page === 'home' && (
          <div className="max-w-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem' }}>Master the <span style={{ color: 'var(--theme-main)' }}>Terminal</span></h1>
              <p className="card-desc">Practice real commands in a safe, simulated Linux environment.</p>
            </div>
            <Terminal distro={distro} onMeltdown={handleMeltdown} />
            
            {/* Quick Links */}
            <section className="hub-grid mt-4">
              <div className="card" onClick={() => setPage('learn')} style={{ cursor: 'pointer' }}>
                <h3 className="card-title">Learning Hub</h3>
                <p className="card-desc">Interactive tutorials & visual guides.</p>
              </div>
              <div className="card" onClick={() => setPage('commands')} style={{ cursor: 'pointer' }}>
                <h3 className="card-title">Command Ref</h3>
                <p className="card-desc">Searchable encyclopedia.</p>
              </div>
              <div className="card" onClick={() => setPage('progress')} style={{ cursor: 'pointer' }}>
                <h3 className="card-title">Progress</h3>
                <p className="card-desc">Track XP & Badges.</p>
              </div>
            </section>
          </div>
        )}

        {page === 'learn' && (
          <div className="max-w-container">
             <LearningHub />
          </div>
        )}
        
        {page === 'commands' && (
          <div className="max-w-container">
             <CommandEncyclopedia />
          </div>
        )}
        
        {page === 'progress' && (
          <div className="max-w-container">
             <Dashboard />
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
