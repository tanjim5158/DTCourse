import React, { useState } from 'react';
import { BookOpen, FileText, Upload, Plus, Search, ChevronRight, User } from 'lucide-react';

const App = () => {
  const [courses, setCourses] = useState([
    { id: 1, title: 'Introduction to Modern Design', author: 'Dr. Sarah Green', type: 'Course', files: 12 },
    { id: 2, title: 'Advanced PDF Management', author: 'Mark Stevens', type: 'PDF Bundle', files: 5 },
    { id: 3, title: 'Sustainable Architecture 101', author: 'Elena Forest', type: 'Course', files: 8 },
  ]);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navigation */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 text-premium font-bold text-xl">
              <div className="bg-premium text-white p-1.5 rounded-lg">
                <BookOpen size={24} />
              </div>
              <span className="tracking-tight text-premium-dark">EduGreen</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-slate-600 hover:text-premium transition-colors">Courses</a>
              <a href="#" className="text-slate-600 hover:text-premium transition-colors">Library</a>
              <a href="#" className="text-slate-600 hover:text-premium transition-colors">Pricing</a>
              <button className="bg-premium hover:bg-premium-dark text-white px-5 py-2 rounded-full font-medium transition-all shadow-sm">
                Dashboard
              </button>
            </div>

            <div className="md:hidden text-slate-600">
              <Search size={24} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Premium Education, <br />
          <span className="text-premium">Beautifully Delivered.</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Upload your courses and PDFs to a clean, professional environment designed for focused learning and easy management.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-premium hover:bg-premium-dark text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all">
            <Plus size={20} /> New Course
          </button>
          <button className="border border-slate-200 hover:border-premium hover:text-premium px-8 py-3 rounded-xl font-semibold transition-all">
            Browse Library
          </button>
        </div>
      </header>

      {/* Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Upload Box */}
        <section className="mb-16">
          <div className="bg-premium-light border-2 border-dashed border-premium/30 rounded-3xl p-12 text-center group hover:border-premium transition-all cursor-pointer">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
              <Upload className="text-premium" size={28} />
            </div>
            <h3 className="text-xl font-bold text-premium-dark mb-2">Upload Content</h3>
            <p className="text-slate-600">Drag and drop your PDF or course files here to get started</p>
          </div>
        </section>

        {/* Course Grid */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Recent Materials</h2>
            <p className="text-slate-500">Your latest educational uploads</p>
          </div>
          <button className="text-premium font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-premium/20 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${course.type === 'Course' ? 'bg-premium-light text-premium' : 'bg-blue-50 text-blue-600'}`}>
                  {course.type === 'Course' ? <BookOpen size={24} /> : <FileText size={24} />}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">
                  {course.type}
                </span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-premium transition-colors">
                {course.title}
              </h4>
              <p className="text-slate-500 text-sm mb-6 flex items-center gap-1">
                <User size={14} /> {course.author}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                <span className="text-slate-600 font-medium text-sm">{course.files} Materials</span>
                <button className="text-premium-dark font-bold text-sm bg-premium-light px-4 py-2 rounded-lg hover:bg-premium hover:text-white transition-colors">
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-premium font-bold text-lg opacity-80">
            <BookOpen size={20} />
            <span>EduGreen</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 EduGreen Platforms. All rights reserved. Premium education for everyone.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-premium transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-premium transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
