'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function TopNav() {
  const pathname = usePathname();
  
  return (
    <div className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-50 border-b border-green-900/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-16">
          <nav className="flex-1">
            <ul className="flex space-x-8">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`
                        relative px-1 py-2 text-sm font-mono
                        transition-colors duration-200
                        ${isActive ? 'text-green-400' : 'text-gray-400 hover:text-green-300'}
                        after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5
                        after:bg-green-400 after:transition-all after:duration-300
                        ${isActive ? 'after:opacity-100' : 'after:opacity-0 hover:after:opacity-50'}
                      `}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
