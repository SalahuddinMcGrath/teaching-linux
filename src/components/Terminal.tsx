import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import { processCommand } from '../lib/terminalLogic';
import type { Distro, TerminalLine } from '../lib/terminalLogic';

interface Props {
  distro: Distro;
  onMeltdown: () => void;
  onCommandSuccess?: (cmd: string) => void;
}

export function Terminal({ distro, onMeltdown, onCommandSuccess }: Props) {
  const [history, setHistory] = useState<TerminalLine[]>([
    { id: 'boot-1', type: 'system', content: '[  OK  ] Started System Logging Service.' },
    { id: 'boot-2', type: 'system', content: '[  OK  ] Started Network Manager.' },
    { id: 'boot-3', type: 'system', content: `Welcome to ${distro} Linux (tty1)` },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = inputVal.trim();
      
      const newHistory = [...history, { 
        id: Date.now().toString() + '-in', 
        type: 'input' as const, 
        content: val, 
        path: '~' 
      }];
      
      if (val) {
        setCmdHistory(prev => [val, ...prev]);
        setHistoryIndex(-1);
        
        const output = processCommand(val, distro);
        
        if (output === 'CLEAR') {
          setHistory([]);
        } else if (output === 'MELTDOWN') {
          onMeltdown();
        } else {
          if (output) {
            newHistory.push({
              id: Date.now().toString() + '-out',
              type: 'output' as const,
              content: output
            });
            if (onCommandSuccess) onCommandSuccess(val);
          }
          setHistory(newHistory);
        }
      } else {
        setHistory(newHistory);
      }
      
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault(); // basic Tab catch to prevent focus loss
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <section className="terminal-hero term-bg max-w-container" onClick={focusInput} style={{ cursor: 'text', height: '450px', overflowY: 'auto' }}>
      <div className="window-controls" style={{ position: 'sticky', top: 0, zIndex: 10, paddingBottom: '0.5rem', backgroundColor: '#000' }}>
        <div className="w-red"></div>
        <div className="w-yellow"></div>
        <div className="w-green"></div>
      </div>
      
      <div className="flex-1 overflow-y-auto font-mono text-sm leading-relaxed whitespace-pre-wrap style-scrollbar">
        {history.map(line => (
          <div key={line.id} style={{ marginBottom: '4px' }}>
            {line.type === 'input' && (
              <span className="term-text font-bold">
                [maccraith@{distro.toLowerCase()} {line.path}]$ <span style={{ color: 'var(--text-primary)' }}>{line.content}</span>
              </span>
            )}
            {line.type === 'output' && (
               <span style={{ color: 'var(--text-primary)' }}>{line.content}</span>
            )}
            {line.type === 'system' && (
               <span style={{ color: 'var(--text-muted)' }}>{line.content}</span>
            )}
          </div>
        ))}
        
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span className="term-text font-bold" style={{ marginRight: '8px' }}>
            [maccraith@{distro.toLowerCase()} ~]$
          </span>
          <input
            ref={inputRef}
            type="text"
            className="term-input"
            style={{ 
              flex: 1, 
              background: 'transparent', 
              border: 'none', 
              outline: 'none', 
              color: 'var(--text-primary)', 
              fontFamily: 'inherit', 
              fontSize: 'inherit' 
            }}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </section>
  );
}
