
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Members } from './components/Members';
import { Reports } from './components/Reports';
import { Notes } from './components/Notes';
import { Auth } from './components/Auth';
import { Member, WeeklyReport, Note, MemberRole, ChoirGroup, User } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'members' | 'reports' | 'notes'>('dashboard');
  
  // Estado de Autenticação
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ibd_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('ibd_members');
    return saved ? JSON.parse(saved) : [];
  });

  const [reports, setReports] = useState<WeeklyReport[]>(() => {
    const saved = localStorage.getItem('ibd_reports');
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('ibd_notes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ibd_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('ibd_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('ibd_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ibd_active_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ibd_active_user');
    }
  }, [currentUser]);

  const handleLogout = () => {
    if (confirm('Deseja sair do aplicativo?')) {
      setCurrentUser(null);
    }
  };

  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard members={members} reports={reports} />;
      case 'members':
        return <Members members={members} setMembers={setMembers} currentUser={currentUser} />;
      case 'reports':
        return <Reports reports={reports} setReports={setReports} />;
      case 'notes':
        return <Notes notes={notes} setNotes={setNotes} />;
      default:
        return <Dashboard members={members} reports={reports} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      currentUser={currentUser} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
