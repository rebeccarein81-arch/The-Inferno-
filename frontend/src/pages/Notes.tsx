import { useState } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([
    { id: 1, title: "WAR STRATEGY", content: "Focus on level 40-60 targets for respect padding. Do not break chain.", date: "2026-01-19" },
    { id: 2, title: "ARMORY LOG", content: "Need more Vicodin and FHCs before the weekend hit.", date: "2026-01-18" }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase tracking-tighter text-orange-600 italic">Strategic Archive</h2>
        <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition">
          + New Intel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.map((note) => (
          <div key={note.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 blur-3xl group-hover:bg-orange-600/10 transition"></div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-black text-white uppercase tracking-tight">{note.title}</h3>
              <span className="text-[10px] font-mono text-neutral-600 uppercase">{note.date}</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed font-light italic">
              "{note.content}"
            </p>
            <div className="mt-6 pt-4 border-t border-neutral-800 flex gap-4">
              <button className="text-[10px] font-bold text-neutral-500 hover:text-orange-500 uppercase tracking-widest transition">Edit</button>
              <button className="text-[10px] font-bold text-neutral-500 hover:text-red-500 uppercase tracking-widest transition">Purge</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}