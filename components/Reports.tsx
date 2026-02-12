
import React, { useState } from 'react';
import { WeeklyReport } from '../types';

interface ReportsProps {
  reports: WeeklyReport[];
  setReports: React.Dispatch<React.SetStateAction<WeeklyReport[]>>;
}

export const Reports: React.FC<ReportsProps> = ({ reports, setReports }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showMonthlySummary, setShowMonthlySummary] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    offerings: 0,
    tithes: 0,
    specialDonations: 0,
    notes: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Number(formData.offerings) + Number(formData.tithes) + Number(formData.specialDonations);
    
    const newReport: WeeklyReport = {
      id: Date.now().toString(),
      date: formData.date,
      offerings: Number(formData.offerings),
      tithes: Number(formData.tithes),
      specialDonations: Number(formData.specialDonations),
      total: total,
      notes: formData.notes
    };

    setReports([...reports, newReport]);
    setFormData({ date: new Date().toISOString().split('T')[0], offerings: 0, tithes: 0, specialDonations: 0, notes: '' });
    setIsAdding(false);
  };

  const totals = reports.reduce((acc, curr) => ({
    off: acc.off + curr.offerings,
    tith: acc.tith + curr.tithes,
    spec: acc.spec + curr.specialDonations,
    total: acc.total + curr.total
  }), { off: 0, tith: 0, spec: 0, total: 0 });

  const shareReport = async () => {
    const text = `*RELATÓRIO FINANCEIRO - IGREJA BOM DEUS*\n` +
                 `_Paróquia Clínica do Prenda_\n\n` +
                 `*Totais Mensais:*\n` +
                 `- Ofertas: ${totals.off.toLocaleString()} Kz\n` +
                 `- Dízimos: ${totals.tith.toLocaleString()} Kz\n` +
                 `- Donativos: ${totals.spec.toLocaleString()} Kz\n` +
                 `*TOTAL GERAL: ${totals.total.toLocaleString()} Kz*\n\n` +
                 `Relatório gerado digitalmente pela Tesouraria e Relatórios.`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Relatório Financeiro IBD', text });
      } catch (err) {
        console.error(err);
      }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  const downloadPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 no-print">
        <div>
          <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Tesouraria e Relatórios</h3>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Gestão Financeira e Contabilística</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {showMonthlySummary && (
            <>
              <button 
                onClick={shareReport}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase flex items-center gap-2 hover:bg-emerald-700 shadow-lg shadow-emerald-500/20"
              >
                <span>📱</span> Partilhar
              </button>
              <button 
                onClick={downloadPDF}
                className="bg-indigo-900 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase flex items-center gap-2 hover:bg-indigo-950 shadow-lg shadow-indigo-500/20"
              >
                <span>📄</span> Gerar PDF
              </button>
            </>
          )}
          <button 
            onClick={() => setShowMonthlySummary(!showMonthlySummary)}
            className="bg-white border-2 border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-black transition-all active:scale-95 text-[10px] uppercase tracking-widest hover:border-indigo-300"
          >
            {showMonthlySummary ? 'Fechar Relatório' : 'Ver Geral Mensal'}
          </button>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="bg-amber-500 text-indigo-950 px-5 py-2.5 rounded-xl font-black transition-all shadow-lg shadow-amber-500/20 text-[10px] uppercase tracking-widest active:scale-95"
          >
            {isAdding ? 'Cancelar' : 'Novo Lançamento'}
          </button>
        </div>
      </div>

      {showMonthlySummary && (
        <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-6 md:p-12 shadow-2xl animate-in zoom-in-95 duration-300 print:shadow-none print:border-none">
          <div className="border-b-4 border-indigo-950 pb-8 mb-10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
             <div className="flex items-center gap-4">
                <img src="https://raw.githubusercontent.com/ai-gen-images/logos/main/bom-deus-logo.png" className="w-20 h-20 object-contain" alt="Logo" />
                <div>
                  <h4 className="text-3xl font-black text-indigo-950 uppercase tracking-tighter">Prestação de Contas</h4>
                  <p className="text-amber-500 font-black text-xs uppercase tracking-[0.3em]">Tesouraria e Relatórios Paroquial</p>
                </div>
             </div>
             <div className="text-right">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Ano Fiscal 2026</p>
                <p className="font-black text-indigo-900 uppercase text-lg">Clínica do Prenda</p>
             </div>
          </div>

          <div className="space-y-8">
            <div className="overflow-x-auto rounded-3xl border border-slate-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-indigo-950 text-white text-[10px] font-black uppercase tracking-widest">
                    <th className="px-6 py-5 text-left">Data do Culto</th>
                    <th className="px-6 py-5 text-right">Ofertas (Kz)</th>
                    <th className="px-6 py-5 text-right">Dízimos (Kz)</th>
                    <th className="px-6 py-5 text-right">Donativos (Kz)</th>
                    <th className="px-6 py-5 text-right">Total Acumulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reports.map((report) => (
                    <tr key={report.id} className="text-slate-700 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-5 font-black text-indigo-900">{new Date(report.date).toLocaleDateString('pt-PT')}</td>
                      <td className="px-6 py-5 text-right font-mono font-bold">{report.offerings.toLocaleString()}</td>
                      <td className="px-6 py-5 text-right font-mono font-bold">{report.tithes.toLocaleString()}</td>
                      <td className="px-6 py-5 text-right font-mono font-bold">{report.specialDonations.toLocaleString()}</td>
                      <td className="px-6 py-5 text-right font-black text-slate-900 font-mono bg-slate-50/50">{report.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-amber-500">
                  <tr className="font-black text-indigo-950 text-xl">
                    <td className="px-6 py-8 text-left uppercase text-xs tracking-[0.2em]">Balanço Final</td>
                    <td className="px-6 py-8 text-right">{totals.off.toLocaleString()}</td>
                    <td className="px-6 py-8 text-right">{totals.tith.toLocaleString()}</td>
                    <td className="px-6 py-8 text-right">{totals.spec.toLocaleString()}</td>
                    <td className="px-6 py-8 text-right text-indigo-950 font-black underline decoration-2">{totals.total.toLocaleString()} Kz</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-16">
               <div className="border-t-4 border-slate-100 pt-6 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Responsável pela Tesouraria</p>
                  <p className="text-sm font-black text-indigo-900 uppercase">Assinatura Digital Autorizada</p>
               </div>
               <div className="border-t-4 border-slate-100 pt-6 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Conselho de Pastores</p>
                  <p className="text-sm font-black text-indigo-900 uppercase">Validado para Auditoria 2026</p>
               </div>
            </div>
          </div>
        </div>
      )}

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white p-8 rounded-[2rem] border-2 border-indigo-100 shadow-xl space-y-4 no-print animate-in slide-in-from-top duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Data do Culto / Registro</label>
              <input 
                type="date" 
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none font-black bg-slate-50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Ofertas (Kz)</label>
              <input 
                type="number" 
                value={formData.offerings}
                onChange={e => setFormData({...formData, offerings: Number(e.target.value)})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none font-mono font-black bg-slate-50 transition-all"
                min="0"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Dízimos (Kz)</label>
              <input 
                type="number" 
                value={formData.tithes}
                onChange={e => setFormData({...formData, tithes: Number(e.target.value)})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none font-mono font-black bg-slate-50 transition-all"
                min="0"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Especiais (Kz)</label>
              <input 
                type="number" 
                value={formData.specialDonations}
                onChange={e => setFormData({...formData, specialDonations: Number(e.target.value)})}
                className="w-full border-2 border-slate-100 rounded-2xl p-4 focus:border-indigo-500 outline-none font-mono font-black bg-slate-50 transition-all"
                min="0"
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-indigo-950 text-amber-400 font-black py-6 rounded-2xl shadow-xl transition-all active:scale-[0.98] uppercase text-xs tracking-[0.2em] mt-2 hover:bg-indigo-900">
            Registar no Livro de Atas Financeiras
          </button>
        </form>
      )}

      {!showMonthlySummary && (
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden no-print">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase text-slate-400 font-black tracking-widest">
                <tr>
                  <th className="px-8 py-5">Data do Lançamento</th>
                  <th className="px-8 py-5">Ofertas</th>
                  <th className="px-8 py-5">Dízimos</th>
                  <th className="px-8 py-5">Especiais</th>
                  <th className="px-8 py-5 text-right">Total Líquido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reports.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-slate-300 font-black uppercase text-xs tracking-widest opacity-40">
                      Nenhum movimento financeiro registado.
                    </td>
                  </tr>
                ) : (
                  reports.slice().reverse().map(report => (
                    <tr key={report.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-8 py-6 font-black text-indigo-900">{new Date(report.date).toLocaleDateString('pt-PT')}</td>
                      <td className="px-8 py-6 text-slate-600 font-mono font-bold">{report.offerings.toLocaleString()}</td>
                      <td className="px-8 py-6 text-slate-600 font-mono font-bold">{report.tithes.toLocaleString()}</td>
                      <td className="px-8 py-6 text-slate-600 font-mono font-bold">{report.specialDonations.toLocaleString()}</td>
                      <td className="px-8 py-6 text-right font-black text-emerald-600 font-mono text-lg">
                        {report.total.toLocaleString()} Kz
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
