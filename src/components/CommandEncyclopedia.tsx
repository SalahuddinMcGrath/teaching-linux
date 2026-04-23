import { useState } from 'react';

const COMMANDS = [
  { name: 'ls', desc: 'List directory contents', category: 'File Ops', danger: 'safe', syntax: 'ls [options] [file]' },
  { name: 'pwd', desc: 'Print working directory', category: 'File Ops', danger: 'safe', syntax: 'pwd' },
  { name: 'rm', desc: 'Remove files or directories', category: 'File Ops', danger: 'destructive', syntax: 'rm [options] <file>' },
  { name: 'pacman', desc: 'Arch Linux package manager', category: 'Package Mgmt', danger: 'caution', syntax: 'pacman [operation] [options] [targets]' },
  { name: 'htop', desc: 'Interactive process viewer', category: 'Process mgmt', danger: 'safe', syntax: 'htop' },
];

export function CommandEncyclopedia() {
  const [search, setSearch] = useState('');

  const filtered = COMMANDS.filter(c => c.name.includes(search.toLowerCase()) || c.desc.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="card" style={{ width: '100%' }}>
      <h2 style={{ marginBottom: '1rem' }}>Command Reference</h2>
      <input 
        type="text" 
        placeholder="Search commands..." 
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', background: '#000', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '4px', fontFamily: 'var(--font-sans)' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filtered.map(cmd => (
          <div key={cmd.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-layer-2)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span className="term-text font-bold" style={{ fontSize: '1.25rem' }}>{cmd.name}</span>
                <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '12px', fontWeight: 'bold',
                  backgroundColor: cmd.danger === 'safe' ? 'rgba(34, 197, 94, 0.15)' : cmd.danger === 'destructive' ? 'rgba(234, 50, 50, 0.15)' : 'rgba(234, 179, 8, 0.15)',
                  color: cmd.danger === 'safe' ? '#22c55e' : cmd.danger === 'destructive' ? '#ea3232' : '#eab308' 
                }}>
                  {cmd.danger.toUpperCase()}
                </span>
              </div>
              <p className="card-desc">{cmd.desc}</p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginTop: '0.75rem', color: 'var(--text-muted)' }}>{cmd.syntax}</div>
            </div>
            <button style={{ alignSelf: 'flex-start', background: 'var(--bg-layer-1)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.35rem 0.75rem', borderRadius: '4px' }}>
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
