
import React, { useState } from 'react';
import { useAuth } from '../authContext';
import { UserRole, Member } from '../types';
import { 
  Baby, Users, Search, Plus, X, ShieldCheck, Heart, 
  ChevronRight, Star, GraduationCap, Filter, UserPlus,
  Calendar, Phone, Info, Save
} from 'lucide-react';

const DCIESA: React.FC = () => {
  const { user, registeredUsers, theme, registerMember, filiais } = useAuth();
  const [activeTab, setActiveTab] = useState<'directory' | 'cbic'>('directory');
  const [searchTerm, setSearchTerm] = useState('');
  const [ageFilter, setAgeFilter] = useState<string>('all');
  const [showAddMember, setShowAddMember] = useState(false);

  const isAdmin = user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.SECRETARY || user?.role === UserRole.SUPERVISOR;

  // Filtro de membros do departamento DCIESA
  const dciesaMembers = registeredUsers.filter(u => u.department === 'DCIESA');

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'pequenos', name: 'Pequenos (0-7)' },
    { id: 'crescidos', name: 'Crescidos (8-11)' },
    { id: 'adolescentes', name: 'Adolescentes (12-17)' },
  ];

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    registerMember({
      name: fd.get('name') as string,
      department: 'DCIESA',
      phone: fd.get('phone') as string,
      filial: fd.get('filial') as string,
      birthDate: fd.get('birthDate') as string,
      fatherName: fd.get('fatherName') as string,
      motherName: fd.get('motherName') as string,
      notes: fd.get('notes') as string
    });
    setShowAddMember(false);
  };

  return (
    <div className="space-y-8 animate-reveal pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-rose-600">DCIESA</h2>
          <p className="text-slate-500 font-medium">Departamento de Crianças da IESA Gerizim.</p>
        </div>
        <div className="flex bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-x-auto">
          <button onClick={() => setActiveTab('directory')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'directory' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400'}`}>Diretório de Membros</button>
          <button onClick={() => setActiveTab('cbic')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'cbic' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400'}`}>Academia CBIC</button>
        </div>
      </div>

      {activeTab === 'directory' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
             <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Pesquisar por nome..." 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm font-bold text-sm outline-none focus:ring-2 focus:ring-rose-500"
                />
             </div>
             <div className="flex gap-2">
                <select 
                  value={ageFilter} onChange={e => setAgeFilter(e.target.value)}
                  className="px-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 font-black text-[10px] uppercase outline-none"
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {isAdmin && (
                  <button onClick={() => setShowAddMember(true)} className="bg-rose-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center gap-3 shadow-xl hover:bg-rose-700 transition-all">
                    <UserPlus size={18}/> Novo Cadastro
                  </button>
                )}
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dciesaMembers.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase())).map(member => (
              <div key={member.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 flex items-center justify-center font-black text-xl">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-black uppercase tracking-tight dark:text-white">{member.name}</h4>
                    <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Membro DCIESA</span>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                   <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-slate-400 uppercase">Filial:</span>
                      <span className="dark:text-slate-200">{member.filial}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-slate-400 uppercase">Nascimento:</span>
                      <span className="dark:text-slate-200">{member.birthDate || 'Não inf.'}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-slate-400 uppercase">Código Acesso:</span>
                      <span className="bg-rose-600 text-white px-2 py-0.5 rounded text-[10px] font-black font-mono">
                        {member.password}
                      </span>
                   </div>
                   {member.notes && (
                      <div className="mt-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                         <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Observações:</p>
                         <p className="text-[10px] font-medium text-slate-600 dark:text-slate-300 italic">"{member.notes}"</p>
                      </div>
                   )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showAddMember && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl p-10 rounded-[3.5rem] shadow-2xl space-y-8 animate-reveal max-h-[90vh] overflow-y-auto no-scrollbar">
             <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-800 pb-6">
               <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter dark:text-white">Registo de Criança</h3>
                  <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mt-1">Formulário de Ingresso DCIESA</p>
               </div>
               <button onClick={() => setShowAddMember(false)} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-400 hover:text-rose-500 transition-all">
                  <X size={24}/>
               </button>
             </div>
             
             <form onSubmit={handleRegister} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nome da Criança */}
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Nome Completo *</label>
                    <input name="name" required placeholder="Nome da criança" className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none focus:ring-2 focus:ring-rose-500" />
                  </div>

                  {/* Data de Nascimento */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Data de Nascimento *</label>
                    <div className="relative">
                      <input name="birthDate" type="date" required className="w-full p-4 pl-12 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none focus:ring-2 focus:ring-rose-500" />
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>

                  {/* Filial */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Filial *</label>
                    <select name="filial" required className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none focus:ring-2 focus:ring-rose-500">
                       {filiais.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>

                  {/* Contacto dos Pais */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Contacto dos Pais *</label>
                    <div className="relative">
                      <input name="phone" type="tel" required placeholder="9xx xxx xxx" className="w-full p-4 pl-12 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none focus:ring-2 focus:ring-rose-500" />
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>

                  {/* Nome do Pai */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Nome do Pai</label>
                    <input name="fatherName" placeholder="Nome completo do pai" className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none" />
                  </div>

                  {/* Nome da Mãe */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Nome da Mãe</label>
                    <input name="motherName" placeholder="Nome completo da mãe" className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none" />
                  </div>

                  {/* Obs */}
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Observações (Obs:)</label>
                    <textarea name="notes" placeholder="Informações relevantes, alergias, restrições..." rows={3} className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl font-bold dark:text-white outline-none resize-none focus:ring-2 focus:ring-rose-500"></textarea>
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-rose-600 text-white p-6 rounded-[2rem] font-black uppercase tracking-widest hover:bg-rose-700 shadow-xl shadow-rose-600/20 transition-all flex items-center justify-center gap-3">
                    <Save size={20}/> Concluir Registo e Gerar Código
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DCIESA;
