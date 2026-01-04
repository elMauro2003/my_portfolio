import React, { useState, useEffect, useRef } from 'react';

const MacTerminal = () => {
  
  const codeContent = `const caracteristicasPrincipales = {
  '⚡': 'Desarrollo Rápido',
  '💰': 'Costo Optimizado',
  '📈': 'Escalabilidad',
  '🔒': 'Seguridad Integrada',
  '🔄': 'Mantenimiento Continuo',
  '📱': 'Experiencia de Usuario Premium'
};`;

  return (
    <div className="relative animate-fade-in animation-delay-300">
      <div className='relative max-w-md mx-auto '>
          {/* Terminal Container */}
          <div className="glass-strong rounded-2xl overflow-hidden border border-[var(--color-border)]">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[var(--color-card)] border-b border-[var(--color-border)]">
              {/* Window Controls */}
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer" />
              </div>

              {/* Terminal Title */}
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="text-[var(--color-primary)]">
                    <path d="M3 3h18v18H3V3m4.73 15.04c.4.85 1.19 1.55 2.54 1.55 1.5 0 2.53-.8 2.53-2.55v-5.78h-1.7V17c0 .86-.35 1.08-.9 1.08-.58 0-.82-.4-1.09-.87l-1.38.83m5.98-.18c.5.98 1.51 1.73 3.09 1.73 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.8z"/>
                  </svg>
                </div>
                <span className="text-sm font-medium text-[var(--color-foreground)]">
                  Terminal
                </span>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="flex flex-col">
              {/* Code Editor */}
              <div className="p-0 overflow-auto max-h-[400px]">
                <div className="flex">
                  {/* Line Numbers */}
                  <div className="sticky left-0 z-10 w-12 flex-shrink-0 bg-[var(--color-surface)] text-right py-4">
                    <div className="pr-3 text-xs text-[var(--color-muted-foreground)] select-none">
                      {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
                        <div key={num} className="leading-6">{num}</div>
                      ))}
                    </div>
                  </div>

                  {/* Code Content */}
                  <div className="flex-1 overflow-auto">
                    <pre className="text-sm p-4 font-mono">
                      <code className="text-[var(--color-foreground)]">
                        {codeContent.split('\n').map((line, index) => {
                          let className = '';
                          
                          // Syntax highlighting logic
                          if (line.includes('def ') || line.includes('class ')) {
                            className = 'text-[var(--color-primary)]';
                          } else if (line.includes('import ') || line.includes('from ')) {
                            className = 'text-[#ff79c6]';
                          } else if (line.includes('#') || line.includes('"""')) {
                            className = 'text-[var(--color-muted-foreground)] italic';
                          } else if (line.includes('print(') || line.includes('f"')) {
                            className = 'text-[#8be9fd]';
                          } else if (line.match(/["'].*["']/)) {
                            className = 'text-[#f1fa8c]';
                          } else if (line.match(/\d+/)) {
                            className = 'text-[#bd93f9]';
                          }

                          return (
                            <div key={index} className={`animate-fade-in leading-6 whitespace-pre ${className}`} style={{animationDelay: `${(index+1)*1000}ms`}}>
                              {line}
                            </div>
                          );
                        })}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
      
    </div>
  );
};

export default MacTerminal;