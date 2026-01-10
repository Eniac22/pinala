import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ShoppingBag, Menu, X, Instagram, Facebook, MapPin, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import WhatsAppWidget from './WhatsAppWidget';

export default function Layout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'New Arrivals', path: '/' },
    //{ name: 'Girls', path: '/catalog?category=girls' },
    { name: 'Boys', path: '/catalog?category=boys' },
    //{ name: 'Infants', path: '/catalog?category=infants' },
    { name: 'Visit Store', path: '/visit-us' },
  ];

  return (
  <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-900 selection:text-white">
      {/* Announcement Bar */}
      <div className="bg-gray-900 text-white text-xs tracking-widest py-2 text-center uppercase font-medium">
        Online Store Opening Soon | Visit us in Kozhikode
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link to={createPageUrl('Home')} className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-4xl font-bold tracking-widest">
              <span className="square-peg-regular">Pinala</span>
            </h1>
            <span className="hidden md:inline-block text-[0.6rem] md:text-xs tracking-[0.3em] text-gray-500 font-medium festive-regular">Premium Fashion</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path.startsWith('/') ? link.path : createPageUrl(link.path)}
                className="text-sm font-medium tracking-wide hover:text-gray-500 transition-colors uppercase relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-900 transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:text-gray-500 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-gray-500 transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className="fixed inset-0 z-50 bg-white md:hidden"
          >
            <div className="flex justify-end p-4">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col items-center gap-8 mt-12">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path.startsWith('/') ? link.path : createPageUrl(link.path)}
                  className="text-xl font-medium tracking-widest uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100 mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold tracking-widest mb-2"><span className="square-peg-regular">Pinala</span></h3>
                <p className="text-xs tracking-[0.2em] text-gray-500 uppercase square-peg-regular">Pinala Premium Fashion</p>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Curating international standard premium wear for the little ones. 
                Where comfort meets luxury.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Shop</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="#" className="hover:text-gray-900">New Arrivals</Link></li>
                <li><Link to="#" className="hover:text-gray-900">Boys Collection</Link></li>
                {/* <li><Link to="#" className="hover:text-gray-900">Girls Collection</Link></li> */}
                <li><Link to="#" className="hover:text-gray-900">Accessories</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Customer Care</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="#" className="hover:text-gray-900">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-gray-900">Size Guide</Link></li>
                <li><Link to="#" className="hover:text-gray-900">Store Location</Link></li>
                <li><Link to="#" className="hover:text-gray-900">Returns & Exchanges</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Visit Us</h4>
              <div className="space-y-4 text-sm text-gray-500">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <p><span className="square-peg-regular">Pinala Premium Fashion</span><br/>Kozhikode, Kerala<br/>India</p>
                </div>
                <div className="flex gap-4 mt-6">
                  <a href="#" className="p-2 bg-white border rounded-full hover:bg-gray-900 hover:text-white transition-all">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-2 bg-white border rounded-full hover:bg-gray-900 hover:text-white transition-all">
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} <span className="square-peg-regular">Pinala</span>. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Live Chat Widget */}
      <WhatsAppWidget 
        phoneNumber="918129952555"
        businessName="Pinala"
      />
    </div>
  );
}

