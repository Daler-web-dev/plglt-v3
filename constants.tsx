
import React from 'react';
import { Course, Benefit, Review } from './types';

export const COURSES: Course[] = [
  {
    id: 'general-english',
    title: { EN: 'Standard Course', RU: 'Основной курс' },
    description: { 
      EN: 'The fastest way to start speaking English from scratch.', 
      RU: 'Самый быстрый способ начать говорить на английском с нуля.' 
    },
    longDescription: {
      EN: 'Our signature standard course focuses on overcoming the language barrier. No boring textbooks, only real-life scenarios.',
      RU: 'Наш фирменный курс направлен на преодоление языкового барьера. Никаких скучных учебников, только реальные ситуации.'
    },
    category: 'General',
    level: 'A1 - B2',
    duration: '4 months',
    price: '900,000 UZS/mo',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    features: {
      EN: ['Speaking focus', 'Oxford Materials', 'Conversation club'],
      RU: ['Упор на говорение', 'Материалы Oxford', 'Разговорный клуб']
    }
  },
  {
    id: 'ielts-rocket',
    title: { EN: 'IELTS Rocket', RU: 'IELTS Ракета' },
    description: { 
      EN: 'Intensive 2-month bootcamp for 7.5+ scores.', 
      RU: 'Интенсивный 2-месячный буткемп для баллов 7.5+.' 
    },
    longDescription: {
      EN: 'Designed for ambitious students. Mock tests every Saturday, feedback from certified examiners.',
      RU: 'Для амбициозных студентов. Пробные тесты каждую субботу, отзывы от сертифицированных экзаменаторов.'
    },
    category: 'Exam',
    level: 'B2+',
    duration: '2 months',
    price: '1,200,000 UZS/mo',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    features: {
      EN: ['Mock exams', 'Daily writing', 'Tips for 8.0+'],
      RU: ['Пробные экзамены', 'Ежедневное письмо', 'Советы для 8.0+']
    }
  },
  {
    id: 'kids-pro',
    title: { EN: 'Polyglot Kids', RU: 'Polyglot Дети' },
    description: { 
      EN: 'Learning through play for ages 7-12.', 
      RU: 'Обучение через игру для детей 7-12 лет.' 
    },
    longDescription: {
      EN: 'We turn English into an adventure. Games, cartoons, and fun projects.',
      RU: 'Мы превращаем английский в приключение. Игры, мультфильмы и интересные проекты.'
    },
    category: 'Kids',
    level: 'A0 - A2',
    duration: 'Ongoing',
    price: '750,000 UZS/mo',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    features: {
      EN: ['Gamified lessons', 'Creative tasks', 'Small groups'],
      RU: ['Игровые уроки', 'Творческие задания', 'Малые группы']
    }
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    icon: 'Zap',
    title: { EN: 'Immersion Method', RU: 'Метод погружения' },
    description: { EN: 'English only from the first lesson.', RU: 'Только английский с первого урока.' }
  },
  {
    id: 2,
    icon: 'Trophy',
    title: { EN: 'Certified Pros', RU: 'Сертифицированные профи' },
    description: { EN: 'CELTA and DELTA certified instructors.', RU: 'Инструкторы с сертификатами CELTA и DELTA.' }
  },
  {
    id: 3,
    icon: 'MapPin',
    title: { EN: 'Central Locations', RU: 'Центральные локации' },
    description: { EN: 'Study in the heart of Tashkent.', RU: 'Учитесь в самом центре Ташкента.' }
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Sardor Rahimboev',
    role: { EN: 'Student', RU: 'Студент' },
    text: { 
      EN: 'Polyglot is the only place where I actually stopped being afraid to speak.', 
      RU: 'Polyglot — единственное место, где я действительно перестал бояться говорить.' 
    },
    avatar: 'https://i.pravatar.cc/150?u=sardor'
  },
  {
    id: 2,
    name: 'Madina Ismoilova',
    role: { EN: 'IT Recruiter', RU: 'IT-рекрутер' },
    text: { 
      EN: 'The Business English course was a game changer for my job interviews.', 
      RU: 'Курс бизнес-английского изменил правила игры на моих собеседованиях.' 
    },
    avatar: 'https://i.pravatar.cc/150?u=madina'
  }
];
