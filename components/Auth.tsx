
import React, { useState } from 'react';
import { MemberRole, ChoirGroup, User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<MemberRole>(MemberRole.MEMBRO);
  const [choirGroup, setChoirGroup] = useState<ChoirGroup>(ChoirGroup.NONE);
  const [error, setError] = useState('');

  const getUsers = (): User[] => {
    const saved = localStorage.getItem('ibd_users');
    return saved ? JSON.parse(saved) : [];
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getUsers();

    if (isRegistering) {
      if (users.find(u => u.username === username)) {
        setError('Este nome de usuário já existe.');
        return;
      }
      const newUser: User = {
        id: Date.now().toString(),
        username,
        password,
        role,
        choirGroup: role === MemberRole.CORISTA ? choirGroup : ChoirGroup.NONE
      };
      localStorage.setItem('ibd_users', JSON.stringify([...users, newUser]));
      onLogin(newUser);
    } else {
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Usuário ou senha incorretos.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl overflow-hidden relative z-10 p-8 md:p-12 animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center overflow-hidden border-4 border-amber-400 mb-8 shadow-2xl p-2">
            <img 
              src="https://raw.githubusercontent.com/ai-gen-images/logos/main/bom-deus-logo.png" 
              alt="Logo Bom Deus" 
              className="w-full h-full object-contain scale-125"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://img.icons8.com/color/96/world-globe.png';
              }}
            />
          </div>
          <h1 className="text-3xl font-black text-indigo-950 uppercase tracking-tighter">Igreja Bom Deus</h1>
          <p className="text-xs text-amber-500 font-black uppercase tracking-[0.3em] mt-1">Paróquia Clínica do Prenda</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <h2 className="text-xl font-black text-center text-slate-800 uppercase tracking-tight">
            {isRegistering ? 'Criar Conta de Acesso' : 'Entrar no Sistema'}
          </h2>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-black border border-red-100 animate-bounce">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-[0.2em] ml-2">Utilizador</label>
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full border-2 border-slate-100 rounded-2xl p-5 focus:border-indigo-500 outline-none transition-all font-black text-slate-700 bg-slate-50 focus:bg-white shadow-inner"
                placeholder="Introduza seu nome"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-[0.2em] ml-2">Palavra-passe</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border-2 border-slate-100 rounded-2xl p-5 focus:border-indigo-500 outline-none transition-all font-black text-slate-700 bg-slate-50 focus:bg-white shadow-inner"
                placeholder="••••••••"
                required
              />
            </div>

            {isRegistering && (
              <div className="space-y-5 animate-in slide-in-from-top-4 duration-300">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-[0.2em] ml-2">Função Paroquial</label>
                  <select 
                    value={role}
                    onChange={e => setRole(e.target.value as MemberRole)}
                    className="w-full border-2 border-slate-100 rounded-2xl p-5 focus:border-indigo-500 outline-none bg-slate-50 font-black text-slate-700 uppercase"
                  >
                    {Object.values(MemberRole).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                {role === MemberRole.CORISTA && (
                  <div>
                    <label className="block text-[10px] font-black text-amber-600 uppercase mb-3 tracking-[0.2em] text-center">Selecione seu Grupo Coral</label>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.values(ChoirGroup).filter(g => g !== ChoirGroup.NONE).map(group => (
                        <button
                          key={group}
                          type="button"
                          onClick={() => setChoirGroup(group)}
                          className={`px-3 py-3 rounded-xl text-[9px] font-black border-2 transition-all uppercase ${
                            choirGroup === group 
                              ? 'bg-amber-500 border-amber-600 text-indigo-950 shadow-md scale-95' 
                              : 'bg-white border-slate-100 text-slate-400 hover:border-amber-300'
                          }`}
                        >
                          {group.replace('Grupo Coral ', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="w-full bg-indigo-950 text-amber-400 font-black py-6 rounded-2xl shadow-xl transition-all active:scale-[0.98] uppercase text-xs tracking-[0.3em] mt-4 hover:bg-indigo-900 border border-indigo-800"
          >
            {isRegistering ? 'Concluir Cadastro' : 'Aceder Agora'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] hover:text-amber-500 transition-colors"
          >
            {isRegistering ? 'Já possui conta? Entrar' : 'Novo por aqui? Criar acesso'}
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 text-center text-[10px] font-black text-white/20 uppercase tracking-[0.5em] pointer-events-none">
         INFORGENIOS COPYRIGHT 2026
      </div>
    </div>
  );
};
