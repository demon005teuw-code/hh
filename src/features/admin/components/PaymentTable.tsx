import React from 'react';
import { AlertTriangle, Printer } from 'lucide-react';
import { Payment, Student } from '../../../types';

interface PaymentTableProps {
  payments: Payment[];
  students: Student[];
  overdueStudents: Student[];
  currentMonthName: string;
  onViewPdf: (paymentId: string) => void;
}

export function PaymentTable({
  payments, students, overdueStudents, currentMonthName, onViewPdf
}: PaymentTableProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs text-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              <th className="p-4">Référence</th>
              <th className="p-4">Élève</th>
              <th className="p-4">Montant</th>
              <th className="p-4">Date</th>
              <th className="p-4">Méthode</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payments.map(p => {
              const std = students.find(s => s.id === p.studentId);
              const currentlyLate = overdueStudents.some(os => os.id === p.studentId);
              return (
                <tr key={p.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-4 font-mono font-bold text-slate-500">{p.reference}</td>
                  <td className="p-4 font-semibold text-slate-800">
                    <div>
                      <span className="block font-bold text-slate-800">
                        {std ? `${std.firstName} ${std.lastName}` : 'Inconnu'}
                      </span>
                      {currentlyLate && (
                        <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 text-[8px] font-extrabold px-1.5 py-0.2 rounded-md mt-0.5 tracking-wide">
                          <AlertTriangle className="w-2.5 h-2.5 shrink-0 text-rose-500" />
                          <span>Retard {currentMonthName}</span>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-bold text-slate-800">{p.amount.toLocaleString()} FCFA</td>
                  <td className="p-4 text-slate-500">{p.date}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${p.method === 'ESPECES' ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
                      {p.method}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button id={`print-pay-receipt-${p.id}`} onClick={() => onViewPdf(p.id)} className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1.5 rounded-xl transition font-semibold text-[10px] cursor-pointer">
                      <Printer className="w-3.5 h-3.5" /> Reçu PDF
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
