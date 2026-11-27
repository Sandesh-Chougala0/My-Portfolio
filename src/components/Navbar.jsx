import { useCallback, useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Home, UserRound, Pickaxe, Boxes, ScrollText, Trophy, Mail } from 'lucide-react';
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

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const goToSection = useCallback((id) => {
    setMobileMenuOpen(false);
    // Restore scrolling before navigating so menu links work while the menu is open.
    document.body.style.overflow = '';
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 180;

      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)');
    const handleChange = (event) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        return;
      }

      const target = event.target;
      if (target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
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
            <span className="nav-logo-mark" aria-hidden="true">SC</span>
            <span className="nav-logo-text">
              <span className="nav-logo-name">Sandesh Chougala</span>
              <span className="nav-logo-world">WORLD: PORTFOLIO_01</span>
            </span>
          </a>

          <nav className="hotbar" aria-label="Portfolio sections">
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
                <span className="hotbar-label" aria-hidden="true">{item.label}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMobileMenuOpen(false);
          }
        }}
      >
        <div className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <p className="mobile-menu-title">SELECT DESTINATION</p>
            <button
              type="button"
              className="mobile-menu-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <ul className="mobile-links">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  className={`mobile-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  <span className="mobile-link-key">{index + 1}</span>
                  <item.icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, 'contact')}
            className="btn btn-primary mobile-cta"
          >
            <span>OPEN TRADE</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
