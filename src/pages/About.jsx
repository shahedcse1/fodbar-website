import React from 'react';
import { translations } from '../App';

const About = ({ language }) => {
  const t = translations[language];

  return (
    <div className="mt-20 py-20 bg-gradient-to-br from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center animate-fadeIn">{t.about.title}</h1>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="animate-slideInLeft">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop"
              alt="Fodbar Office"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div className="flex flex-col justify-center animate-slideInRight">
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">{t.about.content}</p>
            <p className="text-xl text-[#4E008E] mb-6 font-semibold leading-relaxed">{t.about.mission}</p>
            <p className="text-lg text-gray-600 leading-relaxed">{t.about.promise}</p>
          </div>
        </div>
        
        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-8 bg-gradient-to-br from-[#E0AAFF]/40 to-[#C77DFF]/30 rounded-2xl shadow-lg transform hover:scale-105 transition-transform border-2 border-[#E0AAFF]">
            <div className="text-6xl font-bold text-[#4E008E] mb-2">20+</div>
            <p className="text-gray-700 font-semibold text-lg">{t.about.experience}</p>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-[#E0AAFF]/40 to-[#C77DFF]/30 rounded-2xl shadow-lg transform hover:scale-105 transition-transform border-2 border-[#E0AAFF]">
            <div className="text-6xl font-bold text-[#4E008E] mb-2">100+</div>
            <p className="text-gray-700 font-semibold text-lg">{t.about.clients}</p>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-[#E0AAFF]/40 to-[#C77DFF]/30 rounded-2xl shadow-lg transform hover:scale-105 transition-transform border-2 border-[#E0AAFF]">
            <div className="text-6xl font-bold text-[#4E008E] mb-2">50+</div>
            <p className="text-gray-700 font-semibold text-lg">{t.about.staff}</p>
          </div>
        </div>

        {/* Additional Images */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop"
            alt="Food Service"
            className="rounded-2xl shadow-xl w-full"
          />
          <img
            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&h=400&fit=crop"
            alt="Professional Service"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
