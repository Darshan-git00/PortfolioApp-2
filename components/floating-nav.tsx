'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function FloatingNav() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  
  const navItems = [
    { name: 'HOME', path: '/home' },
    { name: 'WORK', path: '/projects' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActivePath = (itemPath: string) => {
    if (itemPath === '/projects') {
      return pathname === '/projects' || pathname.startsWith('/projects/');
    }
    return pathname === itemPath;
  };

  return (
    <div 
      className={`fixed top-6 right-6 z-50 transition-all duration-300 ease-out ${
        isHovered ? 'opacity-100' : 'opacity-30 hover:opacity-70'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <nav
        className="relative bg-black/60 border border-green-500/70 backdrop-blur-md rounded-full p-3"
        aria-label="Site navigation"
      >
        <div className="relative flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActivePath(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`relative px-4 py-2.5 text-sm font-mono rounded-full transition-colors duration-200 ${
                  active
                    ? 'text-green-300'
                    : 'text-gray-300 hover:text-green-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="floating-nav-active"
                    className="absolute inset-0 rounded-full bg-green-500/10 shadow-[0_0_16px_rgba(34,197,94,0.45)]"
                    transition={{
                      type: 'tween',
                      ease: [0.22, 1, 0.36, 1],
                      duration: 0.35,
                    }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
