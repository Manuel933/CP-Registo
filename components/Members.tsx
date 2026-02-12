
import React, { useState } from 'react';
import { Member, MemberRole, ChoirGroup, User } from '../types';

interface MembersProps {
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  currentUser: User;
}

export const Members: React.FC<MembersProps> = ({ members, setMembers, currentUser }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: MemberRole.MEMBRO,
    choirGroup: ChoirGroup.NONE,
    phone: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const newMember: Member = {
      id: Date.now().toString(),
      name: formData.name,
      role: formData.role,
      choirGroup: formData.role === MemberRole.CORISTA ? formData.choirGroup : ChoirGroup.NONE,
      phone: formData.phone,
      joinDate: new Date().toLocaleDateString('pt-PT')
    };

    setMembers([...members, newMember]);
    setFormData({ name: '', role: MemberRole.MEMBRO, choirGroup: ChoirGroup.NONE, phone: '' });
    setIsAdding(false);
  };

  const canRemove = (member: Member) => {
    // Regra de Privatização:
    // 1. Dirigentes podem remover tudo.
    // 2. Outros usuários podem remover registros do seu próprio departamento.
    if (currentUser.role === MemberRole.DIRIGENTE) return true;
    if (currentUser.role === member.role) {
      if (member.role === MemberRole.CORISTA) {
        return currentUser.choirGroup === member.choirGroup;
      }
      return true;
    }
    return false;
  };

  const deleteMember = (member: Member) => {
    if (!canRemove(member)) {
      alert(`🔒 Acesso Privatizado: Apenas usuários com a função de ${MemberRole.DIRIGENTE} ou do mesmo grupo podem remover.`);
      return;
    }
    if (confirm(`Remover ${member.name}? Esta acção não pode ser desfeita.`)) {
      setMembers(members.filter(m => m.id !== member.id));
    }
  };

  const renderMemberTable = (filteredMembers: Member[], title: string, groupColor: string = "bg-indigo-50 text-indigo-900") => (
    <div className="mb-8 print:mb-4">
      <div className={`flex justify-between items-center px-4 py-3 rounded-t-xl border-x border-t border-slate-200 ${groupColor}`}>
        <h4 className="text-xs font-black uppercase tracking-wider">{title}</h4>
        <span className="text-[10px] font-black opacity-60 bg-white/30 px-2 py-0.5 rounded-full no-print">{filteredMembers.length} Registros</span>
      </div>
      <div className="bg-white border border-slate-200 rounded-b-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase">Nome</th>
              <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase">Contacto</th>
              <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase text-right no-print">Acção</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-slate-300 italic text-sm">Nenhum registro encontrado.</td>
              </tr>
            ) : (
              filteredMembers.map(member => (
                <tr key={member.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-400 no-print font-black">
                      {member.name[0].toUpperCase()}
                    </div>
                    {member.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm font-mono">{member.phone || 'Sem contacto'}</td>
                  <td className="px-6 py-4 text-right no-print">
                    <button 
                      onClick={() => deleteMember(member)}
                      className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-lg transition-all ${
                        canRemove(member) 
                          ? 'text-red-500 hover:bg-red-50' 
                          : 'text-slate-300 cursor-not-allowed opacity-30'
                      }`}
                    >
                      {canRemove(member) ? '❌ Remover' : '🔒 Privado'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center no-print">
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">Base de Dados Paroquial</h3>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Controle de Membros da Clínica do Prenda</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase shadow-xl transition-all active:scale-95"
        >
          {isAdding ? 'Cancelar' : 'Novo Registro'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white p-8 rounded-3xl border-2 border-indigo-100 shadow-2xl space-y-6 no-print animate-in slide-in-from-top duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Nome Completo</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none transition-all font-bold text-slate-700 bg-slate-50"
                placeholder="Ex: João Baptista da Silva"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Departamento</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as MemberRole})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none bg-slate-50 font-bold text-slate-700 uppercase"
              >
                {Object.values(MemberRole).map(role => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Telemóvel</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none font-bold text-slate-700 bg-slate-50"
                placeholder="9xx xxx xxx"
              />
            </div>
          </div>

          {formData.role === MemberRole.CORISTA && (
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-200">
              <label className="block text-[10px] font-black text-slate-800 mb-4 uppercase text-center tracking-widest">Grupo Coral</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {Object.values(ChoirGroup).filter(g => g !== ChoirGroup.NONE).map(group => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setFormData({...formData, choirGroup: group})}
                    className={`px-4 py-3 rounded-xl text-[10px] font-black border-2 transition-all uppercase ${
                      formData.choirGroup === group 
                        ? 'bg-amber-500 border-amber-600 text-white shadow-lg' 
                        : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {group.replace('Grupo Coral ', '')}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button type="submit" className="w-full bg-indigo-950 text-white font-black py-5 rounded-2xl shadow-xl uppercase text-xs tracking-widest active:scale-95 transition-all">
            Salvar Registro de Membro
          </button>
        </form>
      )}

      <div className="space-y-8">
        {/* Seções Organizadas */}
        {renderMemberTable(members.filter(m => [MemberRole.PASTOR, MemberRole.DIRIGENTE, MemberRole.DIACONO].includes(m.role)), "Liderança Ministerial", "bg-indigo-900 text-white")}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {renderMemberTable(members.filter(m => m.role === MemberRole.COMITE_7), "Comité de 7", "bg-amber-100 text-amber-900")}
          {renderMemberTable(members.filter(m => m.role === MemberRole.COMITE_12), "Comité de 12", "bg-amber-600 text-white")}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {renderMemberTable(members.filter(m => m.role === MemberRole.PROTOCOLO), "Protocolo", "bg-emerald-50 text-emerald-900")}
          {renderMemberTable(members.filter(m => m.role === MemberRole.IMPRENSA), "Imprensa", "bg-blue-50 text-blue-900")}
          {renderMemberTable(members.filter(m => m.role === MemberRole.APOIO), "Apoio Paroquial", "bg-slate-100 text-slate-900")}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {renderMemberTable(members.filter(m => m.role === MemberRole.CRIANCAS), "Departamento Infantil", "bg-pink-100 text-pink-900")}
           {renderMemberTable(members.filter(m => m.role === MemberRole.COMITE_COROS), "Comité dos Coros", "bg-purple-100 text-purple-900")}
        </div>

        <div className="mt-12 pt-8 border-t-4 border-slate-100">
          <h3 className="text-xl font-black text-slate-800 mb-8 uppercase flex items-center gap-3">
             <span className="text-2xl">🎵</span> Departamentos Corais
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.values(ChoirGroup).filter(g => g !== ChoirGroup.NONE).map(group => (
              renderMemberTable(members.filter(m => m.role === MemberRole.CORISTA && m.choirGroup === group), group, "bg-slate-800 text-amber-400")
            ))}
          </div>
        </div>

        {renderMemberTable(members.filter(m => m.role === MemberRole.MEMBRO), "Membros Gerais", "bg-slate-50 text-slate-600")}
      </div>
    </div>
  );
};
