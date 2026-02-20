
import React, { useEffect, useState } from 'react';
import { useAuth } from '../authContext';
import { 
  Users, TrendingUp, Calendar, Globe, MapPin, Clock, 
  ShieldCheck, ArrowRight, BookOpen, ChevronRight, 
  BarChart3, Star, Trophy, GraduationCap, ArrowUpRight,
  TrendingDown, Zap, Bell
} from 'lucide-react';
import { getChurchNewsSearch } from '../geminiService';
import { Link } from 'react-router-dom';
import { UserRole, CBICStudent } from '../types';

const Dashboard: React.FC = () => {
  const { user, registeredUsers, events, theme, appName, coverImage, students, notifications } = useAuth();
  const [news, setNews] = useState<{ text: string, sources: string[] } | null>(null);
  const [loadingNews, setLoadingNews] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      const data = await getChurchNewsSearch();
      setNews(data);
      setLoadingNews(false);
    }
    fetchNews();
  }, []);

  const calculateVolAvg = (student: CBICStudent, vol: 1 | 2 | 3) => {
    const volKey = `vol${vol}` as keyof typeof student.grades;
    const data = student.grades[volKey] as { books: { continuous: number, exam: number }[] };
    if (!data.books.length) return 0;
    const sum = data.books.reduce((acc, bg) => acc + (bg.continuous + bg.exam) / 2, 0);
    return sum / data.books.length;
  };

  const bestStudent = students.length > 0 ? students.reduce((prev, current) => {
    const prevAvg = calculateVolAvg(prev, prev.currentVolume);
    const currAvg = calculateVolAvg(current, current.currentVolume);
    return (currAvg > prevAvg) ? current : prev;
  }) : null;

  return (
    <div className="space-y-10 max-w-[1600px] mx-auto animate-reveal pb-20">
      
      {/* Hero Section */}
      <div className="relative h-[450px] w-full rounded-[3.5rem] overflow-hidden group shadow-2xl">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${coverImage})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-slate-900/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-12 lg:p-20">
          <div className="max-w-4xl space-y-8">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-red-600/90 backdrop-blur-xl text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl">
              <Zap size={14} fill="white" /> Portal IESA Gerizim
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-none">
              Olá, <span className="text-red-500">{user?.name.split(' ')[0]}</span>.
            </h1>
            <p className="text-xl lg:text-2xl text-slate-200 font-medium opacity-80 max-w-2xl">A sua plataforma central de gestão e comunhão.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Notificações Recentes */}
        <div className="xl:col-span-2 space-y-6">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-black uppercase tracking-tighter dark:text-white flex items-center gap-3">
                 <Bell size={24} className="text-blue-500" /> Alertas do Sistema
              </h3>
           </div>
           <div className="grid grid-cols-1 gap-4">
              {notifications.slice(0, 4).map(note => (
                <div key={note.id} className="glass-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex items-start gap-5">
                   <div className={`p-3 rounded-2xl ${note.type === 'ALERT' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                      {note.type === 'ALERT' ? <Zap size={20}/> : <Clock size={20}/>}
                   </div>
                   <div>
                      <p className="text-sm font-black uppercase tracking-tight dark:text-white leading-tight">{note.message}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2">{new Date(note.timestamp).toLocaleString()}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Notícias do Reino */}
        <div className="glass-card p-10 rounded-[3rem] shadow-sm space-y-8">
          <h3 className="text-xl font-black uppercase tracking-tighter dark:text-white flex items-center gap-3">
             <Globe size={22} className="text-blue-500" /> Notícias
          </h3>
          {loadingNews ? (
             <div className="py-10 text-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" /></div>
          ) : (
             <div className="space-y-6">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">{news?.text}</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
