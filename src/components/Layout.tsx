import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

import LogoImagePath from '../imgs/Logo.png';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Events', path: '/events' },
    { name: 'Stories', path: '/stories' },
    { name: 'Speakers', path: '/speakers' },
    { name: 'Resources', path: '/resources' },
    { name: 'Get Involved', path: '/get-involved' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-black bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 overflow-hidden relative flex items-center justify-center">
                <img src={LogoImagePath} alt="The Voice of Hope Logo" className="w-full h-full object-contain" onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}/>
                <Heart className="w-7 h-7 text-primary hidden" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-black leading-tight">The Voice of Hope</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium leading-none">No one faces struggles alone</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-semibold transition-colors hover:text-primary ${
                    location.pathname === link.path ? 'text-primary' : 'text-stone-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>  
            {/* Actions Nav */}
            <nav className="hidden lg:flex items-center gap-4">
              <Button asChild variant="outline" className="border-black text-black hover:bg-primary hover:border-primary hover:text-black rounded-full px-8 font-semibold transition-all">
                <Link to="/donate">Donate</Link>
              </Button>
              <Button asChild className="bg-black hover:bg-primary text-white hover:text-black rounded-full px-8 font-semibold shadow-md transition-all">
                <Link to="/contact">Support</Link>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-black hover:text-primary transition-colors"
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
              className="lg:hidden border-t border-stone-200 bg-white overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-10 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-lg font-bold tracking-tight py-1 ${
                      location.pathname === link.path
                        ? 'text-primary'
                        : 'text-black'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-4 mt-8">
                  <Button asChild variant="outline" className="w-full border-black text-black hover:bg-primary hover:border-primary hover:text-black rounded-full h-14 font-bold">
                    <Link to="/donate" onClick={() => setIsMenuOpen(false)}>Donate</Link>
                  </Button>
                  <Button asChild className="w-full bg-black hover:bg-primary text-white hover:text-black rounded-full h-14 font-bold shadow-lg">
                    <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Find Support</Link>
                  </Button>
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12">
                  <img src={LogoImagePath} alt="The Voice of Hope Logo" className="w-full h-full object-contain brightness-0 invert" onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}/>
                  <Heart className="w-8 h-8 text-primary hidden" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-3xl font-bold text-white tracking-tight leading-none">The Voice of Hope</span>
                  <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold mt-1">Mental Health Alliance</span>
                </div>
              </Link>
              <p className="text-stone-400 max-w-md leading-relaxed text-lg">
                Creating safe, structured spaces where people at every stage of life can speak openly, feel truly heard, and be connected to the support they need.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 uppercase tracking-widest text-xs border-l-2 border-primary pl-3">Navigation</h3>
              <ul className="space-y-4 text-stone-400 font-medium">
                <li><Link to="/about" className="hover:text-primary transition-colors">Our Mission</Link></li>
                <li><Link to="/programs" className="hover:text-primary transition-colors">Find a Space</Link></li>
                <li><Link to="/speakers" className="hover:text-primary transition-colors">Request a Speaker</Link></li>
                <li><Link to="/donate" className="hover:text-primary transition-colors">Support Our Work</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 uppercase tracking-widest text-xs border-l-2 border-primary pl-3">Contact</h3>
              <ul className="space-y-4 text-stone-400 font-medium">
                <li><Link to="/contact" className="hover:text-primary transition-colors">Get in Touch</Link></li>
                <li className="flex items-center gap-2">
                  <span className="text-white">Location</span> 
                  <span>Iowa City, IA</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-stone-500 font-medium uppercase tracking-tighter">
              © {new Date().getFullYear()} The Voice of Hope. Built with intention.
            </p>
            <p className="text-xs text-stone-500 max-w-sm text-center md:text-right italic">
              "No one faces their struggles alone. Carry the spirit forward."
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
