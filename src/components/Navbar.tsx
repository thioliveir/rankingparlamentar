'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  FileText, 
  User, 
  Menu, 
  X, 
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  sphere: 'state' | 'federal';
  onSphereChange: (sphere: 'state' | 'federal') => void;
}

const NAV_ITEMS = [
  { id: 'transparency', label: 'Projetos de Lei', icon: FileText },
  { id: 'ranking', label: 'Ranking Municipalista', icon: BarChart3 },
  { id: 'deputy', label: 'Perfil do Deputado', icon: User }
];

export function Navbar({ activeSection, onNavigate, sphere, onSphereChange }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onNavigate('ranking')}>
            {/* Desktop Logo */}
            <img 
              src="/logo_amm_branca.svg" 
              alt="AMM" 
              className="hidden sm:block h-10 w-auto group-hover:scale-110 transition-transform duration-300"
            />
            {/* Mobile Logo */}
            <img 
              src="/logo_amm_mobile.webp" 
              alt="AMM" 
              className="block sm:hidden h-10 w-auto group-hover:scale-110 transition-transform duration-300"
            />
            <div className="border-l border-slate-800/50 pl-3 py-0.5 shrink-0">
              <h1 className="text-white font-black tracking-tighter text-xs sm:text-sm leading-none uppercase">
                Ranking Parlamentar
              </h1>
              <p className="text-indigo-400 font-bold tracking-tighter text-[10px] sm:text-xs uppercase mt-1">
                Municipalista Mineiro
              </p>
            </div>
          </div>

            {/* Navigation Items Group */}
            <div className="hidden lg:flex flex-1 items-center justify-end gap-3 ml-8 min-w-0">
              {/* Esfera Switcher - Compacted */}
              <div className="flex items-center bg-slate-900/50 rounded-2xl p-1 border border-slate-800/50 shrink-0">
                <button 
                  onClick={() => onSphereChange('state')} 
                  className={cn(
                    "px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                    sphere === 'state' 
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                      : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  Estadual
                </button>
                <button 
                  onClick={() => onSphereChange('federal')} 
                  className={cn(
                    "px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all",
                    sphere === 'federal'
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                      : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  Federal
                </button>
              </div>

              {/* Main Nav Items - Compacted */}
              <div className="flex items-center gap-1 bg-slate-900/30 p-1 rounded-2xl border border-slate-800/20 shrink-0">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={cn(
                      "px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 relative overflow-hidden group",
                      activeSection === item.id 
                        ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20" 
                        : "text-slate-400 hover:text-white hover:bg-slate-800/80"
                    )}
                  >
                    <item.icon className={cn("w-3.5 h-3.5 transition-transform group-hover:scale-110", activeSection === item.id ? "text-white" : "text-slate-500 group-hover:text-white")} />
                    <span className="hidden xl:inline">{item.label}</span>
                    {activeSection === item.id && <span className="xl:hidden">{item.label}</span>}
                  </button>
                ))}
              </div>
            </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800/50 absolute top-20 left-0 w-full shadow-2xl"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {/* Mobile Esfera Switcher */}
              <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50">
                <button 
                  onClick={() => onSphereChange('state')}
                  className={cn(
                    "py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    sphere === 'state' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500"
                  )}
                >
                  Estadual
                </button>
                <button 
                  onClick={() => onSphereChange('federal')}
                  className={cn(
                    "py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    sphere === 'federal' ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500"
                  )}
                >
                  Federal
                </button>
              </div>

              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-5 py-4 rounded-2xl flex items-center justify-between group transition-all",
                    activeSection === item.id 
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10" 
                      : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-lg", activeSection === item.id ? "bg-indigo-500/50" : "bg-slate-900")}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
