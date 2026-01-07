'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PageTransition from '@/components/page-transition';

export function TerminalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const navItems = [
    { name: 'About', path: '/home' },
    { name: 'Stack', path: '/stack' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
  ];

  // Debug: Log current pathname to help identify issues
  if (typeof window !== 'undefined') {
    console.log('Current pathname:', pathname);
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">

      {/* Terminal Control Bar Navigation */}
      <div
        className="pointer-events-none"
        style={{
          position: 'fixed',
          top: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          display: 'flex',
          opacity: 1,
        }}
      >
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex items-center px-8 relative overflow-hidden"
          style={{
            background: 'rgba(0, 0, 0, 0.85)',
            border: '1px solid rgba(0, 255, 65, 0.45)',
            borderRadius: '9999px',
            boxShadow: '0 0 26px rgba(0, 255, 65, 0.28)',
            backdropFilter: 'blur(8px)',
            paddingTop: '17px',
            paddingBottom: '17px',
            gap: '18px',
          }}
        >
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path === '/projects' && pathname.startsWith('/projects/'));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`
                  inline-flex items-center justify-center
                  font-mono font-semibold text-base tracking-widest uppercase
                  border rounded-lg
                  no-underline
                  transition-all duration-200
                  ${isActive ? 'text-green-200' : 'text-green-400 hover:bg-green-500/5'}
                `}
                style={{
                  minWidth: '160px',
                  padding: '18px 22px',
                  color: isActive ? '#000000' : 'rgba(0, 255, 65, 0.82)',
                  backgroundColor: 'transparent',
                  borderColor: 'transparent',
                  borderWidth: '2px',
                  textShadow: isActive ? '0 0 28px rgba(0, 255, 65, 0.9)' : 'none',
                  fontWeight: isActive ? 'bold' : 'normal',
                  transform: 'scale(1)',
                  boxShadow: 'none',
                  borderRadius: '9999px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="terminal-nav-active"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '9999px',
                      background: 'rgba(0, 255, 65, 0.2)',
                      boxShadow: '0 0 34px rgba(0, 255, 65, 0.65), inset 0 0 18px rgba(0, 255, 65, 0.18)',
                    }}
                    transition={{
                      type: 'tween',
                      ease: [0.22, 1, 0.36, 1],
                      duration: 0.4,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
    </div>
  );
}
