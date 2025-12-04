import React, { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Layout } from './components/Layout';
import { LoginScreen } from './screens/Login';
import { HomeScreen } from './screens/Home';
import { StudentList, CourseList } from './screens/Modules';
import { ViewState } from './types';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [view, setView] = useState<ViewState>('HOME');

  if (!user) {
    return <LoginScreen />;
  }

  const renderView = () => {
    switch (view) {
      case 'HOME': return <HomeScreen />;
      case 'STUDENTS': return <StudentList />;
      case 'COURSES': return <CourseList />;
      case 'TEACHERS': return <div className="p-8 text-center text-slate-500">Teachers Module Placeholder</div>;
      case 'ENROLLMENTS': return <div className="p-8 text-center text-slate-500">Enrollments Module Placeholder</div>;
      case 'PAYMENTS': return <div className="p-8 text-center text-slate-500">Payments Module Placeholder</div>;
      default: return <HomeScreen />;
    }
  };

  return (
    <Layout currentView={view} onNavigate={setView}>
      {renderView()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
