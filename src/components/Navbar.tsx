'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Volume2, VolumeX, Sun, Moon, Menu, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const { isLightMode, toggleTheme, isPlaying, toggleMusic } = useSite();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar">
        <Link href="/" className="logo" onClick={closeMenu}>
          Reyn
        </Link>

        <nav className={`site-nav ${menuOpen ? 'active' : ''}`}>
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'active' : ''}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-controls">
          <button
            id="sound-toggle"
            className={isPlaying ? 'playing' : ''}
            onClick={toggleMusic}
            aria-label="Toggle sound"
          >
            {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}