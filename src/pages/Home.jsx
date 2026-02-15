import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { translations } from '../App';
import ScrollableReviews from '../components/ScrollableReviews';

const Home = ({ language }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const t = translations[language];

  const slides = [
    {
      image: 'https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/09/Sauteed-reindeer-lingonberry-jam-and-almond-potatoes-which-is-a-Finnish-speciality.jpg?w=1200&h=600&fit=crop',
      title: t.hero.title,
      subtitle: t.hero.subtitle
    },
    {
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=600&fit=crop',
      title: t.services.food.title,
      subtitle: t.services.food.desc
    },
    {
      image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1200&h=600&fit=crop',
      title: t.services.cleaning.title,
      subtitle: t.services.cleaning.desc
    }
  ];

  // Client logos - scrollable
  const clientLogos = [
    'Client 1', 'Client 2', 'Client 3', 'Client 4',
    'Client 5', 'Client 6', 'Client 7', 'Client 8',
    'Client 1', 'Client 2', 'Client 3', 'Client 4' // Duplicates for seamless loop
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div>
      {/* Hero Slider */}
      <div className="relative h-[600px] overflow-hidden mt-20">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r  flex items-center justify-center">
              <div className="text-center text-white px-4 max-w-4xl">
                <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fadeIn">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-8 animate-fadeIn animation-delay-200">{slide.subtitle}</p>
                <Link
                  to="/contact"
                  className="inline-block bg-[#4E008E] hover:bg-[#7B2CBF] text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 animate-fadeIn animation-delay-400"
                >
                  {t.hero.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}
        
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 backdrop-blur-sm rounded-full p-3 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 backdrop-blur-sm rounded-full p-3 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
        
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#4E008E] w-8' : 'bg-white bg-opacity-50 w-3'
              }`}
            />
          ))}
        </div>
      </div>

      {/* About Summary */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.about.title}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop"
                alt="About Fodbar"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">{t.about.content}</p>
              <p className="text-lg text-gray-700 mb-6 font-semibold leading-relaxed text-[#4E008E]">{t.about.mission}</p>
              <Link
                to="/about"
                className="inline-block bg-[#4E008E] hover:bg-[#7B2CBF] text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
              >
                {t.about.readMore}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.services.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#E0AAFF]/30 to-[#C77DFF]/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-[#E0AAFF]">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t.services.food.title}</h3>
              <p className="text-gray-600 leading-relaxed">{t.services.food.desc}</p>
            </div>
            <div className="bg-gradient-to-br from-[#E0AAFF]/30 to-[#C77DFF]/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-[#E0AAFF]">
              <div className="text-6xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t.services.cleaning.title}</h3>
              <p className="text-gray-600 leading-relaxed">{t.services.cleaning.desc}</p>
            </div>
            <div className="bg-gradient-to-br from-[#E0AAFF]/30 to-[#C77DFF]/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-[#E0AAFF]">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t.services.catering.title}</h3>
              <p className="text-gray-600 leading-relaxed">{t.services.catering.desc}</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-block bg-[#4E008E] hover:bg-[#7B2CBF] text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105"
            >
              {t.services.viewAll}
            </Link>
          </div>
        </div>
      </section>

      {/* Client Reviews - Scrollable */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.reviews.title}</h2>
          </div>
          <ScrollableReviews language={language} />
        </div>
      </section>

      {/* Our Clients - Scrollable */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.clients.title}</h2>
          </div>
          <div className="relative">
            <div className="flex space-x-6 animate-scroll">
              {clientLogos.map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-md flex items-center justify-center border border-gray-200 hover:shadow-xl transition-shadow"
                >
                  <div className="text-gray-400 text-center font-semibold">{client}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
