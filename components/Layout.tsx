import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { ViewState, UserRole } from '../types';
import { 
  LogOut, 
  Home, 
  Users, 
  GraduationCap, 
  BookOpen, 
  CreditCard, 
  CalendarCheck 
} from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children }) => {
  const { user, logout } = useAuth();

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => onNavigate(view)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        currentView === view 
          ? 'bg-blue-600 text-white shadow-md' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  if (!user) return <>{children}</>;

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10 hidden md:flex">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">EduLang</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 pl-1">School Management</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavItem view="HOME" icon={Home} label="Home" />
          
          {(user.role === UserRole.ADMIN || user.role === UserRole.TEACHER) && (
            <>
               <NavItem view="STUDENTS" icon={Users} label="Students" />
               <NavItem view="COURSES" icon={BookOpen} label="Courses" />
            </>
          )}

          {user.role === UserRole.ADMIN && (
             <NavItem view="TEACHERS" icon={GraduationCap} label="Teachers" />
          )}

          {(user.role === UserRole.ADMIN || user.role === UserRole.STUDENT) && (
            <NavItem view="ENROLLMENTS" icon={CalendarCheck} label="Enrollments" />
          )}

          {(user.role === UserRole.ADMIN) && (
            <NavItem view="PAYMENTS" icon={CreditCard} label="Payments" />
          )}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header - Visible only on small screens */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-slate-200 z-20 flex justify-between items-center p-4">
         <h1 className="text-xl font-bold text-slate-800">EduLang</h1>
         <button onClick={logout} className="text-slate-600"><LogOut size={20}/></button>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto h-full">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around p-3 z-20">
        <button onClick={() => onNavigate('HOME')} className="text-slate-600"><Home size={24}/></button>
        <button onClick={() => onNavigate('STUDENTS')} className="text-slate-600"><Users size={24}/></button>
        <button onClick={() => onNavigate('COURSES')} className="text-slate-600"><BookOpen size={24}/></button>
      </div>
    </div>
  );
};
