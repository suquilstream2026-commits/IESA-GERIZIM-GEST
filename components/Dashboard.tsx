import React, { useEffect, useState } from 'react';
import { 
  Users, 
  UserCheck, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp,
  Baby,
  GraduationCap,
  UserCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Stats } from '../types';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('all');

  useEffect(() => {
    setLoading(true);
    fetch(`/api/stats?period=${period}`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, [period]);

  if (loading && !stats) return <div className="p-8">Carregando estatísticas...</div>;

  const deptData = stats ? Object.entries(stats.byDept).map(([name, value]) => ({ name, value })) : [];
  const areaData = stats ? Object.entries(stats.byArea).map(([name, value]) => ({ name, value })) : [];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8 animate-reveal">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Estratégico</h2>
          <p className="text-slate-500">Visão geral do crescimento e distribuição da igreja.</p>
        </div>
        <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
          {[
            { id: 'all', label: 'Tudo' },
            { id: 'this_month', label: 'Este Mês' },
            { id: 'this_year', label: 'Este Ano' },
            { id: 'last_year', label: 'Ano Passado' }
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPeriod(p.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                period === p.id 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </header>

      {stats && (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total de Membros" 
              value={stats.total} 
              icon={Users} 
              trend="+12%" 
              trendUp={true} 
              color="indigo"
            />
            <StatCard 
              title="Crianças (DCIESA)" 
              value={stats.byAgeGroup.crianças} 
              icon={Baby} 
              trend="+5%" 
              trendUp={true} 
              color="emerald"
            />
            <StatCard 
              title="Jovens (JIESA)" 
              value={stats.byAgeGroup.jovens} 
              icon={GraduationCap} 
              trend="+8%" 
              trendUp={true} 
              color="amber"
            />
            <StatCard 
              title="Transf. Automáticas" 
              value={stats.transfers} 
              icon={TrendingUp} 
              trend={period === 'all' ? 'Total' : 'No período'} 
              trendUp={true} 
              color="violet"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Growth Chart */}
            <div className="card">
              <h3 className="text-lg font-bold mb-6">Membros por Departamento</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Area Distribution */}
            <div className="card">
              <h3 className="text-lg font-bold mb-6">Distribuição Geográfica (Áreas)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={areaData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {areaData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {areaData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span>{entry.name}: {entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: number;
  icon: any;
  trend: string;
  trendUp: boolean;
  color: 'indigo' | 'emerald' | 'amber' | 'violet';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendUp, color }) => {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    violet: 'bg-violet-50 text-violet-600',
  };

  return (
    <div className="card hover:border-indigo-200 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
          {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <h4 className="text-slate-500 text-sm font-medium mb-1">{title}</h4>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
};

export default Dashboard;
