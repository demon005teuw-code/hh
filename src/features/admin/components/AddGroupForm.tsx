import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Group, Teacher, Subject, Level } from '../../../types';
import { SearchableSelect } from '../../shared/components/SearchableSelect';

interface AddGroupFormProps {
  levels: Level[];
  subjects: Subject[];
  teachers: Teacher[];
  onAddGroup: (g: Omit<Group, 'id' | 'studentIds'>) => void;
  onClose: () => void;
}

export function AddGroupForm({ levels, subjects, teachers, onAddGroup, onClose }: AddGroupFormProps) {
  const [f, setF] = useState({ name: '', levelId: '', subjectId: '', teacherId: '', maxStudents: 15, room: '', schedule: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddGroup(f);
    onClose();
  };

  const inputClass = "w-full p-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 outline-none transition text-slate-700 bg-slate-50/30";
  const selectClass = "w-full p-3 rounded-xl border border-slate-200 bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 outline-none transition text-slate-700";
  const labelClass = "font-bold text-slate-500 uppercase text-[9px] tracking-wider block mb-1";

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full text-xs overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h4 className="font-display font-extrabold text-slate-800 text-sm">Nouveau Groupe de Cours</h4>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5">Enseignement collectif</p>
        </div>
        <button type="button" onClick={onClose} className="p-1.5 hover:bg-slate-200/60 rounded-full text-slate-400 hover:text-slate-600 transition cursor-pointer"><X className="w-4 h-4" /></button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className={labelClass}>Nom du Groupe</label>
          <input type="text" placeholder="Nom (ex: TS Math A)" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} className={inputClass} required />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Classe / Niveau</label>
            <SearchableSelect
              value={f.levelId}
              onChange={val => setF({ ...f, levelId: val })}
              options={levels.map(l => ({ value: l.id, label: l.name }))}
              placeholder="Sélectionner une classe"
              searchPlaceholder="Rechercher classe..."
              className={selectClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Matière</label>
            <SearchableSelect
              value={f.subjectId}
              onChange={val => setF({ ...f, subjectId: val })}
              options={subjects.map(s => ({ value: s.id, label: s.name }))}
              placeholder="Sélectionner une matière"
              searchPlaceholder="Rechercher matière..."
              className={selectClass}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Professeur</label>
            <SearchableSelect
              value={f.teacherId}
              onChange={val => setF({ ...f, teacherId: val })}
              options={teachers.map(t => ({ value: t.id, label: t.fullName }))}
              placeholder="Sélectionner un professeur"
              searchPlaceholder="Rechercher prof..."
              className={selectClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Capacité maximale</label>
            <input type="number" value={f.maxStudents} onChange={e => setF({ ...f, maxStudents: Number(e.target.value) })} className={inputClass} required />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Salle de Cours</label>
            <input type="text" placeholder="Salle (ex: Salle Einstein)" value={f.room} onChange={e => setF({ ...f, room: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Planning / Horaire</label>
            <input type="text" placeholder="Horaire (ex: Samedi 10h)" value={f.schedule} onChange={e => setF({ ...f, schedule: e.target.value })} className={inputClass} required />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-slate-100">
          <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition cursor-pointer text-center">Annuler</button>
          <button type="submit" id="submit-add-grp-btn" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition shadow-xs cursor-pointer text-center">Créer le Groupe</button>
        </div>
      </form>
    </div>
  );
}
