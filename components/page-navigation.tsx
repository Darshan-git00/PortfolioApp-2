'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLink = {
  name: string;
  path: string;
  icon: string;
};

const navLinks: NavLink[] = [
  { name: 'Home', path: '/', icon: '~' },
  { name: 'Work', path: '/work', icon: '>' },
  { name: 'About', path: '/about', icon: '>' },
  { name: 'Contact', path: '/contact', icon: '>' },
];

export function PageNavigation({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  // Don't show navigation on the home page as it has its own navigation
  if (isHomePage) return null;

  return (
    <nav className={`${className} mb-12`}>
      <ul className="flex flex-col sm:flex-row gap-2 text-sm font-mono">
        {navLinks.map((link) => {
          const isActive = link.path === '/' 
            ? pathname === link.path 
            : pathname.startsWith(link.path);
            
          return (
            <li key={link.path}>
              <Link 
                href={link.path}
                className={`
                  group flex items-center gap-2 px-4 py-2 rounded-md
                  transition-all duration-200
                  ${isActive 
                    ? 'bg-green-900/20 text-green-400 border-l-2 border-green-500' 
                    : 'text-gray-500 hover:text-green-400 hover:bg-gray-900/50'
                  }
                `}
              >
                <span className="text-green-400/60 group-hover:text-green-400 transition-colors">
                  {link.icon}
                </span>
                <span>{link.name}</span>
                {isActive && (
                  <span className="ml-auto text-green-400/60 animate-pulse">_</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
