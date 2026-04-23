import { useState } from 'react';

export function LearningHub() {
  const [activeTab, setActiveTab] = useState<'tutorials' | 'visual' | 'video'>('tutorials');

  return (
    <div className="card" style={{ width: '100%', padding: '0', display: 'flex', flexDirection: 'column' }}>
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', backgroundColor: '#000', borderTopLeftRadius: '6px', borderTopRightRadius: '6px', overflow: 'hidden' }}>
        {(['tutorials', 'visual', 'video'] as const).map(t => (
          <button 
            key={t}
            onClick={() => setActiveTab(t)}
            style={{
              flex: 1, padding: '1rem', background: 'transparent', border: 'none',
              borderBottom: activeTab === t ? '2px solid var(--theme-main)' : '2px solid transparent',
              color: activeTab === t ? 'var(--theme-main)' : 'var(--text-secondary)',
              fontWeight: 700, textTransform: 'capitalize', cursor: 'pointer'
            }}
          >
            {t === 'tutorials' ? 'Guided Tutorials' : t === 'visual' ? 'Visual Guides' : 'Video Lessons'}
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div style={{ padding: '2rem', flex: 1 }}>
        {activeTab === 'tutorials' && (
          <div>
            <h3 className="card-title">Filesystem Navigation</h3>
            <p className="card-desc mb-2">Learn how to move around the filesystem using <code>cd</code>, <code>pwd</code>, and <code>ls</code>.</p>
            <div style={{ background: '#000', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-color)', marginBottom: '2rem', marginTop: '1rem' }}>
              <strong style={{ color: 'var(--accent-arch)' }}>Try it:</strong> Navigate to the terminal and type <code>pwd</code> to see your current directory. Then type <code>ls</code> to list files.
            </div>
            
            <h3 className="card-title">Package Management</h3>
            <p className="card-desc mb-2">Install software easily. In Arch Linux, you use <code>pacman -S &lt;package&gt;</code>.</p>
            <div style={{ background: '#000', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-color)', marginTop: '1rem' }}>
              <strong style={{ color: 'var(--accent-ubuntu)' }}>Ubuntu alternative:</strong> <code>apt install &lt;package&gt;</code>
            </div>
          </div>
        )}
        {activeTab === 'visual' && (
          <div>
            <h3 className="card-title">Filesystem Tree</h3>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', marginTop: '1rem', color: 'var(--text-secondary)', background: '#000', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
              <div>/</div>
              <div>├── bin     <span style={{ color: 'var(--text-muted)' }}># User binaries</span></div>
              <div>├── etc     <span style={{ color: 'var(--text-muted)' }}># Configuration files</span></div>
              <div>├── home    <span style={{ color: 'var(--text-muted)' }}># User home directories</span></div>
              <div>├── usr     <span style={{ color: 'var(--text-muted)' }}># User programs</span></div>
              <div>└── var     <span style={{ color: 'var(--text-muted)' }}># Variable data (logs)</span></div>
            </div>
          </div>
        )}
        {activeTab === 'video' && (
          <div>
            <h3 className="card-title">Curated Video Lessons</h3>
            <div style={{ aspectRatio: '16/9', background: '#000', borderRadius: '4px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>[YouTube IFrame Placeholder]</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
