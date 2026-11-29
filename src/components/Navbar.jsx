import { useCallback, useEffect, useState } from 'react';
import {
  Sun, Moon, Home, UserRound, Pickaxe, Boxes, ScrollText, Trophy, Mail,
} from 'lucide-react';
import CreeperMark from './CreeperMark';
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'Player', icon: UserRound },
  { id: 'skills', label: 'Inventory', icon: Pickaxe },
  { id: 'projects', label: 'Builds', icon: Boxes },
  { id: 'experience', label: 'Quests', icon: ScrollText },
  { id: 'certifications', label: 'Achievements', icon: Trophy },
  { id: 'contact', label: 'Trade', icon: Mail },
];

const getInitialTheme = () => {
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'light' ? '#f1f4ea' : '#14181b',
    );
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage may be unavailable — the toggle still works for this session.
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + window.innerHeight * 0.45;
      let current = navItems[0].id;

      for (let i = 0; i < navItems.length; i += 1) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          current = navItems[i].id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) {
        return;
      }

      const slot = Number(event.key) - 1;
      if (slot >= 0 && slot < navItems.length) {
        event.preventDefault();
        goToSection(navItems[slot].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSection]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    goToSection(id);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" onClick={(event) => handleNavClick(event, 'home')} className="nav-logo">
            <span className="nav-logo-mark"><CreeperMark /></span>
            <span className="nav-logo-text">
              <span className="nav-logo-name">Sandesh Chougala</span>
              <span className="nav-logo-world">WORLD: My_PORTFOLIO</span>
            </span>
          </a>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            <span className="theme-toggle-label">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>
        </div>
      </header>

      <nav className="hotbar-dock" aria-label="Portfolio sections">
        <div className="container hotbar-dock-inner">
          <div className="hotbar">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                className={`hotbar-slot ${activeSection === item.id ? 'active' : ''}`}
                aria-label={`${item.label} — press ${index + 1}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                title={`${index + 1}. ${item.label}`}
              >
                <span className="hotbar-key" aria-hidden="true">{index + 1}</span>
                <item.icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
