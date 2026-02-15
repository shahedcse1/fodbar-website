import React from 'react';
import { translations } from '../App';

const Services = ({ language }) => {
  const t = translations[language];

  return (
    <div className="mt-20 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-16 text-center">{t.services.title}</h1>
        
        <div className="space-y-20">
          {/* Food Services */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop"
                alt="Food Services"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-6xl mb-4">🍽️</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.services.food.title}</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">{t.services.food.desc}</p>
              <ul className="space-y-3">
                {t.services.food.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#4E008E] mr-3 text-2xl">✓</span>
                    <span className="text-gray-600 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Cleaning Services */}
          <div className="grid md:grid-cols-2 gap-12 items-center bg-gradient-to-br from-[#E0AAFF]/30 to-[#C77DFF]/20 border-2 border-[#E0AAFF] p-8 rounded-3xl">
            <div>
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.services.cleaning.title}</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">{t.services.cleaning.desc}</p>
              <ul className="space-y-3">
                {t.services.cleaning.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#4E008E] mr-3 text-2xl">✓</span>
                    <span className="text-gray-600 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&h=600&fit=crop"
                alt="Cleaning Services"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>

          {/* Catering Services */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop"
                alt="Catering Services"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.services.catering.title}</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">{t.services.catering.desc}</p>
              <ul className="space-y-3">
                {t.services.catering.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#4E008E] mr-3 text-2xl">✓</span>
                    <span className="text-gray-600 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-r from-[#4E008E] to-[#7B2CBF] text-white p-12 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">
            {language === 'fi' && 'Kiinnostuitko palveluistamme?'}
            {language === 'en' && 'Interested in our services?'}
            {language === 'sv' && 'Intresserad av våra tjänster?'}
          </h2>
          <p className="text-xl mb-8">
            {language === 'fi' && 'Ota yhteyttä, niin keskustellaan, miten voimme auttaa yritystäsi.'}
            {language === 'en' && 'Contact us and let\'s discuss how we can help your business.'}
            {language === 'sv' && 'Kontakta oss så diskuterar vi hur vi kan hjälpa ditt företag.'}
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#4E008E] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            {t.hero.cta}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
