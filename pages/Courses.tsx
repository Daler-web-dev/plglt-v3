
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../components/LanguageContext';
import { COURSES } from '../constants';
import { Search, Filter } from 'lucide-react';

export const Courses: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'General', 'Exam', 'Business', 'Kids'];

  const filteredCourses = useMemo(() => {
    if (activeFilter === 'All') return COURSES;
    return COURSES.filter(c => c.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-slate-900">{t({ EN: 'Our Courses', RU: 'Наши курсы' })}</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          {t({ 
            EN: 'Tailored programs for every age and goal. Find your perfect level.', 
            RU: 'Индивидуальные программы для любого возраста и целей. Найди свой уровень.' 
          })}
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                activeFilter === f ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder={t({ EN: 'Search courses...', RU: 'Поиск курсов...' })}
            className="w-full bg-slate-50 border-none rounded-full px-12 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map(course => (
          <div key={course.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all h-full flex flex-col">
            <div className="h-64 overflow-hidden relative">
              <img src={course.image} alt={course.title.EN} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full">{course.level}</span>
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{course.duration}</span>
              </div>
            </div>
            <div className="p-8 flex-grow space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{t(course.title)}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{t(course.description)}</p>
              <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                <span className="text-2xl font-bold text-slate-900">{course.price}</span>
                <button 
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-600 transition-all"
                >
                  {t({ EN: 'Details', RU: 'Подробнее' })}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
