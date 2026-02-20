
import React, { useState, useEffect } from 'react';
import { useAuth } from '../authContext';
import { UserRole, Member, TransactionCategory, Transaction } from '../types';
import { 
  Users, 
  Calendar, 
  Plus, 
  Search,
  CheckCircle2,
  Circle,
  X,
  Bell,
  CalendarDays,
  Save,
  FileText,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Download,
  Wallet,
  ArrowUpCircle,
  Clock,
  ListTodo,
  MoreVertical,
  Trash2
} from 'lucide-react';

interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

interface Scale {
  id: string;
  task: string;
  member: string;
  date: string;
  time: string;
  subtasks: Subtask[];
}

const JIESA: React.FC = () => {
  const { user, addNotification, theme } = useAuth();
  const [activeTab, setActiveTab] = useState<'members' | 'schedule' | 'reports' | 'finances'>('members');
  const [showFinanceModal, setShowFinanceModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [activeScaleForSubtask, setActiveScaleForSubtask] = useState<string | null>(null);

  const isHead = user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.LEADER || user?.role === UserRole.ADMIN || user?.role === UserRole.SECRETARY;

  const [scales, setScales] = useState<Scale[]>(() => {
    const saved = localStorage.getItem('iesa_jiesa_scales_v2');
    return saved ? JSON.parse(saved) : [
      { id: '1', task: 'Louvor e Adoração', member: 'Coro Mensageiros', date: '2023-12-01', time: '18:00', subtasks: [] },
      { id: '2', task: 'Limpeza do Templo', member: 'Grupo 2', date: '2023-12-02', time: '08:00', subtasks: [
        { id: 's1', title: 'Limpar bancos', completed: true },
        { id: 's2', title: 'Lavar chão do altar', completed: false }
      ] }
    ];
  });

  useEffect(() => {
    localStorage.setItem('iesa_jiesa_scales_v2', JSON.stringify(scales));
  }, [scales]);

  const [deptOfferData, setDeptOfferData] = useState({
    amount: '',
    description: 'Oferta de Atividade JIESA',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5)
  });

  const toggleSubtask = (scaleId: string, subtaskId: string) => {
    setScales(prev => prev.map(s => {
      if (s.id === scaleId) {
        return {
          ...s,
          subtasks: s.subtasks.map(st => st.id === subtaskId ? { ...st, completed: !st.completed } : st)
        };
      }
      return s;
    }));
  };

  const addSubtask = (scaleId: string) => {
    if (!newSubtaskTitle.trim()) return;
    setScales(prev => prev.map(s => {
      if (s.id === scaleId) {
        return {
          ...s,
          subtasks: [...s.subtasks, { id: Math.random().toString(36).substr(2, 9), title: newSubtaskTitle, completed: false }]
        };
      }
      return s;
    }));
    setNewSubtaskTitle('');
    setActiveScaleForSubtask(null);
  };

  const removeSubtask = (scaleId: string, subtaskId: string) => {
    setScales(prev => prev.map(s => {
      if (s.id === scaleId) {
        return { ...s, subtasks: s.subtasks.filter(st => st.id !== subtaskId) };
      }
      return s;
    }));
  };

  const handleSaveDeptOffer = () => {
    if (!deptOfferData.amount || parseFloat(deptOfferData.amount) <= 0) return;
    
    const saved = localStorage.getItem('iesa_transactions');
    const transactions: Transaction[] = saved ? JSON.parse(saved) : [];
    
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      date: deptOfferData.date,
      time: deptOfferData.time,
      description: `[JIESA] ${deptOfferData.description}`,
      amount: parseFloat(deptOfferData.amount),
      type: 'ENT_ENTRADA',
      category: TransactionCategory.OFFERING,
      departmentOrigin: 'JIESA'
    };

    localStorage.setItem('iesa_transactions', JSON.stringify([newTx, ...transactions]));
    addNotification(`JIESA: Registada oferta de atividade - ${deptOfferData.amount} AOA`, user?.name || 'Responsável JIESA');
    setShowFinanceModal(false);
    setDeptOfferData({ amount: '', description: 'Oferta de Atividade JIESA', date: new Date().toISOString().split('T')[0], time: new Date().toTimeString().slice(0, 5) });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className={`text-3xl font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>JIESA</h2>
            <p className="text-slate-500 font-medium">Gestão da Juventude e escalas de serviço.</p>
        </div>
        <div className={`flex flex-wrap p-1.5 rounded-2xl border transition-colors ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
            <button onClick={() => setActiveTab('members')} className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'members' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>Membros</button>
            <button onClick={() => setActiveTab('schedule')} className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'schedule' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>Escalas & Subtarefas</button>
            {isHead && <button onClick={() => setActiveTab('finances')} className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'finances' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>Finanças</button>}
            {isHead && <button onClick={() => setActiveTab('reports')} className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'reports' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>Relatórios</button>}
        </div>
      </div>

      {activeTab === 'schedule' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
           <div className={`p-8 rounded-[3rem] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
              <div className="flex justify-between items-center mb-10">
                 <div className="flex items-center gap-4">
                    <div className="p-4 bg-blue-600 text-white rounded-3xl shadow-xl"><CalendarDays size={28}/></div>
                    <div>
                      <h3 className={`text-2xl font-black uppercase tracking-tighter leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Escalas e Tarefas</h3>
                      <p className="text-slate-400 font-bold text-[10px] mt-2 uppercase tracking-[0.2em]">Planeamento detalhado com subtarefas</p>
                    </div>
                 </div>
                 {isHead && (
                   <button 
                    onClick={() => setShowScheduleModal(true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2"
                   >
                      <Plus size={16}/> Nova Escala Geral
                   </button>
                 )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {scales.map(s => {
                  const completedCount = s.subtasks.filter(st => st.completed).length;
                  const progress = s.subtasks.length > 0 ? (completedCount / s.subtasks.length) * 100 : 0;
                  
                  return (
                    <div key={s.id} className={`p-8 rounded-[2.5rem] border transition-all flex flex-col ${theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest">{s.task}</span>
                        <div className="flex items-center gap-2 px-2 py-1 bg-white/50 dark:bg-slate-800 rounded-lg">
                           <Clock size={12} className="text-slate-400" />
                           <span className="text-[9px] font-black uppercase text-slate-500">{s.time}</span>
                        </div>
                      </div>
                      
                      <p className={`text-lg font-black uppercase mb-6 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{s.member}</p>
                      
                      {/* Subtasks Section */}
                      <div className="flex-1 space-y-4">
                         <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                               <ListTodo size={14}/> Subtarefas ({completedCount}/{s.subtasks.length})
                            </h4>
                            {isHead && (
                              <button 
                                onClick={() => setActiveScaleForSubtask(activeScaleForSubtask === s.id ? null : s.id)} 
                                className="p-1.5 bg-blue-600/10 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
                              >
                                 <Plus size={14}/>
                              </button>
                            )}
                         </div>

                         {s.subtasks.length > 0 && (
                            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                               <div className="bg-blue-600 h-full transition-all duration-700" style={{ width: `${progress}%` }}></div>
                            </div>
                         )}

                         <div className="space-y-2">
                            {s.subtasks.map(st => (
                               <div key={st.id} className="flex items-center justify-between group/st">
                                  <button 
                                    onClick={() => toggleSubtask(s.id, st.id)}
                                    className="flex items-center gap-3 flex-1 text-left"
                                  >
                                     {st.completed ? <CheckCircle2 size={16} className="text-emerald-500"/> : <Circle size={16} className="text-slate-300"/>}
                                     <span className={`text-[11px] font-bold ${st.completed ? 'text-slate-400 line-through' : (theme === 'dark' ? 'text-slate-300' : 'text-slate-600')}`}>
                                        {st.title}
                                     </span>
                                  </button>
                                  {isHead && (
                                    <button onClick={() => removeSubtask(s.id, st.id)} className="opacity-0 group-hover/st:opacity-100 p-1 text-red-400 hover:text-red-600 transition-all">
                                       <Trash2 size={12}/>
                                    </button>
                                  )}
                               </div>
                            ))}
                            {s.subtasks.length === 0 && (
                               <p className="text-[10px] italic text-slate-400">Nenhuma subtarefa definida.</p>
                            )}
                         </div>

                         {activeScaleForSubtask === s.id && (
                            <div className="pt-2 animate-in slide-in-from-top-2 duration-300">
                               <input 
                                 type="text" 
                                 autoFocus
                                 value={newSubtaskTitle}
                                 onChange={e => setNewSubtaskTitle(e.target.value)}
                                 onKeyDown={e => e.key === 'Enter' && addSubtask(s.id)}
                                 placeholder="Descreva a subtarefa..."
                                 className="w-full p-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-white dark:bg-slate-900 text-[11px] font-bold outline-none"
                               />
                               <div className="flex gap-2 mt-2">
                                  <button onClick={() => addSubtask(s.id)} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest">Adicionar</button>
                                  <button onClick={() => setActiveScaleForSubtask(null)} className="px-3 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-slate-500"><X size={14}/></button>
                               </div>
                            </div>
                         )}
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                         <span className="text-[10px] font-bold text-slate-400">{s.date}</span>
                         <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-black text-[9px]">
                            {s.member.charAt(0)}
                         </div>
                      </div>
                    </div>
                  );
                })}
              </div>
           </div>
        </div>
      )}

      {showFinanceModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
           <div className={`w-full max-w-lg rounded-[3rem] shadow-2xl border overflow-hidden animate-in zoom-in-95 duration-300 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white'}`}>
              <div className="p-8 md:p-12 space-y-8">
                 <div className="flex justify-between items-center">
                    <div>
                      <h3 className={`text-3xl font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Oferta JIESA</h3>
                      <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Lançamento por Responsável de Dept.</p>
                    </div>
                    <button onClick={() => setShowFinanceModal(false)} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-400 hover:bg-slate-100 transition-all">
                       <X size={24} />
                    </button>
                 </div>

                 <div className="space-y-6">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Valor Arrecadado (AOA) *</label>
                       <input 
                         type="number" 
                         value={deptOfferData.amount}
                         onChange={e => setDeptOfferData({...deptOfferData, amount: e.target.value})}
                         className={`w-full p-5 rounded-2xl border font-black text-2xl outline-none focus:ring-2 focus:ring-emerald-500 ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                         placeholder="0.00"
                       />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Atividade / Observação *</label>
                       <input 
                         type="text" 
                         value={deptOfferData.description}
                         onChange={e => setDeptOfferData({...deptOfferData, description: e.target.value})}
                         className={`w-full p-4 rounded-2xl border font-bold outline-none ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100'}`}
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Data *</label>
                        <input type="date" value={deptOfferData.date} onChange={e => setDeptOfferData({...deptOfferData, date: e.target.value})} className={`w-full p-4 rounded-2xl border font-bold ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100'}`} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Hora *</label>
                        <input type="time" value={deptOfferData.time} onChange={e => setDeptOfferData({...deptOfferData, time: e.target.value})} className={`w-full p-4 rounded-2xl border font-bold ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100'}`} />
                      </div>
                    </div>
                 </div>

                 <div className="pt-6">
                    <button 
                      onClick={handleSaveDeptOffer}
                      className="w-full bg-emerald-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-700 shadow-2xl transition-all flex items-center justify-center gap-3"
                    >
                      <Save size={20} /> Guardar e Enviar Central
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
      
      {activeTab === 'members' && (
        <div className={`p-8 rounded-[2.5rem] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
           <h3 className="font-black text-xl uppercase tracking-tighter mb-4">Corpo Jovem</h3>
           <p className="text-slate-400 text-sm">Visualização de membros ativos e frequência.</p>
        </div>
      )}
    </div>
  );
};

export default JIESA;
