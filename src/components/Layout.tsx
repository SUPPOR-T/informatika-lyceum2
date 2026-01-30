import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Monitor, Heart, Image, Cpu, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navItems = [
  {
    path: '/',
    label: 'Головна',
    icon: Monitor
  },
  {
    path: '/tasks/1-4',
    label: '1-4 Класи',
    icon: BookOpen
  },
  {
    path: '/tasks/5-8',
    label: '5-8 Класи',
    icon: BookOpen
  },
  {
    path: '/tasks/9-11',
    label: '9-11 Класи',
    icon: BookOpen
  },
  {
    path: '/ai-tools',
    label: 'AI Інструменти',
    icon: Cpu
  },
  {
    path: '/gallery',
    label: 'Галерея',
    icon: Image
  }];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-200">
                <Monitor size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                Тиждень<span className="text-brand-orange">Інформатики</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) =>
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${isActive(item.path) ? 'text-brand-teal bg-brand-teal/10' : 'text-slate-600 hover:text-brand-orange hover:bg-orange-50'}`}>

                  {item.label}
                  {isActive(item.path) &&
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full border-2 border-brand-teal/20"
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30
                  }} />

                }
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle menu">

                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen &&
          <motion.div
            initial={{
              opacity: 0,
              height: 0
            }}
            animate={{
              opacity: 1,
              height: 'auto'
            }}
            exit={{
              opacity: 0,
              height: 0
            }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden">

              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) =>
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium ${isActive(item.path) ? 'bg-brand-teal/10 text-brand-teal' : 'text-slate-600 hover:bg-slate-50'}`}>

                    <item.icon size={20} />
                    {item.label}
                  </Link>
              )}
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="w-full">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center text-white">
              <Monitor size={18} />
            </div>
            <span className="font-semibold text-slate-700">
              Тиждень Інформатики 2026
            </span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-right">
            Створено з{' '}
            <Heart
              size={14}
              className="inline text-red-500 mx-1 fill-current" />
            {' '}
            для учнів України
          </p>
        </div>
      </footer>
    </div>);

}