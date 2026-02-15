import React from 'react';
import { Link } from 'react-router-dom';
import { translations } from '../App';

const Footer = ({ language }) => {
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-[#C77DFF] mb-4">Fodbar</h3>
            <p className="text-gray-400">{t.footer.quality}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#9D4EDD]">{t.nav.home}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/about" className="hover:text-[#C77DFF] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#C77DFF] transition-colors">
                  {t.nav.services}
                </Link>
              </li>

              <li>
                <Link to="/menu" className="hover:text-[#C77DFF] transition-colors">
                  {t.nav.menu}
                </Link>
              </li>
               <li>
                <Link to="/team" className="hover:text-[#C77DFF] transition-colors">
                  {t.nav.team}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#9D4EDD]">{t.services.title}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{t.services.food.title}</li>
              <li>{t.services.cleaning.title}</li>
              <li>{t.services.catering.title}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#9D4EDD]">{t.contact.info}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{t.contact.addressText}</li>
              <li>+358 XX XXX XXXX</li>
              <li>info@fodbar.fi</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
