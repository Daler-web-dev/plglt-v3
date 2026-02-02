
import React, { useState } from 'react';
import { useTranslation } from '../components/LanguageContext';
import { CheckCircle2, Loader2 } from 'lucide-react';

export const Enroll: React.FC = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-green-600">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">{t({ EN: 'Application Sent!', RU: 'Заявка отправлена!' })}</h1>
        <p className="text-slate-500 text-lg">
          {t({ 
            EN: 'Thank you for choosing SkyLimit. Our administrator will contact you within 2 hours to confirm your first free lesson.', 
            RU: 'Спасибо, что выбрали SkyLimit. Наш администратор свяжется с вами в течение 2 часов для подтверждения первого пробного урока.' 
          })}
        </p>
        <button 
          onClick={() => window.location.hash = '/'}
          className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all"
        >
          {t({ EN: 'Return Home', RU: 'На главную' })}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          {t({ EN: 'Ready to Transform Your English?', RU: 'Готовы изменить свой английский?' })}
        </h1>
        <p className="text-xl text-slate-500">
          {t({ 
            EN: 'Fill out this quick form and we will help you choose the best program for your goals.', 
            RU: 'Заполните эту форму, и мы поможем вам выбрать лучшую программу для ваших целей.' 
          })}
        </p>
        <div className="space-y-4">
          {[
            { EN: 'Free level placement test', RU: 'Бесплатное тестирование уровня' },
            { EN: 'Personal learning roadmap', RU: 'Индивидуальный план обучения' },
            { EN: 'First lesson with a native speaker', RU: 'Первый урок с носителем' }
          ].map((item, i) => (
            <div key={i} className="flex items-center space-x-3 text-slate-700 font-medium">
              <div className="bg-blue-100 p-1 rounded-full text-blue-600"><CheckCircle2 size={18} /></div>
              <span>{t(item)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 relative">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">{t({ EN: 'First Name', RU: 'Имя' })}</label>
              <input required type="text" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">{t({ EN: 'Phone Number', RU: 'Телефон' })}</label>
              <input required type="tel" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Email</label>
            <input required type="email" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">{t({ EN: 'Choose Level (If known)', RU: 'Ваш уровень (если знаете)' })}</label>
            <select className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
              <option>Not sure</option>
              <option>Beginner (A1)</option>
              <option>Intermediate (B1)</option>
              <option>Advanced (C1)</option>
            </select>
          </div>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-5 rounded-xl font-bold text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center space-x-3"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              <span>{t({ EN: 'Submit Application', RU: 'Отправить заявку' })}</span>
            )}
          </button>
          <p className="text-xs text-center text-slate-400">
            {t({ 
              EN: 'By submitting you agree to our privacy policy and terms of service.', 
              RU: 'Отправляя форму, вы соглашаетесь с нашей политикой конфиденциальности.' 
            })}
          </p>
        </form>
      </div>
    </div>
  );
};
