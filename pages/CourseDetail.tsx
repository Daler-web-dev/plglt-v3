
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Clock, BarChart, BookOpen, Users } from 'lucide-react';
import { useTranslation } from '../components/LanguageContext';
import { COURSES } from '../constants';

export const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return <div className="p-20 text-center">Course not found</div>;
  }

  return (
    <div className="pb-20">
      <div className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={() => navigate(-1)}
            className="inline-flex items-center space-x-2 text-slate-400 hover:text-white mb-12 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>{t({ EN: 'Back to courses', RU: 'Назад к курсам' })}</span>
          </button>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="bg-blue-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">{course.category}</span>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">{t(course.title)}</h1>
              <p className="text-xl text-slate-300 leading-relaxed">{t(course.description)}</p>
              <div className="flex flex-wrap gap-6 text-sm text-slate-300 pt-4">
                <div className="flex items-center space-x-2"><Clock size={18} className="text-blue-500" /> <span>{course.duration}</span></div>
                <div className="flex items-center space-x-2"><BarChart size={18} className="text-blue-500" /> <span>{course.level}</span></div>
                <div className="flex items-center space-x-2"><Users size={18} className="text-blue-500" /> <span>Small groups</span></div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-blue-600 rounded-[2rem] rotate-3 -z-10 opacity-20"></div>
              <img src={course.image} alt={course.title.EN} className="rounded-[2rem] shadow-2xl w-full h-[400px] object-cover" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
            <section className="space-y-6">
              <h2 className="text-3xl font-bold">{t({ EN: 'Course Overview', RU: 'Обзор курса' })}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{t(course.longDescription)}</p>
            </section>

            <section className="space-y-6">
              <h2 className="text-3xl font-bold">{t({ EN: 'What you will learn', RU: 'Что вы узнаете' })}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {t(course.features).map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3 p-4 bg-white rounded-xl border border-slate-100">
                    <CheckCircle2 className="text-green-500 mt-0.5 shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6 sticky top-24">
              <div className="space-y-2">
                <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Course Price</div>
                <div className="text-4xl font-extrabold text-slate-900">{course.price}</div>
              </div>
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex justify-between"><span>Registration fee:</span> <span className="font-bold">Included</span></li>
                <li className="flex justify-between"><span>Study materials:</span> <span className="font-bold">Digital access</span></li>
                <li className="flex justify-between"><span>Certificate:</span> <span className="font-bold">Upon completion</span></li>
              </ul>
              <button 
                onClick={() => navigate('/enroll')}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                {t({ EN: 'Enroll Now', RU: 'Записаться' })}
              </button>
              <p className="text-xs text-center text-slate-400">Cancel or switch levels anytime after first month.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
