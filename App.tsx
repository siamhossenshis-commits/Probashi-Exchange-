
import React, { useState, useEffect, useCallback } from 'react';
import { User, Transaction, UserRole, KYCStatus, AppSettings, AppNotification } from './types';
import AuthView from './views/Auth';
import UserDashboard from './views/UserDashboard';
import AdminDashboard from './views/AdminDashboard';
import ProfileView from './views/Profile';
import WalletView from './views/Wallet';
import SendMoneyView from './views/SendMoney';
import HistoryView from './views/HistoryView';
import UtilityView from './views/UtilityView';
import TicketingView from './views/TicketingView';
import OffersView from './views/OffersView';
import ReferralView from './views/ReferralView';
import { mockDb } from './services/mockApi';
import { translations, Language } from './translations';

type ViewType = 'home' | 'profile' | 'wallet' | 'admin' | 'history' | 'send' | 'utility' | 'ticketing' | 'offers' | 'referral';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [settings, setSettings] = useState<AppSettings>(mockDb.loadSettings());
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('app_lang') as Language) || 'en';
  });
  const [showInbox, setShowInbox] = useState(false);
  const [toast, setToast] = useState<AppNotification | null>(null);

  const t = (key: keyof typeof translations['en']) => translations[language][key] || key;

  const loadData = useCallback(() => {
    const data = mockDb.load();
    const s = mockDb.loadSettings();
    setUsers(data.users);
    setTransactions(data.transactions);
    setNotifications(data.notifications);
    setSettings(s);

    const loggedInEmail = localStorage.getItem('logged_in_user');
    if (loggedInEmail) {
      const found = data.users.find(u => u.email === loggedInEmail);
      if (found) {
        if (found.isBlocked) {
          handleLogout();
        } else {
          setCurrentUser(found);
        }
      }
    }
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000);

    const handleSysNotification = (e: any) => {
      const newNotif = e.detail as AppNotification;
      if (currentUser && newNotif.userId === currentUser.id) {
        setToast(newNotif);
        setTimeout(() => setToast(null), 5000);
        refreshData();
      }
    };

    const handleUserBlocked = (e: any) => {
      if (currentUser && e.detail === currentUser.id) {
        handleLogout();
        alert("Your account has been blocked by an administrator.");
      }
    };

    window.addEventListener('system_notification', handleSysNotification);
    window.addEventListener('user_blocked', handleUserBlocked);

    return () => {
      clearInterval(interval);
      window.removeEventListener('system_notification', handleSysNotification);
      window.removeEventListener('user_blocked', handleUserBlocked);
    };
  }, [loadData, currentUser]);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'bn' : 'en';
    setLanguage(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const handleLogin = (user: User) => {
    if (user.isBlocked) {
      alert("Your account has been blocked.");
      return;
    }
    setCurrentUser(user);
    localStorage.setItem('logged_in_user', user.email);
    setActiveView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('logged_in_user');
    setActiveView('home');
  };

  const refreshData = () => {
    loadData();
  };

  const handleOpenInbox = () => {
    setShowInbox(true);
    if (currentUser) {
       const unreadCount = notifications.filter(n => n.userId === currentUser.id && !n.isRead).length;
       if (unreadCount > 0) {
          mockDb.markNotificationsRead(currentUser.id);
          setTimeout(refreshData, 500);
       }
    }
  };

  const unreadCount = currentUser ? notifications.filter(n => n.userId === currentUser.id && !n.isRead).length : 0;

  const renderContent = () => {
    if (!currentUser) {
      return <AuthView onLogin={handleLogin} language={language} toggleLanguage={toggleLanguage} />;
    }

    if (currentUser.role === UserRole.ADMIN && activeView === 'admin') {
      return <AdminDashboard users={users} transactions={transactions} settings={settings} onRefresh={refreshData} />;
    }

    switch (activeView) {
      case 'profile':
        return <ProfileView user={currentUser} onRefresh={refreshData} />;
      case 'wallet':
        return <WalletView user={currentUser} transactions={transactions} settings={settings} onRefresh={refreshData} />;
      case 'send':
        return <SendMoneyView user={currentUser} users={users} transactions={transactions} onRefresh={refreshData} />;
      case 'history':
        return <HistoryView user={currentUser} transactions={transactions} isAdminView={false} />;
      case 'utility':
        return <UtilityView user={currentUser} onRefresh={refreshData} />;
      case 'ticketing':
        return <TicketingView user={currentUser} onRefresh={refreshData} />;
      case 'offers':
        return <OffersView />;
      case 'referral':
        return <ReferralView user={currentUser} onRefresh={refreshData} />;
      case 'home':
      default:
        return (
          <UserDashboard 
            user={currentUser} 
            transactions={transactions} 
            notifications={notifications.filter(n => n.userId === currentUser.id)} 
            settings={settings} 
            onNavigate={(v) => setActiveView(v as ViewType)} 
            onRefresh={refreshData}
            language={language}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl relative border-x border-gray-100">
      {/* Real-time Toast Notification */}
      {toast && (
        <div 
          onClick={() => { setToast(null); setShowInbox(true); }}
          className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-[340px] z-[200] bg-white rounded-3xl p-4 shadow-2xl border border-blue-100 flex items-center gap-4 animate-in slide-in-from-top-10 cursor-pointer"
        >
           <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-xl shrink-0">📩</div>
           <div className="flex-1 min-w-0">
              <p className="text-[10px] font-black text-[#0059b3] uppercase tracking-widest leading-none mb-1">New Message</p>
              <p className="text-xs font-black text-gray-800 truncate">{toast.title}</p>
           </div>
           <button onClick={(e) => { e.stopPropagation(); setToast(null); }} className="text-gray-300 hover:text-gray-500 p-1">×</button>
        </div>
      )}

      <header className="bg-white px-5 py-4 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100/50 backdrop-blur-lg bg-white/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-[#0059b3]/20 p-0.5 shadow-sm overflow-hidden bg-blue-50 flex items-center justify-center">
            {currentUser?.profilePhoto ? (
              <img src={currentUser.profilePhoto} alt="User" className="w-full h-full rounded-full object-cover" />
            ) : (
              <span className="text-[#0059b3] font-black text-sm">{currentUser ? currentUser.name[0] : settings.appName[0]}</span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[#0059b3] text-sm leading-tight uppercase tracking-tight">{settings.appName}</span>
            <span className="text-[8px] font-black text-gray-300 uppercase tracking-[0.2em]">{t('verified_gateway')}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {currentUser && (
            <button 
              onClick={handleOpenInbox}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 relative active:scale-95 transition-all text-[#0059b3]"
            >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>
               {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white">{unreadCount}</span>
               )}
            </button>
          )}
          <button 
            onClick={toggleLanguage}
            className="h-9 px-3 rounded-xl bg-blue-50 text-[#0059b3] text-[10px] font-black uppercase tracking-widest border border-blue-100 active:scale-95 transition-all hover:bg-blue-100"
          >
            {language === 'en' ? 'বাংলা' : 'EN'}
          </button>
        </div>
      </header>

      <main className={`flex-1 overflow-y-auto ${currentUser ? 'pb-24' : ''}`}>
        {renderContent()}
      </main>

      {/* Inbox Bottom Sheet */}
      {showInbox && currentUser && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
           <div className="w-full bg-white rounded-t-[2.5rem] p-6 pb-12 space-y-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 max-w-sm max-h-[85vh] flex flex-col">
              <div className="flex justify-between items-center px-2">
                 <div>
                    <h2 className="text-xl font-black text-gray-800">Inbox</h2>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Recent Notifications</p>
                 </div>
                 <button onClick={() => setShowInbox(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 active:scale-90">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-3">
                 {notifications.filter(n => n.userId === currentUser.id).length === 0 ? (
                   <div className="text-center py-20 opacity-30">
                      <div className="text-5xl mb-4">📫</div>
                      <p className="text-xs font-black uppercase tracking-widest">Your inbox is empty</p>
                   </div>
                 ) : (
                   notifications.filter(n => n.userId === currentUser.id).map(n => (
                     <div 
                      key={n.id} 
                      className={`p-5 rounded-3xl border transition-all duration-300 ${!n.isRead ? 'bg-blue-50 border-blue-100 shadow-sm' : 'bg-white border-gray-50 opacity-80'}`}
                     >
                        <div className="flex justify-between items-start mb-2">
                           <div className="flex items-center gap-2">
                              <span className="w-6 h-6 bg-[#0059b3]/10 text-[#0059b3] rounded-lg flex items-center justify-center text-[10px]">✉️</span>
                              <h3 className="text-[11px] font-black text-gray-800 uppercase tracking-tight">{n.title}</h3>
                           </div>
                           <span className="text-[8px] font-bold text-gray-300 uppercase">{new Date(n.timestamp).toLocaleDateString()}</span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-relaxed font-medium whitespace-pre-wrap">
                           {n.message}
                        </p>
                     </div>
                   ))
                 )}
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                 <p className="text-[8px] text-center font-black text-gray-300 uppercase tracking-[0.4em]">End of Inbox</p>
              </div>
           </div>
        </div>
      )}

      {currentUser && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-gray-100 flex justify-around items-center py-4 px-3 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50 rounded-t-[2.5rem]">
          <NavItem active={activeView === 'home'} onClick={() => setActiveView('home')} icon="home" label={t('home')} />
          <NavItem active={activeView === 'send'} onClick={() => setActiveView('send')} icon="send" label={t('send')} />
          <NavItem active={activeView === 'wallet'} onClick={() => setActiveView('wallet')} icon="wallet" label={t('wallet')} />
          <NavItem active={activeView === 'history'} onClick={() => setActiveView('history')} icon="history" label={t('history')} />
          <NavItem active={activeView === 'profile'} onClick={() => setActiveView('profile')} icon="user" label={t('profile')} />
          {currentUser.role === UserRole.ADMIN && (
            <NavItem active={activeView === 'admin'} onClick={() => setActiveView('admin')} icon="admin" label={t('admin')} />
          )}
        </nav>
      )}
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: string; label: string }> = ({ active, onClick, icon, label }) => {
  const getIcon = () => {
    const className = `w-6 h-6 ${active ? 'text-[#0059b3]' : 'text-gray-300 transition-colors duration-300'}`;
    switch (icon) {
      case 'home': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
      case 'send': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>;
      case 'wallet': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" /></svg>;
      case 'history': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>;
      case 'user': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>;
      case 'admin': return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={active ? 2.5 : 2} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>;
      default: return null;
    }
  };

  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 group outline-none min-w-[50px]">
      <div className={`p-1.5 rounded-xl transition-all duration-300 ${active ? 'bg-blue-50' : 'bg-transparent'}`}>
        {getIcon()}
      </div>
      <span className={`text-[8px] font-black transition-all duration-300 uppercase tracking-tighter ${active ? 'text-[#0059b3]' : 'text-gray-300'}`}>
        {label}
      </span>
    </button>
  );
};

export default App;
