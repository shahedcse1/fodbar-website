import React from 'react';
import { translations } from '../App';

const Team = ({ language }) => {
  const t = translations[language];

  const teamMembers = [
    {
      key: 'ceo',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop'
    },
    {
      key: 'operations',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop'
    },
    {
      key: 'chef',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop'
    },
    {
      key: 'manager',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=500&fit=crop'
    }
  ];

  return (
    <div className="mt-20 py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">{t.team.title}</h1>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          {language === 'fi' && 'Ammattitaitoinen tiimimme on sitoutunut tarjoamaan parasta mahdollista palvelua.'}
          {language === 'en' && 'Our professional team is committed to providing the best possible service.'}
          {language === 'sv' && 'Vårt professionella team är dedikerat att erbjuda bästa möjliga service.'}
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={member.key} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden group">
                <img
                  src={member.image}
                  alt={t.team[member.key].name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.team[member.key].name}</h3>
                <p className="text-emerald-600 font-semibold mb-3">{t.team[member.key].role}</p>
                <p className="text-gray-600 leading-relaxed">{t.team[member.key].bio}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Team Values */}
        <div className="mt-20 bg-white rounded-3xl shadow-xl p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {language === 'fi' && 'Arvomme'}
            {language === 'en' && 'Our Values'}
            {language === 'sv' && 'Våra värderingar'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language === 'fi' && 'Laatu'}
                {language === 'en' && 'Quality'}
                {language === 'sv' && 'Kvalitet'}
              </h3>
              <p className="text-gray-600">
                {language === 'fi' && 'Sitoudumme korkeimpaan laatuun kaikessa tekemisessämme'}
                {language === 'en' && 'We commit to the highest quality in everything we do'}
                {language === 'sv' && 'Vi förbinder oss till högsta kvalitet i allt vi gör'}
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language === 'fi' && 'Yhteistyö'}
                {language === 'en' && 'Partnership'}
                {language === 'sv' && 'Partnerskap'}
              </h3>
              <p className="text-gray-600">
                {language === 'fi' && 'Rakennamme pitkäaikaisia kumppanuuksia asiakkaidemme kanssa'}
                {language === 'en' && 'We build long-term partnerships with our clients'}
                {language === 'sv' && 'Vi bygger långsiktiga partnerskap med våra kunder'}
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language === 'fi' && 'Kestävyys'}
                {language === 'en' && 'Sustainability'}
                {language === 'sv' && 'Hållbarhet'}
              </h3>
              <p className="text-gray-600">
                {language === 'fi' && 'Minimoimme hävikin ja toimimme kestävästi'}
                {language === 'en' && 'We minimize waste and operate sustainably'}
                {language === 'sv' && 'Vi minimerar svinn och arbetar hållbart'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
