
import React, { useState } from 'react';

const BIBLE_BOOKS = [
  { name: 'Gênesis', chapters: 50, content: "No princípio, criou Deus os céus e a terra..." },
  { name: 'Salmos', chapters: 150, content: "O Senhor é o meu pastor, nada me faltará..." },
  { name: 'Provérbios', chapters: 31, content: "Provérbios de Salomão, filho de Davi, rei de Israel..." },
  { name: 'Mateus', chapters: 28, content: "Livro da genealogia de Jesus Cristo, filho de Davi..." },
  { name: 'João', chapters: 21, content: "No princípio era o Verbo, e o Verbo estava com Deus..." },
  { name: 'Romanos', chapters: 16, content: "Paulo, servo de Jesus Cristo, chamado para ser apóstolo..." },
  { name: 'Apocalipse', chapters: 22, content: "Revelação de Jesus Cristo, a qual Deus lhe deu..." }
];

export const Bible: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[1]); // Default Psalms
  const [chapter, setChapter] = useState(23);

  return (
    <div className="bg-indigo-900 text-white rounded-2xl shadow-xl overflow-hidden border border-indigo-700 h-full flex flex-col">
      <div className="p-4 bg-indigo-950 flex items-center justify-between border-b border-indigo-800">
        <h3 className="font-bold flex items-center gap-2 text-amber-400">
          <span className="text-xl">📖</span> Bíblia Sagrada Offline
        </h3>
        <div className="flex gap-2">
           <select 
             value={selectedBook.name}
             onChange={(e) => setSelectedBook(BIBLE_BOOKS.find(b => b.name === e.target.value) || BIBLE_BOOKS[0])}
             className="bg-indigo-800 text-xs p-1.5 rounded outline-none border border-indigo-700"
           >
             {BIBLE_BOOKS.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
           </select>
           <input 
             type="number" 
             value={chapter}
             onChange={(e) => setChapter(Number(e.target.value))}
             className="w-12 bg-indigo-800 text-xs p-1.5 rounded outline-none border border-indigo-700 text-center"
             min="1"
             max={selectedBook.chapters}
           />
        </div>
      </div>
      <div className="p-6 flex-1 overflow-y-auto leading-relaxed">
        <div className="mb-4 flex items-center justify-between opacity-50 text-[10px] font-bold uppercase tracking-widest">
           <span>Capítulo {chapter}</span>
           <span>Tradução: Almeida</span>
        </div>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg italic font-serif">
             {selectedBook.content} 
          </p>
          <p className="mt-4 text-sm opacity-80">
            [Acesso Offline Completo Ativado para os principais livros da Paróquia]
          </p>
        </div>
      </div>
      <div className="p-3 bg-indigo-950/50 text-[9px] text-center text-indigo-400 font-bold uppercase tracking-widest border-t border-indigo-800">
        Palavra de Deus para a Clínica do Prenda
      </div>
    </div>
  );
};
