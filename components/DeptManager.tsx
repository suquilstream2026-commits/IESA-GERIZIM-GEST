import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  Plus, 
  Calendar, 
  CheckCircle2,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { Commission, Dept, Meeting } from '../types';
import { DEPARTMENTS } from '../constants';

const DeptManager: React.FC = () => {
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedDept, setSelectedDept] = useState<Dept>(Dept.DCIESA);
  const [showMeetingModal, setShowMeetingModal] = useState(false);

  useEffect(() => {
    fetch('/api/commissions').then(res => res.json()).then(setCommissions);
    fetch('/api/meetings').then(res => res.json()).then(setMeetings);
  }, []);

  const activeCommission = commissions.find(c => c.dept === selectedDept);
  const deptMeetings = meetings.filter(m => m.dept === selectedDept);

  return (
    <div className="space-y-8 animate-reveal">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Departamentos e Comissões</h2>
        <p className="text-slate-500">Gestão de liderança e registo de decisões.</p>
      </header>

      {/* Dept Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {DEPARTMENTS.map(d => (
          <button
            key={d}
            onClick={() => setSelectedDept(d as Dept)}
            className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              selectedDept === d 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Commission Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold">Comissão de Trabalho</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Responsável</p>
                <p className="font-semibold text-slate-900">{activeCommission?.responsible}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Vice-Responsável</p>
                <p className="font-semibold text-slate-900">{activeCommission?.viceResponsible}</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Membros da Comissão</p>
              <div className="space-y-2">
                {activeCommission?.members.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">Nenhum membro adicionado.</p>
                ) : (
                  activeCommission?.members.map((m, i) => (
                    <div key={i} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <span className="text-sm font-medium">{m.memberId}</span>
                      <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">{m.role}</span>
                    </div>
                  ))
                )}
                <button className="w-full mt-4 py-2 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-indigo-300 hover:text-indigo-600 transition-all text-sm font-medium flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" /> Adicionar Membro
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Meetings & Decisions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="font-bold">Reuniões e Decisões</h3>
              </div>
              <button 
                onClick={() => setShowMeetingModal(true)}
                className="text-indigo-600 hover:text-indigo-700 text-sm font-bold flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Nova Reunião
              </button>
            </div>

            <div className="space-y-4">
              {deptMeetings.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500">Nenhuma reunião registada para este departamento.</p>
                </div>
              ) : (
                deptMeetings.map(meeting => (
                  <div key={meeting.id} className="p-4 border border-slate-100 rounded-2xl hover:border-indigo-100 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-slate-900">{meeting.title}</h4>
                        <p className="text-xs text-slate-500">{meeting.date}</p>
                      </div>
                      <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-bold uppercase">Realizada</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-1">Decisões Tomadas</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{meeting.decisions}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Meeting Modal */}
      {showMeetingModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-reveal">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Registar Reunião - {selectedDept}</h3>
              <button onClick={() => setShowMeetingModal(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <form className="p-6 space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              fetch('/api/meetings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, dept: selectedDept, attendees: [] })
              }).then(() => {
                setShowMeetingModal(false);
                fetch('/api/meetings').then(res => res.json()).then(setMeetings);
              });
            }}>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">Título da Reunião</label>
                <input name="title" required className="input-field" placeholder="Ex: Planeamento Mensal" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">Data</label>
                <input name="date" type="date" required className="input-field" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">Decisões e Notas</label>
                <textarea name="decisions" required className="input-field h-32 resize-none" placeholder="Descreva as decisões tomadas..."></textarea>
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowMeetingModal(false)} className="px-6 py-2 rounded-xl text-slate-600 font-medium hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="btn-primary px-8">Salvar Registo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeptManager;
