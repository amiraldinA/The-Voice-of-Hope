import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs & Spaces', path: '/programs' },
    { name: 'Events', path: '/events' },
    { name: 'Stories of Hope', path: '/stories' },
    { name: 'Speakers', path: '/speakers' },
    { name: 'Resources', path: '/resources' },
    { name: 'Get Involved', path: '/get-involved' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-[#FAFAF9]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#FAFAF9]/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 overflow-hidden relative flex items-center justify-center">
                <img src="/Logo.png" alt="The Voice of Hope Logo" className="w-full h-full object-contain" onError={(e) => {
                  // Fallback to Heart icon if logo is not uploaded to public yet
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}/>
                <Heart className="w-6 h-6 text-primary hidden" />
              </div>
              <span className="font-serif text-xl font-semibold text-stone-900">The Voice of Hope</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === link.path ? 'text-primary' : 'text-stone-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>  
            {/* Actions Nav */}
            <nav className="hidden md:flex items-center gap-4">
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-6">
                <Link to="/donate">Donate</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
                <Link to="/contact">Find Support</Link>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-stone-600 hover:text-stone-900"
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
              className="md:hidden border-t border-stone-200 bg-white overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-base font-medium p-2 rounded-md ${
                      location.pathname === link.path
                        ? 'bg-primary/10 text-primary'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 mt-4">
                  <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full">
                    <Link to="/donate" onClick={() => setIsMenuOpen(false)}>Donate</Link>
                  </Button>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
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
      <footer className="bg-stone-900 text-stone-300 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 md:w-10 md:h-10">
                  <img src="/Logo.png" alt="The Voice of Hope Logo" className="w-full h-full object-contain" onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}/>
                  <Heart className="w-6 h-6 text-primary-light hidden" />
                </div>
                <span className="font-serif text-2xl font-semibold text-white">The Voice of Hope</span>
              </Link>
              <p className="text-stone-400 max-w-md leading-relaxed">
                Creating safe, structured spaces where people at every stage of life can speak openly, feel truly heard, and be connected to the support they need.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4 tracking-wider uppercase text-sm">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/programs" className="hover:text-white transition-colors">Programs & Spaces</Link></li>
                <li><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></li>
                <li><Link to="/get-involved" className="hover:text-white transition-colors">Get Involved</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4 tracking-wider uppercase text-sm">Connect</h3>
              <ul className="space-y-3">
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li className="text-stone-400">Iowa City, IA</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-500">
              © {new Date().getFullYear()} The Voice of Hope. All rights reserved.
            </p>
            <p className="text-sm text-stone-500">
              No one should have to face their struggles alone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
