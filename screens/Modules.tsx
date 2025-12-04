import React, { useState } from 'react';
import { Student, Teacher, Course, Enrollment, Payment } from '../types';
import { db } from '../services/db';
import { Trash2, Edit, Plus, Search } from 'lucide-react';

// --- Reusable List Header ---
const ListHeader = ({ title, onAdd, onSearch }: { title: string, onAdd: () => void, onSearch: (q: string) => void }) => (
  <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
    <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
    <div className="flex w-full md:w-auto gap-4">
      <div className="relative flex-1 md:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button onClick={onAdd} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
        <Plus size={18} /> <span className="hidden md:inline">Add New</span>
      </button>
    </div>
  </div>
);

// --- Students Module ---
export const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(db.getStudents());
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<Student>>({});

  const handleDelete = (id: string) => {
    if(confirm('Delete student?')) {
      db.deleteStudent(id);
      setStudents(db.getStudents());
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
        id: formData.id || Date.now().toString(),
        firstName: formData.firstName!,
        lastName: formData.lastName!,
        email: formData.email!,
        phone: formData.phone || '',
        birthDate: formData.birthDate || '',
        mainLanguage: formData.mainLanguage || 'Spanish',
    };
    db.saveStudent(newStudent);
    setStudents(db.getStudents());
    setShowModal(false);
  };

  return (
    <div>
      <ListHeader title="Students" onAdd={() => { setFormData({}); setShowModal(true); }} onSearch={() => {}} />
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Language</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map(s => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{s.firstName} {s.lastName}</td>
                <td className="px-6 py-4 text-slate-600">{s.email}</td>
                <td className="px-6 py-4 text-slate-600">{s.mainLanguage}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => { setFormData(s); setShowModal(true); }} className="text-blue-600 hover:bg-blue-50 p-2 rounded"><Edit size={18}/></button>
                  <button onClick={() => handleDelete(s.id)} className="text-red-600 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
            {students.length === 0 && <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No students found.</td></tr>}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-lg w-full">
            <h3 className="text-xl font-bold mb-6">{formData.id ? 'Edit' : 'New'} Student</h3>
            <form onSubmit={handleSave} className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <input className="border p-2 rounded" placeholder="First Name" value={formData.firstName || ''} onChange={e=>setFormData({...formData, firstName: e.target.value})} required />
                 <input className="border p-2 rounded" placeholder="Last Name" value={formData.lastName || ''} onChange={e=>setFormData({...formData, lastName: e.target.value})} required />
               </div>
               <input className="w-full border p-2 rounded" type="email" placeholder="Email" value={formData.email || ''} onChange={e=>setFormData({...formData, email: e.target.value})} required />
               <input className="w-full border p-2 rounded" type="text" placeholder="Main Language" value={formData.mainLanguage || ''} onChange={e=>setFormData({...formData, mainLanguage: e.target.value})} />
               <div className="flex justify-end gap-2 mt-6">
                 <button type="button" onClick={()=>setShowModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Courses Module ---
export const CourseList: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>(db.getCourses());
    
    // Simplification for brevity: Just showing list
    return (
      <div>
        <ListHeader title="Courses" onAdd={() => alert("Impl same as Students")} onSearch={() => {}} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(c => (
                <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex justify-between items-start mb-4">
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">{c.level}</span>
                        <div className="text-slate-400 text-sm">{c.schedule}</div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{c.language}</h3>
                    <p className="text-slate-500 text-sm mb-4">Capacity: {c.capacity} students</p>
                    <div className="border-t pt-4 flex justify-between items-center">
                         <span className="text-sm text-slate-500">Teacher ID: {c.teacherId}</span>
                         <button className="text-blue-600 font-medium text-sm hover:underline">View Details</button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    );
};
