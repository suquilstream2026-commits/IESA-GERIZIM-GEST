import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  ArrowRight, 
  RefreshCw, 
  Clock,
  Bell,
  UserCheck
} from 'lucide-react';
import { HistoryEntry } from '../types';

const HistoryView: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/history')
      .then(res => res.json())
      .then(data => {
        setHistory(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 animate-reveal">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Histórico de Transições</h2>
          <p className="text-slate-500">Registo automático de mudanças de departamento e subgrupos.</p>
        </div>
        <button 
          onClick={() => {
            setLoading(true);
            fetch('/api/history').then(res => res.json()).then(data => {
              setHistory(data);
              setLoading(false);
            });
          }}
          className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 transition-all"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </header>

      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
            <Bell className="w-4 h-4" />
            Notificações de Automação
          </div>
        </div>
        
        <div className="divide-y divide-slate-100">
          {loading ? (
            <div className="p-12 text-center text-slate-500">Carregando histórico...</div>
          ) : history.length === 0 ? (
            <div className="p-12 text-center">
              <HistoryIcon className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-500">Nenhuma transição automática registada até ao momento.</p>
            </div>
          ) : (
            history.map((entry) => (
              <div key={entry.id} className="p-6 hover:bg-slate-50 transition-all group">
                <div className="flex gap-4">
                  <div className={`p-3 rounded-2xl h-fit ${
                    entry.type === 'TRANSFER' ? 'bg-violet-50 text-violet-600' : 'bg-indigo-50 text-indigo-600'
                  }`}>
                    {entry.type === 'TRANSFER' ? <UserCheck className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-900">
                        {entry.type === 'TRANSFER' ? 'Transferência de Departamento' : 'Mudança de Subgrupo'}
                      </h4>
                      <span className="text-xs text-slate-400 font-medium">{entry.date}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{entry.description}</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-slate-400">Membro ID:</span>
                      <span className="text-slate-900">{entry.memberId}</span>
                      <ArrowRight className="w-3 h-3 text-slate-300" />
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Processado com Sucesso</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-indigo-600 text-white border-none">
          <h3 className="font-bold text-lg mb-2">Regras de Automação</h3>
          <ul className="space-y-2 text-indigo-100 text-sm">
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
              <span>0-7 anos: Pequenos (DCIESA)</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
              <span>8-11 anos: Crescidos (DCIESA)</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
              <span>12-17 anos: Adolescentes (DCIESA)</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
              <span className="font-bold text-white">18+ anos: Transferência automática para JIESA</span>
            </li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-bold text-lg mb-4">Estatísticas de Fluxo</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Transf. para JIESA (Total)</span>
              <span className="font-bold text-indigo-600">{history.filter(h => h.type === 'TRANSFER').length}</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full w-[65%]" />
            </div>
            <p className="text-[10px] text-slate-400">O sistema verifica diariamente a data de nascimento de todos os membros do DCIESA.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;
