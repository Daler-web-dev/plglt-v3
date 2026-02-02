
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Zap, Trophy, Users, Globe, Smile, CheckCircle, ChevronRight } from 'lucide-react';
import { useTranslation } from '../components/LanguageContext';
import { COURSES, REVIEWS } from '../constants';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="space-y-0">
      {/* Editorial Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white px-6 py-20 overflow-hidden border-b-2 border-slate-900">
        <div className="absolute top-10 right-[-10%] text-[20rem] font-black text-slate-50 leading-none select-none heading-font z-0">
          POLYGLOT
        </div>
        
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-block bg-slate-900 text-yellow-400 px-4 py-1 font-black text-xs tracking-widest uppercase">
              #1 Language Center in Tashkent
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase heading-font">
              STOP STUDYING.<br/>
              <span className="text-yellow-400">START SPEAKING.</span>
            </h1>
            <p className="text-2xl text-slate-600 max-w-xl font-medium leading-tight">
              {t({ 
                EN: 'Forget boring grammar drills. Dive into real English with immersive methods and certified experts.', 
                RU: 'Забудьте о скучной грамматике. Погрузитесь в реальный английский с нашими экспертами.' 
              })}
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <button 
                onClick={() => navigate('/enroll')}
                className="bg-slate-900 text-white px-10 py-5 font-black text-xl hover:bg-yellow-400 hover:text-slate-900 transition-all neo-shadow"
              >
                {t({ EN: 'CLAIM FREE LESSON', RU: 'ЗАБРАТЬ УРОК' })}
              </button>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white object-cover" />
                  ))}
                </div>
                <div className="text-sm font-bold">
                  <div className="flex text-yellow-500"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                  5,000+ Happy Students
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative z-10 bg-slate-100 p-4 border-2 border-slate-900 neo-shadow">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" className="w-full grayscale hover:grayscale-0 transition-all duration-700" alt="Polyglot Students" />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 -z-10 animate-spin-slow"></div>
          </div>
        </div>
      </section>

      {/* Marquee - The Bold Element */}
      <div className="marquee-container border-b-2 border-slate-900 text-3xl md:text-5xl py-6">
        <div className="marquee-content space-x-20">
          <span>NO GRAMMAR STRESS • SPEAK FLUENTLY • IELTS 8.0+ • OXFORD METHODS • LEARN BY DOING • ENGLISH ONLY ZONE • </span>
          <span>NO GRAMMAR STRESS • SPEAK FLUENTLY • IELTS 8.0+ • OXFORD METHODS • LEARN BY DOING • ENGLISH ONLY ZONE • </span>
        </div>
      </div>

      {/* Stats Section */}
      <section className="bg-white py-24 border-b-2 border-slate-900">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Years', val: '12+', sub: 'of Excellence' },
            { label: 'Teachers', val: '45+', sub: 'Certified Pros' },
            { label: 'IELTS Average', val: '7.5', sub: 'Last Year' },
            { label: 'Satisfaction', val: '98%', sub: 'Rating' },
          ].map((s, idx) => (
            <div key={idx} className="space-y-2 border-l-2 border-slate-100 pl-6">
              <div className="text-5xl font-black heading-font text-slate-900">{s.val}</div>
              <div className="text-sm font-black uppercase text-slate-400 tracking-widest">{s.label}</div>
              <div className="text-xs font-medium text-slate-500">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Polyglot - "The Bold Method" */}
      <section className="bg-slate-50 py-32 border-b-2 border-slate-900 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-10">
            <h2 className="text-6xl md:text-8xl font-black heading-font uppercase leading-none tracking-tighter lg:w-1/2">
              WHY <span className="text-yellow-400">POLYGLOT</span><br/> IS DIFFERENT
            </h2>
            <p className="text-xl text-slate-600 max-w-xl lg:w-1/2 pt-4">
              We ditched the traditional Soviet-style education. No more passive listening or translating sentences. You start speaking from the second you enter our doors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-0 border-2 border-slate-900">
            {[
              { icon: <Zap size={40}/>, title: 'ACTIVE IMMERSION', text: 'We maintain a 100% English-only environment in our classes and common areas.' },
              { icon: <Trophy size={40}/>, title: 'RESULTS ORIENTED', text: 'We don\'t just teach; we prepare you for specific life milestones like IELTS or jobs.' },
              { icon: <Smile size={40}/>, title: 'GAMIFIED LEARNING', text: 'Our methodology includes roleplay, projects, and social competitions to boost memory.' },
            ].map((item, i) => (
              <div key={i} className="p-12 bg-white border-r-2 last:border-r-0 border-slate-900 hover:bg-yellow-400 transition-colors group">
                <div className="mb-8 text-slate-900 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-3xl font-black heading-font mb-4 tracking-tighter">{item.title}</h3>
                <p className="text-slate-600 font-medium group-hover:text-slate-900">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses - Editorial Style */}
      <section className="py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-6xl font-black heading-font uppercase tracking-tighter">OUR TRACKS</h2>
            <button 
              onClick={() => navigate('/courses')}
              className="group flex items-center space-x-3 text-xl font-black uppercase tracking-tighter hover:text-yellow-500 transition-colors"
            >
              <span>SEE ALL TRACKS</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {COURSES.map((course) => (
              <div key={course.id} className="group relative">
                <div className="aspect-[4/5] bg-slate-100 overflow-hidden border-2 border-slate-900 neo-shadow-hover transition-all">
                  <img src={course.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" alt={course.title.EN} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                    <button 
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="bg-yellow-400 text-slate-900 py-4 font-black text-xl flex items-center justify-center space-x-2"
                    >
                      <span>ENROLL NOW</span>
                      <ChevronRight />
                    </button>
                  </div>
                </div>
                <div className="mt-8 space-y-2">
                  <div className="text-xs font-black uppercase tracking-[0.2em] text-yellow-500">{course.category}</div>
                  <h3 className="text-4xl font-black heading-font tracking-tighter uppercase">{t(course.title)}</h3>
                  <p className="text-slate-500 font-medium">{t(course.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Social Proof */}
      <section className="bg-slate-900 py-32">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black text-white heading-font uppercase tracking-tighter">THE POLYGLOT FAM</h2>
            <p className="text-slate-400 text-xl mt-4">Don't take our word for it. Ask our students.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-12 neo-shadow group hover:bg-yellow-400 transition-colors">
                <div className="flex items-center space-x-6 mb-8">
                  <img src={review.avatar} className="w-20 h-20 rounded-none border-4 border-slate-900 object-cover" alt={review.name} />
                  <div>
                    <div className="text-2xl font-black heading-font tracking-tighter">{review.name}</div>
                    <div className="text-sm font-bold text-slate-500 group-hover:text-slate-900">{t(review.role)}</div>
                  </div>
                </div>
                <p className="text-2xl font-bold leading-tight italic">"{t(review.text)}"</p>
                <div className="mt-8 flex text-slate-900">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Ultra Bold */}
      <section className="py-40 bg-yellow-400">
        <div className="max-w-[1440px] mx-auto px-6 text-center space-y-12">
          <h2 className="text-7xl md:text-9xl font-black text-slate-900 heading-font leading-none tracking-tighter">
            READY TO JOIN<br/> THE ELITE?
          </h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <button 
              onClick={() => navigate('/enroll')}
              className="bg-slate-900 text-white px-16 py-8 font-black text-3xl hover:bg-white hover:text-slate-900 transition-all neo-shadow"
            >
              BOOK A FREE DEMO
            </button>
            <div className="text-left space-y-2">
              <div className="flex items-center space-x-2 font-black text-xl">
                <CheckCircle size={24} />
                <span>FREE PLACEMENT TEST</span>
              </div>
              <div className="flex items-center space-x-2 font-black text-xl">
                <CheckCircle size={24} />
                <span>NO COMMITMENT</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
