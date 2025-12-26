
import React, { useState } from 'react';
import { Sparkles, Crown, Menu, X, LogOut, User, LogIn } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  onNavigate: (section: string) => void;
  isPremium?: boolean;
  user?: { name: string, userId: string } | null;
  onLogout?: () => void;
  onLogin?: () => void;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, isPremium = false, user, onLogout, onLogin, activeTab = 'Home' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const navStructure = [
    { label: 'Home', action: () => handleNavClick('Home') },
    { 
      label: 'About', 
      isDropdown: true,
      items: [
        { label: 'Features', action: () => handleNavClick('Features') },
        { label: 'Pricing', action: () => handleNavClick('Pricing') },
        { label: 'Project Report', action: () => handleNavClick('Project Report') }, 
        { label: 'Information', action: () => handleNavClick('Information') }
      ]
    },
    { label: 'Gallery', action: () => handleNavClick('Gallery') },
    { label: 'Tools', action: () => handleNavClick('Tools') },
  ];

  return (
    <>
      <header className="w-full py-4 md:py-6 flex justify-between items-center px-6 md:px-12 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 shadow-2xl">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => handleNavClick('Home')}>
          <Logo className="w-10 h-10 md:w-12 md:h-12" />
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-black flex items-center gap-2">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-text-shimmer">
                KrishnaLense.AI
              </span>
              {isPremium && <Crown className="w-4 h-4 text-amber-500 fill-amber-500" />}
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">By Dr. Krishna Karoo</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navStructure.map((item, idx) => {
            if (item.isDropdown && item.items) {
               return (
                 <div key={idx} className="relative group/dropdown" onMouseEnter={() => setActiveDropdown(item.label)} onMouseLeave={() => setActiveDropdown(null)}>
                    <button className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                       {item.label}
                       <ChevronDownIcon className="w-3 h-3" />
                    </button>
                    {activeDropdown === item.label && (
                       <div className="absolute top-full left-0 pt-2 w-48">
                          <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-1">
                             {item.items.map((sub, sIdx) => (
                                <button key={sIdx} onClick={sub.action} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
                                   {sub.label}
                                </button>
                             ))}
                          </div>
                       </div>
                    )}
                 </div>
               );
            }
            return (
              <button key={idx} onClick={item.action} className={`text-sm font-medium transition-colors ${activeTab === item.label ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                {item.label}
              </button>
            );
          })}
          
          <div className="h-6 w-px bg-slate-700 mx-2"></div>

          {user ? (
            <div className="flex items-center gap-4">
               <span className="text-xs font-bold text-white hidden lg:inline">{user.name}</span>
               <button onClick={onLogout} title="Logout" className="text-slate-400 hover:text-red-400"><LogOut className="w-5 h-5" /></button>
            </div>
          ) : (
             <button onClick={onLogin} className="px-4 py-2 bg-slate-800 text-white rounded-full text-sm font-bold border border-slate-700 hover:bg-slate-700 transition-colors">
               Login
             </button>
          )}
        </nav>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
           {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>
    </>
  );
};

const ChevronDownIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
);
