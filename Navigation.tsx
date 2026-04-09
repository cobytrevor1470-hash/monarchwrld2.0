import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-8 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="font-heading font-bold text-xl text-text-primary tracking-tight">
          monarchwrld
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#dashboard"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Dashboard
          </a>
          <a
            href="#pricing"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Pricing
          </a>
          <a
            href="#security"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Security
          </a>
          <a
            href="#support"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Support
          </a>
        </div>

        {/* CTA */}
        <Button className="btn-primary text-sm">Start Mining</Button>
      </div>
    </nav>
  );
}
