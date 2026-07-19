import React from 'react';
import { Level } from '../../../../types';
import { SearchableSelect } from '../../../shared/components/SearchableSelect';

interface StudentStepOneProps {
  firstName: string;
  lastName: string;
  sex: 'M' | 'F';
  birthDate: string;
  levelId: string;
  levels: Level[];
  onChange: (field: string, val: any) => void;
}

export function StudentStepOne({
  firstName, lastName, sex, birthDate, levelId, levels, onChange
}: StudentStepOneProps) {
  return (
    <div className="space-y-3 text-left animate-in fade-in duration-150">
      <span className="text-[9px] font-bold text-sky-500 uppercase tracking-widest block">Étape 1 sur 2 : Profil Élève</span>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[10px] font-bold text-slate-500 block mb-1">Prénom</label>
          <input type="text" placeholder="Ex: Omar" value={firstName} onChange={e => onChange('firstName', e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:border-sky-500 outline-none text-slate-700 font-medium" />
        </div>
        <div>
          <label className="text-[10px] font-bold text-slate-500 block mb-1">Nom de famille</label>
          <input type="text" placeholder="Ex: Diallo" value={lastName} onChange={e => onChange('lastName', e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:border-sky-500 outline-none text-slate-700 font-medium" />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-bold text-slate-500 block mb-1">Genre</label>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => onChange('sex', 'M')} className={`p-2.5 rounded-xl border font-bold transition flex justify-center items-center gap-1.5 ${sex === 'M' ? 'bg-sky-50 border-sky-300 text-sky-600' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>Garçon</button>
          <button onClick={() => onChange('sex', 'F')} className={`p-2.5 rounded-xl border font-bold transition flex justify-center items-center gap-1.5 ${sex === 'F' ? 'bg-pink-50 border-pink-300 text-pink-600' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>Fille</button>
        </div>
      </div>

      <div>
        <label className="text-[10px] font-bold text-slate-500 block mb-1">Date de naissance</label>
        <input type="date" value={birthDate} onChange={e => onChange('birthDate', e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:border-sky-500 outline-none text-slate-700 font-medium" />
      </div>

      <div>
        <label className="text-[10px] font-bold text-slate-500 block mb-1">Classe scolaire (Niveau)</label>
        <SearchableSelect
          value={levelId}
          onChange={val => onChange('levelId', val)}
          options={levels.map(lvl => ({ value: lvl.id, label: lvl.name }))}
          placeholder="Sélectionner le niveau..."
          searchPlaceholder="Rechercher classe..."
          className="w-full p-2.5 rounded-xl border border-slate-200 focus:border-sky-500 outline-none bg-white text-slate-700 font-medium"
          required
        />
      </div>
    </div>
  );
}
