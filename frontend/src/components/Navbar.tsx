import { useState } from 'react';
import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Globe } from 'lucide-react';
import {
  usePreferences,
  type CurrencyCode,
  type LanguageCode,
  type UnitSystem,
} from '../context/PreferencesContext';

interface NavbarProps {
  phone?: string;
}

export const Navbar: FC<NavbarProps> = ({ phone = '(645) 246-5248' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { currency, setCurrency, unitSystem, setUnitSystem, lang, setLang, t } = usePreferences();

  const navLinks = [
    { name: t.navHome, path: '/' },
    { name: t.navInventory, path: '/equipment' },
    { name: t.navServices, path: '/services' },
    { name: t.navTools, path: '/#buyer-tools' },
    { name: t.navAbout, path: '/about' },
    { name: t.navContact, path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0c121e] text-white shadow-xl transition-all border-t-2 border-amber-500">
      {/* Compact International Buyer Preferences Bar */}
      <div className="bg-[#070b13] border-b border-neutral-800/80 text-[10px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-2">
          <div className="hidden sm:flex items-center gap-1.5 text-neutral-400 font-semibold tracking-wider uppercase">
            <Globe className="w-3 h-3 text-amber-500" />
            <span>Medley, FL Yard • Shipping to 40+ Countries</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            {/* Language Switcher */}
            <div className="flex items-center gap-1">
              <span className="text-neutral-500 font-bold uppercase hidden sm:inline">Lang:</span>
              {(['en', 'es', 'pt'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-1.5 py-0.5 font-black uppercase tracking-wider cursor-pointer transition-colors ${
                    lang === code
                      ? 'bg-amber-500 text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <span className="text-neutral-700">|</span>

            {/* Currency Switcher */}
            <div className="flex items-center gap-1">
              <span className="text-neutral-500 font-bold uppercase hidden sm:inline">Curr:</span>
              {(['USD', 'EUR', 'CAD'] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-1.5 py-0.5 font-black uppercase tracking-wider cursor-pointer transition-colors ${
                    currency === c
                      ? 'text-amber-400 underline'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <span className="text-neutral-700">|</span>

            {/* Unit System Switcher */}
            <div className="flex items-center gap-1">
              {(['metric', 'imperial'] as UnitSystem[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnitSystem(u)}
                  className={`px-1.5 py-0.5 font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                    unitSystem === u
                      ? 'text-amber-400 underline'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {u === 'metric' ? 'kg/m³' : 'lbs/yd³'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Badge (Matching MITG Boxed Design from Screenshot 1 & 2) */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-amber-500 text-black font-black text-xl px-3 py-1 tracking-wider shadow-sm flex items-center justify-center">
              MITG
            </div>
            <div className="hidden sm:flex flex-col text-[11px] font-bold tracking-widest uppercase text-neutral-200 group-hover:text-amber-400 transition-colors leading-tight">
              <span>MACHINERY INTER TRADE</span>
              <span className="text-[9px] text-neutral-400 font-medium">GROUP INC.</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors py-1 ${
                  isActive(link.path)
                    ? 'text-amber-400 font-black'
                    : 'text-neutral-300 hover:text-amber-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right: Phone Hotline & Yellow CTA Button */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-2 text-xs font-bold text-neutral-200 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{phone}</span>
            </a>
            <Link
              to="/quote"
              className="bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider font-extrabold px-5 py-2.5 transition-all shadow-md active:translate-y-0.5"
            >
              {t.getQuote}
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center space-x-3">
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="p-2 text-amber-500 hover:text-amber-400"
              aria-label="Call Dispatch"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Safety Hazard Chevron Diagonal Stripe Divider */}
      <div className="hazard-stripe w-full" />

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#090e17] border-b border-neutral-800 px-4 pt-3 pb-6 space-y-3">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-xs font-bold tracking-wider uppercase ${
                  isActive(link.path)
                    ? 'text-amber-400 bg-[#162030] font-black'
                    : 'text-neutral-300 hover:text-white hover:bg-[#162030]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center justify-center gap-2 text-xs font-bold text-white py-2.5 border border-neutral-700 hover:border-amber-500"
            >
              <Phone className="w-4 h-4 text-amber-500" />
              <span>Call: {phone}</span>
            </a>
            <Link
              to="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider py-3 flex items-center justify-center font-black"
            >
              {t.getQuote}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
