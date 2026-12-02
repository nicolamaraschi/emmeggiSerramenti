import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const menuData = {
  INFISSI: [
    { label: 'Alluminio', slug: 'alluminio' },
    { label: 'Alluminio E Legno', slug: 'alluminio-e-legno' },
    { label: 'Serramenti In PVC', slug: 'serramenti-in-pvc' },
    { label: 'Verande', slug: 'verande' },
    { label: 'Pergole', slug: 'pergole' }
  ],
  PORTE: [
    { label: 'Porte Blindate', slug: 'porte-blindate' },
    { label: 'Porte Interne', slug: 'porte-interne' }
  ],
  PERSIANE: [
    { label: 'Alluminio', slug: 'persiane-alluminio' },
    { label: 'Persiane Blindate', slug: 'persiane-blindate' }
  ],
  COMPLEMENTARI: [
    { label: 'Inferriate', slug: 'inferriate' },
    { label: 'Zanzariere', slug: 'zanzariere' },
    { label: 'Tende Da Sole', slug: 'tende-da-sole' },
    { label: 'Tapparelle', slug: 'tapparelle' }
  ]
};

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(() => {
    return typeof window !== 'undefined' && window.location.search.includes('menu=open');
  });
  const [activeMobileCategory, setActiveMobileCategory] = useState(null);
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      // If we are NOT on the homepage, the header should probably always have a solid background
      // so we don't have transparency issues over text. We'll handle this in CSS or conditionally.
      if (window.scrollY > 50 || location.pathname !== '/') {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();

    if (prevPathRef.current !== location.pathname) {
      setIsMobileMenuOpen(false);
      prevPathRef.current = location.pathname;
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Lock body scroll and mark state when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('mobile-menu-open');
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileMenuOpen]);

  const toggleMobileCategory = (category) => {
    if (activeMobileCategory === category) {
      setActiveMobileCategory(null);
    } else {
      setActiveMobileCategory(category);
    }
  };

  const isHomepage = location.pathname === '/';

  const leftCategories = ['INFISSI', 'PORTE'];
  const rightCategories = ['PERSIANE', 'COMPLEMENTARI'];

  const renderCategoryDropdown = (category) => (
    <div
      key={category}
      className="nav-item-wrapper"
      onMouseEnter={() => setActiveDropdown(category)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <span className="nav-link" style={{ cursor: 'default' }}>
        {category}
      </span>

      <div className={`dropdown-menu ${activeDropdown === category ? 'active' : ''}`}>
        {menuData[category].map((item, index) => (
          <Link key={index} to={`/${category.toLowerCase()}/${item.slug}`} className="dropdown-item">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <header className={`glass-header ${!isScrolled && isHomepage ? 'transparent' : ''}`}>
        {/* Desktop Top Utility Bar: Phone, Email & Social Icons */}
        <div className="header-topbar desktop-only">
          <div className="header-topbar-inner">
            <div className="topbar-contacts">
              <a href="tel:+390245708405" className="topbar-link" title="Chiama 02 45708405">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>02 45708405</span>
              </a>
              <span className="topbar-sep" aria-hidden="true">·</span>
              <a href="mailto:emmegiserramenti@gmail.com" className="topbar-link" title="Scrivi a emmegiserramenti@gmail.com">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>emmegiserramenti@gmail.com</span>
              </a>
            </div>

            <div className="topbar-socials">
              <span className="topbar-location">Via Torricelli, 2 · Buccinasco (MI)</span>
              <span className="topbar-sep" aria-hidden="true">·</span>
              <a
                href="https://www.instagram.com/emmegi_serramenti/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Emme.Gi Serramenti"
                title="Instagram"
                className="topbar-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/emmegiserramenti/?locale=it_IT"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Emme.Gi Serramenti"
                title="Facebook"
                className="topbar-social-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@emmegiserramenti"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Emme.Gi Serramenti"
                title="TikTok"
                className="topbar-social-btn"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="header-container">
          {/* Desktop Left Symmetrical Nav (4 items) */}
          <nav className="nav-links nav-links-left desktop-only">
            <Link to="/" className="nav-link">
              HOME
            </Link>
            <Link to="/chi-siamo" className="nav-link">
              CHI SIAMO
            </Link>
            {leftCategories.map(renderCategoryDropdown)}
          </nav>

          {/* Centered Brand Logo */}
          <Link to="/" className="logo-container">
            <img src="/logo-emmegi.png" alt="Emmegi Serramenti Logo" className="logo-img" />
          </Link>

          {/* Desktop Right Symmetrical Nav (4 items) */}
          <nav className="nav-links nav-links-right desktop-only">
            {rightCategories.map(renderCategoryDropdown)}
            <Link to="/#contatti" className="nav-link">
              CONTATTI
            </Link>
            <Link to="/preventivo" className="nav-link nav-link-cta">
              PREVENTIVO
            </Link>
          </nav>

          {/* Mobile Right Controls: Call Button + Hamburger */}
          <div className="mobile-header-actions mobile-only">
            <a href="tel:+390245708405" className="mobile-header-call-pill" aria-label="Chiama subito 02 45708405" title="Chiama subito">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span className="mobile-phone-text">02 45708405</span>
            </a>

            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div 
        className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      ></div>
      <aside className={`mobile-sidebar ${isMobileMenuOpen ? 'active' : ''}`} aria-label="Menu navigazione mobile">
        <div className="mobile-sidebar-header">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
            <img src="/logo-emmegi.png" alt="Emmegi Serramenti" className="mobile-logo" />
          </Link>
          <button 
            className="mobile-sidebar-close" 
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Chiudi menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <nav className="mobile-nav">
          <div className="mobile-category">
            <Link
              to="/"
              className="mobile-category-header"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>HOME</span>
            </Link>
          </div>
          <div className="mobile-category">
            <Link
              to="/chi-siamo"
              className="mobile-category-header"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>CHI SIAMO</span>
            </Link>
          </div>
          {Object.entries(menuData).map(([category, items]) => (
            <div key={category} className="mobile-category">
              <button 
                type="button"
                className={`mobile-category-header ${activeMobileCategory === category ? 'active' : ''}`}
                onClick={() => toggleMobileCategory(category)}
                aria-expanded={activeMobileCategory === category}
              >
                <span>{category}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: activeMobileCategory === category ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div className={`mobile-sub-menu ${activeMobileCategory === category ? 'open' : ''}`}>
                {items.map((item, index) => (
                  <Link key={index} to={`/${category.toLowerCase()}/${item.slug}`} className="mobile-sub-item" onClick={() => setIsMobileMenuOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="mobile-category">
            <Link
              to="/#contatti"
              className="mobile-category-header"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>CONTATTI</span>
            </Link>
          </div>
        </nav>

        {/* Clean Footer Actions inside drawer */}
        <div className="mobile-sidebar-footer">
          <a href="tel:+390245708405" className="mobile-drawer-call-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Chiama: <strong>02 45708405</strong></span>
          </a>
          <Link to="/preventivo" className="mobile-drawer-quote-btn" onClick={() => setIsMobileMenuOpen(false)}>
            Richiedi Preventivo
          </Link>
        </div>
      </aside>
    </>
  );
}
