
import React, { useState, useEffect } from 'react';
import { Department, Member, UserRole } from '../types';
import { useAuth } from '../authContext';
import { User, MapPin, Calendar, Fingerprint, Shield, Heart, Briefcase, Save, X, Phone } from 'lucide-react';

interface MemberFormProps {
  onSave: (memberData: any) => void;
  onCancel: () => void;
  initialData?: Partial<Member>;
}

const MemberForm: React.FC<MemberFormProps> = ({ onSave, onCancel, initialData }) => {
  const { departments, filiais } = useAuth();
  
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    filial: initialData?.filial || filiais[0] || '',
    birthDate: initialData?.birthDate || '',
    fatherName: initialData?.fatherName || '',
    motherName: initialData?.motherName || '',
    biNumber: initialData?.biNumber || '',
    phone: initialData?.phone || '',
    gender: 'M',
    department: initialData?.department || departments[0]?.id || '',
    spiritualState: initialData?.spiritualState || 'CATECOUMENO',
    civilStatus: initialData?.civilStatus || 'SOLTEIRO',
    participation: initialData?.participation || 'ACTIVO',
    roleInDept: initialData?.roleInDept || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Nome obrigatório';
    if (!formData.filial) newErrors.filial = 'Filial obrigatória';
    if (!formData.birthDate) newErrors.birthDate = 'Data de nascimento obrigatória';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSave(formData);
  };

  const getRolesForDept = (deptId: string) => {
    const dept = departments.find(d => d.id === deptId);
    return dept ? dept.roles : ["Membro"];
  };

  return (
    <div className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl max-w-4xl mx-auto animate-in zoom-in-95 duration-300">
      <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-6">
        <div>
          <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">
            {initialData ? 'Editar Dados do Membro' : 'Registo de Novo Membro'}
          </h3>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Formulário Oficial IESA-GEST</p>
        </div>
        <button onClick={onCancel} className="p-3 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100 transition-all">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-1 md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Nome Completo *</label>
            <div className="relative">
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full p-4 pl-12 bg-slate-50 border ${errors.name ? 'border-red-300' : 'border-slate-100'} rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500`} />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Filial / Área *</label>
            <div className="relative">
              <select value={formData.filial} onChange={e => setFormData({...formData, filial: e.target.value})} className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none appearance-none">
                {filiais.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Departamento *</label>
            <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value, roleInDept: ''})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-slate-700 outline-none">
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Cargo / Função *</label>
            <select value={formData.roleInDept} onChange={e => setFormData({...formData, roleInDept: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-slate-700 outline-none">
              <option value="">Membro Geral</option>
              {getRolesForDept(formData.department).map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row gap-4">
          <button type="submit" className="flex-1 bg-blue-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl transition-all flex items-center justify-center gap-3">
            <Save size={20} /> Guardar Registro
          </button>
          <button type="button" onClick={onCancel} className="px-10 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default MemberForm;
