'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function IntegratedNav() {
  const pathname = usePathname();
  
  return (
    <div className="mt-12 mb-12">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-green-500/10 rounded-lg blur-sm group-hover:blur transition-all duration-300"></div>
        <div className="relative bg-black/50 rounded-lg p-4 border border-green-500/20">
          <div className="flex flex-wrap gap-2 justify-center">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`
                    px-4 py-2 rounded-md text-sm font-mono
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/30' 
                      : 'text-gray-400 hover:text-green-400 hover:bg-gray-800/50'
                    }
                  `}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
