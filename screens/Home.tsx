import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { db } from '../services/db';
import { Users, BookOpen, Clock, Calendar } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const students = db.getStudents();
  const courses = db.getCourses();
  const teachers = db.getTeachers();

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
      <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-white shadow-md`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="opacity-90">Role: <span className="font-semibold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-sm">{user?.role}</span></p>
        <p className="mt-4 text-blue-100 max-w-xl">
          Manage your school activities efficiently. Check the dashboard for the latest updates on courses and enrollments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={students.length} icon={Users} color="bg-emerald-500" />
        <StatCard title="Active Courses" value={courses.length} icon={BookOpen} color="bg-blue-500" />
        <StatCard title="Teachers" value={teachers.length} icon={Calendar} color="bg-violet-500" />
        <StatCard title="Pending" value="3" icon={Clock} color="bg-orange-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex flex-col items-center justify-center gap-2">
                <Users size={20} />
                <span className="text-sm">Add Student</span>
            </button>
            <button className="p-4 border border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex flex-col items-center justify-center gap-2">
                <BookOpen size={20} />
                <span className="text-sm">New Course</span>
            </button>
        </div>
      </div>
    </div>
  );
};
