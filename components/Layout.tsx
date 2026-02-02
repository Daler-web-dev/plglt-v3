
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { useTranslation } from './LanguageContext';

const Header: React.FC = () => {
  const { lang, setLang, t } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: { EN: 'COURSES', RU: 'КУРСЫ' }, path: '/courses' },
    { name: { EN: 'ABOUT', RU: 'О ШКОЛЕ' }, path: '/about' },
    { name: { EN: 'CONTACT', RU: 'КОНТАКТЫ' }, path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white border-b-2 border-slate-900">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tighter heading-font">
              POLY<span className="text-yellow-400">GLOT</span>
            </span>
          </Link>

          <nav className="hidden lg:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-slate-900 hover:text-yellow-500 font-bold text-sm tracking-widest transition-colors"
              >
                {t(link.name)}
              </Link>
            ))}
            
            <div className="h-4 w-[1px] bg-slate-200"></div>

            <button
              onClick={() => setLang(lang === 'EN' ? 'RU' : 'EN')}
              className="font-bold text-xs uppercase tracking-widest px-2 py-1 rounded bg-slate-100 hover:bg-yellow-400 transition-colors"
            >
              {lang}
            </button>

            <button 
              onClick={() => navigate('/enroll')}
              className="bg-slate-900 text-white px-8 py-3 rounded-none font-bold text-sm tracking-widest hover:bg-yellow-400 hover:text-slate-900 transition-all neo-shadow"
            >
              {t({ EN: 'FREE LESSON', RU: 'ПРОБНЫЙ УРОК' })}
            </button>
          </nav>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-900">
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b-2 border-slate-900 p-8 space-y-6 animate-in slide-in-from-top">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-2xl font-black text-slate-900"
            >
              {t(link.name)}
            </Link>
          ))}
          <button 
            onClick={() => { navigate('/enroll'); setIsOpen(false); }}
            className="w-full bg-yellow-400 text-slate-900 py-4 font-black text-xl neo-shadow"
          >
            {t({ EN: 'START NOW', RU: 'НАЧАТЬ СЕЙЧАС' })}
          </button>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <span className="text-5xl font-extrabold tracking-tighter heading-font">
            POLY<span className="text-yellow-400">GLOT</span>
          </span>
          <p className="text-slate-400 text-xl max-w-md">
            {t({ 
              EN: 'Building the next generation of global citizens in Uzbekistan.', 
              RU: 'Воспитываем следующее поколение граждан мира в Узбекистане.' 
            })}
          </p>
          <div className="flex space-x-6">
            <Instagram className="cursor-pointer hover:text-yellow-400 transition-colors" size={28} />
            <MessageCircle className="cursor-pointer hover:text-yellow-400 transition-colors" size={28} />
            <Youtube className="cursor-pointer hover:text-yellow-400 transition-colors" size={28} />
          </div>
        </div>

        <div>
          <h4 className="text-yellow-400 font-bold mb-6 tracking-widest">{t({ EN: 'NAVIGATION', RU: 'НАВИГАЦИЯ' })}</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/courses" className="hover:text-yellow-400 transition-colors">COURSES</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition-colors">THE METHOD</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">BRANCHES</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-yellow-400 font-bold tracking-widest">{t({ EN: 'JOIN US', RU: 'К НАМ' })}</h4>
          <button className="bg-yellow-400 text-slate-900 px-6 py-3 font-bold w-full hover:bg-white transition-colors">
            {t({ EN: 'BECOME A TEACHER', RU: 'СТАТЬ УЧИТЕЛЕМ' })}
          </button>
          <div className="text-xs text-slate-500">
            Tashkent, Uzbekistan<br/>
            Amir Temur Ave 108
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 mt-20 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 uppercase tracking-widest">
        © 2025 Polyglot Language School. Engineered for fluency.
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen selection:bg-yellow-400 selection:text-slate-900">
      <Header />
      <main className="flex-grow pt-20 overflow-x-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
};
