
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './components/LanguageContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { Enroll } from './pages/Enroll';

const AboutPlaceholder: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
    <h1 className="text-5xl font-bold">About SkyLimit</h1>
    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
      Founded in 2020, we have grown from a small group of passionate teachers to a leading international language school.
    </p>
  </div>
);

const ContactPlaceholder: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
    <h1 className="text-5xl font-bold">Get in Touch</h1>
    <p className="text-xl text-slate-500">Visit us at: 123 Education Lane, Learning City</p>
    <p className="text-xl text-slate-500">Call us: +7 (999) 000-00-00</p>
  </div>
);

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/enroll" element={<Enroll />} />
            <Route path="/about" element={<AboutPlaceholder />} />
            <Route path="/contact" element={<ContactPlaceholder />} />
          </Routes>
        </Layout>
      </Router>
    </LanguageProvider>
  );
};

export default App;
