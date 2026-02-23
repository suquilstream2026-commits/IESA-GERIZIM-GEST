import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MemberManager from './components/MemberManager';
import TransactionManager from './components/TransactionManager';
import DeptManager from './components/DeptManager';
import HistoryView from './components/HistoryView';
import { 
  Bell, 
  Search, 
  User, 
  Settings,
  MapPin,
  HeartPulse,
  Calendar as CalendarIcon,
  MessageSquare
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'members': return <MemberManager />;
      case 'transactions': return <TransactionManager />;
      case 'departments': return <DeptManager />;
      case 'history': return <HistoryView />;
      case 'areas': return (
        <div className="p-12 text-center card">
          <MapPin className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Gestão de Áreas Geográficas</h2>
          <p className="text-slate-500">Módulo em desenvolvimento. Visualize membros por área e relatórios de crescimento local.</p>
        </div>
      );
      case 'pastoral': return (
        <div className="p-12 text-center card">
          <HeartPulse className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Acompanhamento Pastoral</h2>
          <p className="text-slate-500">Registo de visitas, pedidos de oração e histórico espiritual dos membros.</p>
        </div>
      );
      case 'agenda': return (
        <div className="p-12 text-center card">
          <CalendarIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Agenda da Igreja</h2>
          <p className="text-slate-500">Calendário unificado de eventos, cultos e reuniões de departamentos.</p>
        </div>
      );
      case 'communication': return (
        <div className="p-12 text-center card">
          <MessageSquare className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Comunicação Interna</h2>
          <p className="text-slate-500">Envio de notificações, avisos e mensagens para líderes e membros.</p>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Pesquisa global rápida..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/10 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <Settings className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Admin IESA</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Super Administrador</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <User className="w-6 h-6" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
