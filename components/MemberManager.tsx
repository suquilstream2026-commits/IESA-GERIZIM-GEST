import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  UserPlus,
  FileText,
  Trash2,
  Edit2,
  History,
  Clock,
  Eye,
  Info,
  UserCircle,
  Shield,
  Award,
  Map,
  Heart
} from 'lucide-react';
import { Member, Dept, Area, Subgroup, HistoryEntry } from '../types';
import { DEPARTMENTS, AREAS, MEMBER_STATUSES } from '../constants';

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
    <p className="text-sm font-medium text-slate-900">{value}</p>
  </div>
);

const MemberManager: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState<string>('all');
  const [filterArea, setFilterArea] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [memberHistory, setMemberHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = () => {
    setLoading(true);
    fetch('/api/members')
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      });
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         m.contact.includes(searchTerm);
    const matchesDept = filterDept === 'all' || m.dept === filterDept;
    const matchesArea = filterArea === 'all' || m.area === filterArea;
    return matchesSearch && matchesDept && matchesArea;
  });

  const handleViewHistory = (member: Member) => {
    setSelectedMember(member);
    fetch('/api/history')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter((h: HistoryEntry) => h.memberId === member.id);
        setMemberHistory(filtered);
        setShowHistoryModal(true);
      });
  };

  const handleViewDetails = (member: Member) => {
    setSelectedMember(member);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-6 animate-reveal">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestão de Membros</h2>
          <p className="text-slate-500">Cadastro completo e filtros inteligentes.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus className="w-5 h-5" />
          Novo Membro
        </button>
      </header>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar por nome ou contacto..." 
            className="input-field pl-12"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="input-field w-auto"
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
        >
          <option value="all">Todos Departamentos</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select 
          className="input-field w-auto"
          value={filterArea}
          onChange={(e) => setFilterArea(e.target.value)}
        >
          <option value="all">Todas Áreas</option>
          {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      {/* Members List */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Membro</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Departamento</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Área</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contacto</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-500">Carregando membros...</td></tr>
              ) : filteredMembers.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-500">Nenhum membro encontrado.</td></tr>
              ) : (
                filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold overflow-hidden">
                          {member.photo ? <img src={member.photo} alt="" className="w-full h-full object-cover" /> : member.fullName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{member.fullName}</div>
                          <div className="text-xs text-slate-500">{member.gender === 'M' ? 'Masculino' : 'Feminino'} • {member.birthDate}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-900">{member.dept}</div>
                      {member.subgroup !== Subgroup.NONE && (
                        <div className="text-xs text-indigo-600 font-medium">{member.subgroup}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{member.area}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        member.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700' : 
                        member.status === 'Ouvinte' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{member.contact}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleViewDetails(member)}
                          className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                          title="Ver Detalhes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewHistory(member)}
                          className="p-2 text-slate-400 hover:text-amber-600 transition-colors"
                          title="Ver Histórico"
                        >
                          <History className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 className="w-4 h-4" /></button>
                        <button className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal (Simplified) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-reveal">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Novo Cadastro de Membro</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <form className="p-6 space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              fetch('/api/members', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  ...data,
                  talents: (data.talentsInput as string)?.split(',').map(s => s.trim()).filter(s => s) || [],
                  status: 'Ativo',
                  entryDate: new Date().toISOString()
                })
              }).then(() => {
                setShowAddModal(false);
                fetchMembers();
              });
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Nome Completo</label>
                  <input name="fullName" required className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Nome do Pai</label>
                  <input name="fatherName" className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Nome da Mãe</label>
                  <input name="motherName" className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Data de Nascimento</label>
                  <input name="birthDate" type="date" required className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Data de Batismo (Opcional)</label>
                  <input name="baptismDate" type="date" className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Sexo</label>
                  <select name="gender" className="input-field">
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Contacto</label>
                  <input name="contact" required className="input-field" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Área da Igreja</label>
                  <select name="area" className="input-field">
                    {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Estado Civil</label>
                  <select name="maritalStatus" className="input-field">
                    <option value="Solteiro">Solteiro(a)</option>
                    <option value="Casado">Casado(a)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Talentos (Separados por vírgula)</label>
                  <input name="talentsInput" className="input-field" placeholder="Ex: Canto, Instrumentos" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">Endereço</label>
                <input name="address" required className="input-field" />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2 rounded-xl text-slate-600 font-medium hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="btn-primary px-8">Salvar Membro</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Details Modal */}
      {showDetailsModal && selectedMember && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-reveal">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-600 text-white">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white font-bold text-2xl border border-white/30">
                  {selectedMember.photo ? <img src={selectedMember.photo} alt="" className="w-full h-full object-cover rounded-2xl" /> : selectedMember.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{selectedMember.fullName}</h3>
                  <p className="text-indigo-100 text-sm">{selectedMember.dept} • {selectedMember.status}</p>
                </div>
              </div>
              <button onClick={() => setShowDetailsModal(false)} className="text-white/70 hover:text-white text-2xl">&times;</button>
            </div>
            
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[70vh] overflow-y-auto">
              {/* Personal Info */}
              <div className="space-y-6">
                <section>
                  <h4 className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4">
                    <UserCircle className="w-4 h-4" /> Informações Pessoais
                  </h4>
                  <div className="space-y-3">
                    <DetailItem label="Filiação (Pai)" value={selectedMember.fatherName || 'Não registado'} />
                    <DetailItem label="Filiação (Mãe)" value={selectedMember.motherName || 'Não registado'} />
                    <DetailItem label="Data de Nascimento" value={selectedMember.birthDate} />
                    <DetailItem label="Sexo" value={selectedMember.gender === 'M' ? 'Masculino' : 'Feminino'} />
                    <DetailItem label="Estado Civil" value={selectedMember.maritalStatus} />
                  </div>
                </section>

                <section>
                  <h4 className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4">
                    <Map className="w-4 h-4" /> Localização e Contacto
                  </h4>
                  <div className="space-y-3">
                    <DetailItem label="Contacto" value={selectedMember.contact} />
                    <DetailItem label="Endereço" value={selectedMember.address} />
                    <DetailItem label="Área da Igreja" value={selectedMember.area} />
                  </div>
                </section>
              </div>

              {/* Church Info */}
              <div className="space-y-6">
                <section>
                  <h4 className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4">
                    <Shield className="w-4 h-4" /> Vida Eclesiástica
                  </h4>
                  <div className="space-y-3">
                    <DetailItem label="Departamento" value={selectedMember.dept} />
                    <DetailItem label="Subgrupo" value={selectedMember.subgroup} />
                    <DetailItem label="Data de Batismo" value={selectedMember.baptismDate || 'Não batizado'} />
                    <DetailItem label="Data de Entrada" value={new Date(selectedMember.entryDate).toLocaleDateString()} />
                    <DetailItem label="Líder Responsável" value={selectedMember.responsibleLeader || 'Não atribuído'} />
                  </div>
                </section>

                <section>
                  <h4 className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4">
                    <Award className="w-4 h-4" /> Talentos e Dons
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.talents.length > 0 ? (
                      selectedMember.talents.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium border border-indigo-100">
                          {t}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-slate-400 italic">Nenhum talento registado.</p>
                    )}
                  </div>
                </section>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setShowDetailsModal(false)}
                className="px-6 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition-all"
              >
                Fechar
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Edit2 className="w-4 h-4" /> Editar Perfil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}

      {showHistoryModal && selectedMember && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-reveal">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Histórico do Membro</h3>
                <p className="text-sm text-slate-500">{selectedMember.fullName}</p>
              </div>
              <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {memberHistory.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500">Nenhum registo de transição encontrado para este membro.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {memberHistory.map((entry, idx) => (
                    <div key={entry.id} className="relative pl-8 pb-2">
                      {/* Timeline Line */}
                      {idx !== memberHistory.length - 1 && (
                        <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-slate-100"></div>
                      )}
                      {/* Timeline Dot */}
                      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-indigo-50 border-2 border-indigo-500 flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                            {entry.type === 'TRANSFER' ? 'Transferência' : 'Mudança de Subgrupo'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">{new Date(entry.date).toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-slate-700">{entry.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="px-6 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition-all"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberManager;
