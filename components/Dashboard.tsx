
import React from 'react';
import { Member, WeeklyReport, MemberRole } from '../types';
import { Bible } from './Bible';

interface DashboardProps {
  members: Member[];
  reports: WeeklyReport[];
}

export const Dashboard: React.FC<DashboardProps> = ({ members, reports }) => {
  const totalFinancial = reports.reduce((acc, curr) => acc + curr.total, 0);
  const coristasCount = members.filter(m => m.role === MemberRole.CORISTA).length;
  const leadersCount = members.filter(m => [MemberRole.PASTOR, MemberRole.DIRIGENTE, MemberRole.DIACONO].includes(m.role)).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Paroquianos" value={members.length} icon="🏛️" color="bg-indigo-600" />
        <StatCard title="Ministério Coral" value={coristasCount} icon="🎵" color="bg-pink-500" />
        <StatCard title="Corpo de Líderes" value={leadersCount} icon="✝️" color="bg-purple-500" />
        <StatCard 
            title="Total em Caixa" 
            value={`${totalFinancial.toLocaleString()} Kz`} 
            icon="💰" 
            color="bg-emerald-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Biblia Offline - Nova Seção */}
        <div className="lg:col-span-2 h-[450px]">
          <Bible />
        </div>

        {/* Resumo Financeiro Curto */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
            <span>📊</span> Actividade Recente
          </h3>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {reports.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-300 italic text-sm text-center p-8">
                Nenhum movimento financeiro registrado esta semana.
              </div>
            ) : (
              reports.slice(-5).reverse().map(report => (
                <div key={report.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-black text-indigo-900">{new Date(report.date).toLocaleDateString('pt-PT')}</span>
                    <span className="text-sm font-black text-emerald-600">+{report.total.toLocaleString()} Kz</span>
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold truncate">{report.notes || 'Dízimos e Ofertas do Culto'}</p>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
             <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-1">
                <span>Meta Mensal</span>
                <span>75%</span>
             </div>
             <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[75%]"></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string | number, icon: string, color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4 hover:shadow-md transition-shadow">
    <div className={`${color} text-white w-12 h-12 flex items-center justify-center rounded-xl text-2xl shadow-inner`}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
      <p className="text-xl font-black text-slate-800">{value}</p>
    </div>
  </div>
);
