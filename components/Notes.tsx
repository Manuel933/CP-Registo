
import React, { useState } from 'react';
import { Note } from '../types';

interface NotesProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}

export const Notes: React.FC<NotesProps> = ({ notes, setNotes }) => {
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Nova Anotação',
      content: '',
      updatedAt: new Date().toLocaleString('pt-PT')
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const updateNote = (id: string, field: 'title' | 'content', value: string) => {
    const updated = notes.map(n => 
      n.id === id ? { ...n, [field]: value, updatedAt: new Date().toLocaleString('pt-PT') } : n
    );
    setNotes(updated);
    if (activeNote?.id === id) {
      setActiveNote({ ...activeNote, [field]: value });
    }
  };

  const deleteNote = (id: string) => {
    if (confirm('Deseja excluir esta nota?')) {
      setNotes(notes.filter(n => n.id !== id));
      if (activeNote?.id === id) setActiveNote(null);
    }
  };

  const shareNote = async () => {
    if (!activeNote) return;
    const text = `*${activeNote.title.toUpperCase()}*\n` +
                 `_Igreja Bom Deus - Clínica do Prenda_\n\n` +
                 `${activeNote.content}\n\n` +
                 `_Actualizado em: ${activeNote.updatedAt}_`;

    if (navigator.share) {
      try {
        await navigator.share({ title: activeNote.title, text });
      } catch (err) { console.error(err); }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-12rem)] gap-6">
      {/* Sidebar de Notas - Oculta na impressão */}
      <div className="lg:w-1/3 bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden no-print">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h4 className="font-black text-slate-700 uppercase text-xs tracking-widest">Notas Paroquiais</h4>
          <button 
            onClick={createNewNote}
            className="bg-indigo-600 text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase shadow-sm"
          >
            + Criar
          </button>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {notes.length === 0 ? (
            <div className="p-8 text-center text-slate-300 italic text-sm">Nenhuma nota gravada.</div>
          ) : (
            notes.map(note => (
              <div 
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`p-5 cursor-pointer hover:bg-indigo-50/50 transition-colors border-l-4 ${activeNote?.id === note.id ? 'bg-indigo-50/50 border-indigo-600' : 'border-transparent'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h5 className="font-bold text-slate-800 truncate">{note.title}</h5>
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                    className="text-slate-200 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase">
                   <span>{note.updatedAt.split(',')[0]}</span>
                   <span className="truncate max-w-[100px] opacity-60 font-medium lowercase italic">{note.content}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor de Notas */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col print:border-none print:shadow-none">
        {activeNote ? (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/20 no-print">
               <div className="flex gap-2">
                  <button onClick={shareNote} className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 border border-emerald-100 hover:bg-emerald-100">
                    <span>📱</span> Partilhar
                  </button>
                  <button onClick={() => window.print()} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 border border-blue-100 hover:bg-blue-100">
                    <span>📄</span> PDF
                  </button>
               </div>
               <p className="text-[10px] text-slate-300 font-bold uppercase">{activeNote.updatedAt}</p>
            </div>
            
            <div className="flex flex-col flex-1 p-8 print:p-0">
               {/* Cabeçalho exclusivo para impressão */}
               <div className="hidden print:block mb-10 border-b-2 border-slate-100 pb-4">
                  <h2 className="text-3xl font-black text-indigo-950 uppercase">{activeNote.title}</h2>
                  <p className="text-xs font-bold text-slate-400 mt-2">Igreja Bom Deus - Clínica do Prenda | Data: {activeNote.updatedAt}</p>
               </div>

               <input 
                type="text"
                value={activeNote.title}
                onChange={(e) => updateNote(activeNote.id, 'title', e.target.value)}
                className="w-full text-3xl font-black outline-none text-slate-800 mb-6 bg-transparent no-print tracking-tighter uppercase"
                placeholder="Título da Anotação"
              />
              <textarea 
                value={activeNote.content}
                onChange={(e) => updateNote(activeNote.id, 'content', e.target.value)}
                className="flex-1 w-full outline-none resize-none text-slate-600 leading-relaxed font-serif text-xl print:text-lg"
                placeholder="Escreva aqui a mensagem ou pauta..."
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-200 p-8 text-center no-print">
            <div className="text-8xl mb-6 opacity-20">📝</div>
            <p className="text-xl font-bold text-slate-300 uppercase tracking-widest">Bloco de Notas Offline</p>
            <p className="text-sm opacity-60 mt-2">Seleccione ou crie uma nota para partilhar</p>
            <button 
              onClick={createNewNote}
              className="mt-8 bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs shadow-lg active:scale-95 transition-all"
            >
              Criar Primeira Nota
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
