import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { translations } from '../App';

const Contact = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const t = translations[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      language === 'fi' ? 'Kiitos viestistäsi! Otamme yhteyttä pian.' :
      language === 'en' ? 'Thank you for your message! We will contact you soon.' :
      'Tack för ditt meddelande! Vi kontaktar dig snart.'
    );
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="mt-20 py-20 bg-gradient-to-br from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">{t.contact.title}</h1>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          {language === 'fi' && 'Olemme täällä auttamassa. Ota yhteyttä ja kerro, miten voimme palvella.'}
          {language === 'en' && 'We\'re here to help. Get in touch and tell us how we can serve you.'}
          {language === 'sv' && 'Vi är här för att hjälpa. Kontakta oss och berätta hur vi kan hjälpa dig.'}
        </p>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">{t.contact.name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E008E] focus:border-transparent transition-all"
                  placeholder={language === 'fi' ? 'Nimesi' : language === 'en' ? 'Your name' : 'Ditt namn'}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">{t.contact.email}</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E008E] focus:border-transparent transition-all"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">{t.contact.phone}</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E008E] focus:border-transparent transition-all"
                  placeholder="+358 XX XXX XXXX"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">{t.contact.message}</label>
                <textarea
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E008E] focus:border-transparent transition-all resize-none"
                  placeholder={language === 'fi' ? 'Viestisi...' : language === 'en' ? 'Your message...' : 'Ditt meddelande...'}
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#4E008E] to-[#7B2CBF] hover:from-[#7B2CBF] hover:to-[#7B2CBF] text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                {t.contact.send}
              </button>
            </form>
          </div>
          
          {/* Contact Information */}
          <div>
            <div className="bg-gradient-to-br from-[#4E008E] to-[#7B2CBF] p-8 rounded-2xl shadow-xl text-white mb-6">
              <h2 className="text-2xl font-bold mb-6">{t.contact.info}</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contact.address}</p>
                    <p className="text-[#E0AAFF]">{t.contact.addressText}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contact.phone}</p>
                    <p className="text-[#E0AAFF]">+358 XX XXX XXXX</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{t.contact.email}</p>
                    <p className="text-[#E0AAFF]">info@fodbar.fi</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map or Image */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop"
                alt="Office Location"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Business Hours */}
            <div className="bg-white p-6 rounded-2xl shadow-xl mt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {language === 'fi' && 'Aukioloajat'}
                {language === 'en' && 'Business Hours'}
                {language === 'sv' && 'Öppettider'}
              </h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>{language === 'fi' ? 'Maanantai - Perjantai' : language === 'en' ? 'Monday - Friday' : 'Måndag - Fredag'}</span>
                  <span className="font-semibold">8:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'fi' ? 'Lauantai - Sunnuntai' : language === 'en' ? 'Saturday - Sunday' : 'Lördag - Söndag'}</span>
                  <span className="font-semibold">{language === 'fi' ? 'Suljettu' : language === 'en' ? 'Closed' : 'Stängt'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
