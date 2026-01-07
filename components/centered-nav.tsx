'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function CenteredNav() {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'WORK', path: '/work' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4">
      <div className="flex items-center gap-2 px-6 py-2 bg-black/80 backdrop-blur-sm border border-green-500/50 rounded-full shadow-[0_0_15px_rgba(0,255,65,0.3)]">
        {navItems.map((item, index) => (
          <div key={item.path} className="flex items-center">
            <Link
              href={item.path}
              className={`
                px-4 py-1.5 text-xs font-mono tracking-wider
                transition-all duration-200 rounded-md
                ${pathname === item.path 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/50 shadow-[0_0_10px_rgba(0,255,65,0.3)]' 
                  : 'text-gray-400 hover:text-green-300 hover:bg-gray-800/50'}
                whitespace-nowrap
              `}
            >
              {pathname === item.path ? `> ${item.name} <` : item.name}
            </Link>
            {index < navItems.length - 1 && (
              <span className="mx-1 text-green-500/50">/</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
