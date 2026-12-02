import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import {
  ORG_NAME,
  ORG_EIN,
  FACEBOOK_URL,
  VENMO_URL,
  VENMO_HANDLE,
} from '../lib/org';
import LogoImagePath from '../imgs/Logo.png';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Resources', path: '/resources' },
    { name: 'Get Involved', path: '/get-involved' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-black bg-white">
      {/* Top Navigation — 3-zone contract */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-8">
            {/* Zone 1: Brand wordmark (single-line) */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="w-10 h-10 overflow-hidden relative flex items-center justify-center shrink-0">
                <img
                  src={LogoImagePath}
                  alt="The Voice of Hope Network Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <Heart className="w-6 h-6 text-black hidden" />
              </div>
              <span className="font-serif text-lg sm:text-xl font-bold text-black tracking-tight whitespace-nowrap">
                {ORG_NAME}
              </span>
            </Link>

            {/* Zone 2: Clean single-line navigation links */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7"
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 ${
                      isActive
                        ? 'text-black border-[#FFCD00]'
                        : 'text-stone-600 border-transparent hover:text-black hover:border-stone-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Single primary CTA */}
            <div className="hidden lg:flex items-center shrink-0">
              <Button
                asChild
                className="bg-black hover:bg-[#FFCD00] text-white hover:text-black rounded-full px-7 h-10 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <Link to="/donate">Donate</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className="lg:hidden p-2.5 text-black hover:text-stone-600 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-stone-200 bg-white overflow-hidden shadow-xl"
            >
              <div className="px-6 py-8 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-lg font-medium py-1 ${
                      location.pathname === link.path
                        ? 'text-black underline decoration-[#FFCD00] decoration-2 underline-offset-4'
                        : 'text-stone-700 hover:text-black'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
                  <Button
                    asChild
                    className="w-full bg-black hover:bg-[#FFCD00] text-white hover:text-black rounded-full h-12 font-semibold"
                  >
                    <Link to="/donate" onClick={() => setIsMenuOpen(false)}>
                      Donate via Venmo
                    </Link>
                  </Button>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-stone-700 hover:text-black"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    Follow us on Facebook
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            <div className="md:col-span-6">
              <Link to="/" className="inline-flex items-center gap-3 mb-6">
                <div className="w-11 h-11 shrink-0">
                  <img
                    src={LogoImagePath}
                    alt="The Voice of Hope Network Logo"
                    className="w-full h-full object-contain brightness-0 invert"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <Heart className="w-7 h-7 text-[#FFCD00] hidden" />
                </div>
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  {ORG_NAME}
                </span>
              </Link>
              <p className="text-stone-300 max-w-xl leading-relaxed text-base mb-5">
                Connecting our community through shared events, mental health awareness, and scholarships for the next generation of helpers and healers.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-400">
                <span>Iowa City, IA</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">EIN: {ORG_EIN}</span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans font-semibold text-white mb-5 text-sm tracking-wide">
                Navigation
              </h3>
              <ul className="space-y-3.5 text-sm text-stone-400">
                <li>
                  <Link to="/about" className="hover:text-[#FFCD00] transition-colors">
                    About &amp; Mission
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-[#FFCD00] transition-colors">
                    Community Events
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-[#FFCD00] transition-colors">
                    Mental Health Resources
                  </Link>
                </li>
                <li>
                  <Link to="/get-involved" className="hover:text-[#FFCD00] transition-colors">
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link to="/donate" className="hover:text-[#FFCD00] transition-colors">
                    Donate
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans font-semibold text-white mb-5 text-sm tracking-wide">
                Connect &amp; Network
              </h3>
              <ul className="space-y-3.5 text-sm text-stone-400">
                <li>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#FFCD00] transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4 shrink-0" />
                    <span>Facebook Community</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={VENMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#FFCD00] transition-colors"
                  >
                    <span>Venmo: {VENMO_HANDLE}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FFCD00] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
            <p>
              © {new Date().getFullYear()} {ORG_NAME}. All rights reserved.
            </p>
            <p className="italic text-stone-400">
              In loving memory of Gregg Bentler.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
