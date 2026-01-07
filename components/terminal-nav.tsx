'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function TerminalNav() {
  const pathname = usePathname();
  
  return (
    <div className="terminal-nav">
      <div className="terminal-nav-inner">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`terminal-nav-link ${pathname === item.path ? 'active' : ''}`}
          >
            <span className="terminal-nav-text">
              <span className="terminal-nav-prompt">$</span>
              <span className="terminal-nav-label">{item.name}</span>
              <span className="terminal-nav-cursor">_</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
