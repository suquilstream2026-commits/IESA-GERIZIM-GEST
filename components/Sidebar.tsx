import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MapPin, 
  Building2, 
  History, 
  Calendar, 
  MessageSquare, 
  UserPlus,
  HeartPulse,
  LogOut,
  DollarSign
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'members', label: 'Membros', icon: Users },
    { id: 'transactions', label: 'Ofertas', icon: DollarSign },
    { id: 'departments', label: 'Departamentos', icon: Building2 },
    { id: 'areas', label: 'Áreas', icon: MapPin },
    { id: 'history', label: 'Histórico', icon: History },
    { id: 'pastoral', label: 'Pastoral', icon: HeartPulse },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'communication', label: 'Comunicação', icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            I
          </div>
          <div>
            <h1 className="font-bold text-slate-900 leading-tight">IESA-GEST</h1>
            <p className="text-xs text-slate-500">Sistema de Gestão</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === item.id
                ? "bg-indigo-50 text-indigo-600 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-indigo-600" : "text-slate-400")} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all">
          <LogOut className="w-5 h-5" />
          Sair do Sistema
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
