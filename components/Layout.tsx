
import React from 'react';
import { MemberRole, ChoirGroup, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  currentUser: User;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, currentUser, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Painel Principal', icon: '📊' },
    { id: 'members', label: 'Membros e Coristas', icon: '👥' },
    { id: 'reports', label: 'Tesouraria e Relatórios', icon: '💰' },
    { id: 'notes', label: 'Bloco de Notas', icon: '📝' },
  ];

  const Logo = () => (
    <div className="flex items-center space-x-3">
      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-amber-400 shadow-md">
        <img 
          src="https://raw.githubusercontent.com/ai-gen-images/logos/main/bom-deus-logo.png" 
          alt="Logo Bom Deus" 
          className="w-full h-full object-contain scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://img.icons8.com/color/96/world-globe.png';
          }}
        />
      </div>
      <div>
        <h1 className="text-lg font-black leading-none text-indigo-950">Igreja Bom Deus</h1>
        <p className="text-[10px] text-amber-500 uppercase tracking-widest font-black">Clínica do Prenda</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Sidebar - Desktop apenas */}
      <aside className="w-72 bg-indigo-950 text-white flex flex-col hidden md:flex border-r border-indigo-900 print:hidden shadow-2xl relative z-20">
        <div className="p-8 border-b border-indigo-900/50 bg-indigo-950/50 backdrop-blur-sm">
          <Logo />
        </div>
        <nav className="flex-1 p-6 space-y-2 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-5 py-4 rounded-2xl transition-all flex items-center space-x-4 group ${
                activeTab === item.id 
                  ? 'bg-amber-500 text-indigo-950 shadow-xl shadow-amber-500/20 font-black scale-[1.02]' 
                  : 'text-indigo-200 hover:bg-white/5 hover:translate-x-1'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm uppercase tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-6 bg-indigo-900/40 m-4 rounded-[2rem] border border-indigo-800/50">
           <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-black text-indigo-950 text-sm shadow-inner">
                 {currentUser.username[0].toUpperCase()}
              </div>
              <div className="overflow-hidden">
                 <p className="text-xs font-black text-white truncate uppercase">{currentUser.username}</p>
                 <p className="text-[9px] text-amber-400 font-bold uppercase truncate opacity-80">{currentUser.role}</p>
              </div>
           </div>
           <button 
             onClick={onLogout}
             className="w-full py-3 rounded-xl bg-indigo-800 hover:bg-red-600 text-[10px] font-black uppercase tracking-[0.2em] transition-all border border-indigo-700 active:scale-95"
           >
             Sair
           </button>
        </div>

        <div className="p-8 text-[10px] text-indigo-400 border-t border-indigo-900/50 text-center uppercase tracking-[0.3em] font-black">
          INFORGENIOS <span className="text-amber-500">COPY RIGHT</span> 2026
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 md:px-10 py-5 flex items-center justify-between shadow-sm z-10 print:hidden">
          <div className="flex items-center space-x-4">
            <div className="md:hidden"><Logo /></div>
            <div className="hidden md:block">
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">
                {menuItems.find(i => i.id === activeTab)?.label}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
             <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sessão</p>
                <p className="text-sm font-black text-indigo-600 uppercase">{currentUser.username}</p>
             </div>
             <button 
               onClick={onLogout}
               className="md:hidden w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-xl hover:bg-red-50 hover:text-red-500 transition-all border border-slate-200"
               title="Sair"
             >
               🚪
             </button>
          </div>
        </header>

        {/* Menu de Navegação Superior (Mobile Only) - RELOCADO PARA CIMA */}
        <div className="md:hidden bg-indigo-950 text-white px-2 py-2 flex justify-around items-center border-b border-indigo-800 z-20 shadow-lg no-print">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 transition-all flex-1 py-2 rounded-xl ${
                activeTab === item.id 
                  ? 'text-amber-400 bg-white/5 shadow-inner' 
                  : 'text-indigo-400 opacity-70'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[8px] font-black uppercase tracking-tighter whitespace-nowrap">
                {item.id === 'reports' ? 'Finanças' : item.label.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-10 print:p-0 print:overflow-visible bg-slate-50/50">
          {children}
          
          {/* Rodapé Mobile */}
          <div className="md:hidden mt-10 mb-6 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] no-print">
             INFORGENIOS <span className="text-amber-400">COPY RIGHT</span> 2026
          </div>
        </div>
      </main>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          main { overflow: visible !important; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
};
