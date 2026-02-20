
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole, AppNotification, ChurchEvent, Song, Member, SpiritualContent, PrayerIntention, SpiritualNote, CBICStudent, Department } from './types';
import { APP_LOGO, COVER_IMAGE, ACTIVITY_TYPES } from './constants';
import { getDailySpiritualContent } from './geminiService';

interface AuthContextType {
  user: User | null;
  registeredUsers: User[];
  churchCouncil: Member[];
  notifications: AppNotification[];
  events: ChurchEvent[];
  songs: Song[];
  appLogo: string;
  appName: string;
  coverImage: string;
  filiais: string[];
  theme: 'light' | 'dark';
  prayerIntentions: PrayerIntention[];
  spiritualNotes: SpiritualNote[];
  // Added missing properties based on usage in pages
  students: CBICStudent[];
  departments: Department[];
  activityTypes: string[];
  accessibilityMode: boolean;
  activeSongId: string | null;
  isMusicPlaying: boolean;
  musicVolume: number;
  musicLoop: boolean;
  // Actions
  toggleTheme: () => void;
  toggleAccessibilityMode: () => void;
  updateAppIdentity: (name: string, logo: string, cover: string) => void;
  registerMember: (userData: Partial<User>) => void;
  login: (name: string, password: string) => { success: boolean, message?: string };
  logout: () => void;
  addNotification: (message: string, author: string, type?: 'INFO' | 'ALERT' | 'ACHIEVEMENT') => void;
  addEvent: (event: any) => void;
  removeEvent: (id: string) => void;
  addSong: (song: any) => void;
  removeSong: (id: string) => void;
  addPrayer: (text: string) => void;
  togglePrayer: (id: string) => void;
  removePrayer: (id: string) => void;
  saveSpiritualNote: (content: string) => void;
  setActiveSong: (id: string) => void;
  toggleMusic: () => void;
  setMusicVolume: (v: number) => void;
  toggleMusicLoop: () => void;
  addCouncilMember: (member: Member) => void;
  removeCouncilMember: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const FIXED_ADMINS: User[] = [
  { id: 'admin-1', name: 'Joao Suquissa', role: UserRole.SUPER_ADMIN, password: 'Suquissa', filial: 'Centro' },
  { id: 'admin-2', name: 'IESA GERIZIM', role: UserRole.SUPER_ADMIN, password: 'Gerizim2026', filial: 'Centro' }
];

const DEFAULT_DEPARTMENTS: Department[] = [
  { id: 'JIESA', name: 'JIESA', roles: ['Responsável', 'Secretário', 'Tesoureiro'], color: 'bg-blue-600' },
  { id: 'DCIESA', name: 'DCIESA', roles: ['Supervisor', 'Monitor', 'Auxiliar'], color: 'bg-rose-600' },
  { id: 'SHIESA', name: 'SHIESA', roles: ['Responsável', 'Secretária'], color: 'bg-pink-500' },
  { id: 'DEBOS', name: 'DEBOS', roles: ['Responsável', 'Secretário'], color: 'bg-indigo-600' },
  { id: 'EVANGELIZAÇÃO', name: 'Evangelização', roles: ['Coordenador'], color: 'bg-emerald-600' }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => JSON.parse(localStorage.getItem('iesa_user') || 'null'));
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = JSON.parse(localStorage.getItem('iesa_registered_users') || '[]');
    const adminList = [...saved];
    FIXED_ADMINS.forEach(admin => {
      if (!adminList.find((u: any) => u.name === admin.name)) adminList.push(admin);
    });
    return adminList;
  });
  const [notifications, setNotifications] = useState<AppNotification[]>(() => JSON.parse(localStorage.getItem('iesa_notifications') || '[]'));
  const [events, setEvents] = useState<ChurchEvent[]>(() => JSON.parse(localStorage.getItem('iesa_events') || '[]'));
  const [songs, setSongs] = useState<Song[]>(() => JSON.parse(localStorage.getItem('iesa_hinos') || '[]'));
  const [prayerIntentions, setPrayerIntentions] = useState<PrayerIntention[]>(() => JSON.parse(localStorage.getItem('iesa_prayers') || '[]'));
  const [spiritualNotes, setSpiritualNotes] = useState<SpiritualNote[]>(() => JSON.parse(localStorage.getItem('iesa_notes') || '[]'));
  const [churchCouncil, setChurchCouncil] = useState<Member[]>(() => JSON.parse(localStorage.getItem('iesa_council') || '[]'));
  
  const [appLogo, setAppLogo] = useState(() => localStorage.getItem('iesa_app_logo') || APP_LOGO);
  const [appName, setAppName] = useState(() => localStorage.getItem('iesa_app_name') || 'GERIZIM');
  const [coverImage, setCoverImage] = useState(() => localStorage.getItem('iesa_cover_image') || COVER_IMAGE);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('iesa_theme') as any) || 'light');
  const [accessibilityMode, setAccessibilityMode] = useState(() => localStorage.getItem('iesa_accessibility') === 'true');

  const [activeSongId, setActiveSongId] = useState<string | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.5);
  const [musicLoop, setMusicLoop] = useState(false);

  useEffect(() => { localStorage.setItem('iesa_registered_users', JSON.stringify(registeredUsers)); }, [registeredUsers]);
  useEffect(() => { localStorage.setItem('iesa_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('iesa_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('iesa_hinos', JSON.stringify(songs)); }, [songs]);
  useEffect(() => { localStorage.setItem('iesa_prayers', JSON.stringify(prayerIntentions)); }, [prayerIntentions]);
  useEffect(() => { localStorage.setItem('iesa_notes', JSON.stringify(spiritualNotes)); }, [spiritualNotes]);
  useEffect(() => { localStorage.setItem('iesa_council', JSON.stringify(churchCouncil)); }, [churchCouncil]);
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);
  useEffect(() => { localStorage.setItem('iesa_theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('iesa_accessibility', accessibilityMode.toString()); }, [accessibilityMode]);

  const addNotification = (message: string, author: string, type: any = 'INFO') => {
    const newNote = { id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toISOString(), message, author, type };
    setNotifications(prev => [newNote, ...prev].slice(0, 50));
  };

  const registerMember = (userData: Partial<User>) => {
    const accessCode = `IESA-${Math.floor(1000 + Math.random() * 9000)}`;
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name!,
      role: userData.role || UserRole.MEMBER,
      password: accessCode,
      filial: userData.filial || 'Centro',
      department: userData.department,
      phone: userData.phone,
      birthDate: userData.birthDate,
      notes: userData.notes,
      fatherName: userData.fatherName,
      motherName: userData.motherName
    };
    setRegisteredUsers(prev => [...prev, newUser]);
    addNotification(`Gestão: ${newUser.name} cadastrado. Código: ${accessCode}`, 'Admin');
  };

  const login = (name: string, password: string) => {
    const found = registeredUsers.find(u => u.name.toLowerCase() === name.toLowerCase() && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('iesa_user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, message: 'Credenciais inválidas.' };
  };

  const logout = () => { setUser(null); localStorage.removeItem('iesa_user'); };
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleAccessibilityMode = () => setAccessibilityMode(prev => !prev);
  
  const updateAppIdentity = (name: string, logo: string, cover: string) => {
    setAppName(name); setAppLogo(logo); setCoverImage(cover);
    localStorage.setItem('iesa_app_name', name);
    localStorage.setItem('iesa_app_logo', logo);
    localStorage.setItem('iesa_cover_image', cover);
  };

  const addEvent = (e: any) => setEvents(p => [{ ...e, id: Math.random().toString(36).substr(2, 9) }, ...p]);
  const removeEvent = (id: string) => setEvents(p => p.filter(e => e.id !== id));
  const addSong = (s: any) => setSongs(p => [...p, { ...s, id: Math.random().toString(36).substr(2, 9) }]);
  const removeSong = (id: string) => setSongs(p => p.filter(s => s.id !== id));

  const addPrayer = (text: string) => {
    const newP = { id: Math.random().toString(36).substr(2, 9), text, date: new Date().toISOString(), isAnswered: false };
    setPrayerIntentions(prev => [newP, ...prev]);
  };

  const togglePrayer = (id: string) => {
    setPrayerIntentions(prev => prev.map(p => p.id === id ? { ...p, isAnswered: !p.isAnswered } : p));
  };

  const removePrayer = (id: string) => setPrayerIntentions(prev => prev.filter(p => p.id !== id));

  const saveSpiritualNote = (content: string) => {
    const today = new Date().toISOString().split('T')[0];
    setSpiritualNotes(prev => {
      const filtered = prev.filter(n => n.date !== today);
      return [{ id: Math.random().toString(36).substr(2, 9), date: today, content }, ...filtered];
    });
  };

  const setActiveSong = (id: string) => setActiveSongId(id);
  const toggleMusic = () => setIsMusicPlaying(prev => !prev);
  const toggleMusicLoop = () => setMusicLoop(prev => !prev);

  const addCouncilMember = (member: Member) => {
    if (!churchCouncil.find(m => m.id === member.id)) {
      setChurchCouncil(prev => [...prev, member]);
    }
  };
  const removeCouncilMember = (id: string) => setChurchCouncil(prev => prev.filter(m => m.id !== id));

  return (
    <AuthContext.Provider value={{ 
      user, registeredUsers, churchCouncil, notifications, events, songs, appLogo, appName, coverImage, theme,
      filiais: ["Centro", "Kalongombe", "Sicar", "Alviário", "Rua 11", "Bereia"],
      prayerIntentions, spiritualNotes,
      students: [], // Empty default for CBIC students
      departments: DEFAULT_DEPARTMENTS,
      activityTypes: ACTIVITY_TYPES,
      accessibilityMode,
      activeSongId,
      isMusicPlaying,
      musicVolume,
      musicLoop,
      toggleTheme, toggleAccessibilityMode, updateAppIdentity, registerMember, login, logout, addNotification, addEvent, removeEvent, addSong, removeSong,
      addPrayer, togglePrayer, removePrayer, saveSpiritualNote, setActiveSong, toggleMusic, setMusicVolume, toggleMusicLoop,
      addCouncilMember, removeCouncilMember
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
