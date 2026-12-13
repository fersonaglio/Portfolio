import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const links = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
];

const Header = ({ activeSection }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={(event) => { event.preventDefault(); goTo('#home'); }}>
          <span className="wordmark-mark" aria-hidden="true">FS</span>
          <span>Fernando Sonaglio</span>
        </a>

        <div className="desktop-nav">
          {links.map((link) => (
            <a
              key={link.id}
              className={activeSection === link.id ? 'nav-link is-active' : 'nav-link'}
              href={link.href}
              onClick={(event) => { event.preventDefault(); goTo(link.href); }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a className="nav-contact" href="#contact" onClick={(event) => { event.preventDefault(); goTo('#contact'); }}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav">
          {links.map((link) => (
            <a key={link.id} href={link.href} onClick={(event) => { event.preventDefault(); goTo(link.href); }}>
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={(event) => { event.preventDefault(); goTo('#contact'); }}>Get in touch</a>
        </div>
      )}
    </header>
  );
};

export default Header;
