import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  onBookConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Design Gallery', href: '#gallery' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Estimator', href: '#estimator' },
    { label: 'About Us', href: '#about' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFFDF9]/95 backdrop-blur-md shadow-xs border-b border-[#263D30]/10 py-3.5'
          : 'bg-[#FFFDF9] border-b border-[#263D30]/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-baseline gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30] rounded-xs"
            aria-label={`${siteConfig.businessName} - Home`}
          >
            <span className="font-serif text-2xl sm:text-2xl font-bold tracking-tight text-[#192B21] group-hover:text-[#263D30] transition-colors whitespace-nowrap">
              HomeRole
            </span>
            <span className="text-xs uppercase font-sans font-semibold tracking-widest text-[#B59465]">
              Interior
            </span>
          </a>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#192B21]/80"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-[#263D30] relative py-1 transition-colors whitespace-nowrap border-b-2 border-transparent hover:border-[#B59465]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA Button (Desktop) & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBookConsultation}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-medium tracking-wide text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] active:scale-[0.99] transition-all rounded-xs shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263D30] whitespace-nowrap"
            >
              Book a Consultation
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#192B21] hover:text-[#263D30] hover:bg-[#F5F1E9] rounded-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFDF9] border-b border-[#263D30]/15 px-4 pt-3 pb-6 shadow-lg animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3 py-2 text-base font-medium text-[#192B21] hover:bg-[#F5F1E9] hover:text-[#263D30] rounded-xs transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookConsultation();
                }}
                className="w-full py-2.5 px-4 text-center text-sm font-medium text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] rounded-xs transition-colors shadow-xs"
              >
                Book a Free Consultation
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
