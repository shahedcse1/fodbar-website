import React, { useState } from 'react';

const Menu = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState('breakfast');

  // Menu translations
  const menuTranslations = {
    fi: {
      title: 'Ruokalista',
      subtitle: 'Nauti herkullisesta ja ravitsevasta ruoastamme',
      categories: {
        breakfast: 'Aamiainen',
        lunch: 'Lounas',
        snacks: 'Välipala'
      },
      breakfast: {
        items: [
          {
            name: 'Perinteinen Suomalainen Aamiainen',
            description: 'Tuoretta leipää, voita, juustoa, leikkeleitä, marjahilloa',
            dietary: 'Gluteeniton vaihtoehto'
          },
          {
            name: 'Kaurapuuro',
            description: 'Kotimaista kauraa, marjoja, pähkinöitä ja hunajaa',
            dietary: 'Vegaaninen, Gluteeniton'
          },
          {
            name: 'Karjalanpiirakka',
            description: 'Perinteinen karjalanpiirakka munavoin ja juustolla',
            dietary: 'Laktoositon vaihtoehto'
          },
          {
            name: 'Smoothie Bowl',
            description: 'Tuoreita marjoja, jogurttia, granolaa ja siemeniä',
            dietary: 'Vegaaninen vaihtoehto'
          },
          {
            name: 'Pannukakku',
            description: 'Kotitekoinen pannukakku hillon ja kermavaahdoilla',
            dietary: ''
          },
          {
            name: 'Aamiaismunakkaat',
            description: 'Munakas vihanneksilla, juustolla ja tuoreella leivällä',
            dietary: 'Gluteeniton leipä saatavilla'
          }
        ]
      },
      lunch: {
        items: [
          {
            name: 'Lohikeitto',
            description: 'Kermainen lohikeitto perunoilla, porkkanalla ja tillillä',
            dietary: 'Gluteeniton, Sisältää kalaa'
          },
          {
            name: 'Hernekeitto ja Pannukakku',
            description: 'Perinteinen suomalainen hernekeitto, pannukakku jälkiruoaksi',
            dietary: 'Vegaaninen vaihtoehto'
          },
          {
            name: 'Lihapullat ja Perunamuusi',
            description: 'Suomalaiset lihapullat, perunamuusia, puolukkahilloa ja kastiketta',
            dietary: ''
          },
          {
            name: 'Kasvispihvit',
            description: 'Kasvispihvit, tuoreita vihanneksia ja riisiä',
            dietary: 'Vegaaninen, Gluteeniton'
          },
          {
            name: 'Broilerin Fileepihvi',
            description: 'Paistettu broilerin fileepihvi, kasviksia ja perunoita',
            dietary: 'Gluteeniton'
          },
          {
            name: 'Kasviskeitto',
            description: 'Runsas kasviskeitto, tuoretta leipää',
            dietary: 'Vegaaninen, Gluteeniton leipä saatavilla'
          },
          {
            name: 'Paistettu Siika',
            description: 'Paistettu siika, valkokastiketta, perunoita ja salaattia',
            dietary: 'Gluteeniton, Sisältää kalaa'
          },
          {
            name: 'Jauhelihapihvit',
            description: 'Jauhelihapihvit, perunoita, kastiketta ja kasviksia',
            dietary: ''
          }
        ]
      },
      snacks: {
        items: [
          {
            name: 'Korvapuusti',
            description: 'Tuore korvapuusti ja kahvi',
            dietary: ''
          },
          {
            name: 'Mustikkapiirakka',
            description: 'Kotitekoinen mustikkapiirakka kermavaahdolla',
            dietary: 'Vegaaninen vaihtoehto'
          },
          {
            name: 'Voileipä',
            description: 'Tuore voileipä, juusto, leikkele, vihanneksia',
            dietary: 'Gluteeniton leipä saatavilla'
          },
          {
            name: 'Hedelmäsalaatti',
            description: 'Tuoreita kotimaisia ja ulkomaisia hedelmiä',
            dietary: 'Vegaaninen, Gluteeniton'
          },
          {
            name: 'Juusto ja Keksit',
            description: 'Valikoima suomalaisia juustoja, keksejä ja hilloa',
            dietary: 'Gluteeniton vaihtoehto'
          },
          {
            name: 'Jogurtti ja Granola',
            description: 'Suomalainen jogurtti, granolaa ja marjoja',
            dietary: 'Gluteeniton granola saatavilla'
          }
        ]
      }
    },
    en: {
      title: 'Menu',
      subtitle: 'Enjoy our delicious and nutritious food',
      categories: {
        breakfast: 'Breakfast',
        lunch: 'Lunch',
        snacks: 'Snacks'
      },
      breakfast: {
        items: [
          {
            name: 'Traditional Finnish Breakfast',
            description: 'Fresh bread, butter, cheese, cold cuts, berry jam',
            dietary: 'Gluten-free option'
          },
          {
            name: 'Oatmeal Porridge',
            description: 'Finnish oats, berries, nuts and honey',
            dietary: 'Vegan, Gluten-free'
          },
          {
            name: 'Karelian Pie',
            description: 'Traditional Karelian pie with egg butter and cheese',
            dietary: 'Lactose-free option'
          },
          {
            name: 'Smoothie Bowl',
            description: 'Fresh berries, yogurt, granola and seeds',
            dietary: 'Vegan option'
          },
          {
            name: 'Pancakes',
            description: 'Homemade pancakes with jam and whipped cream',
            dietary: ''
          },
          {
            name: 'Breakfast Omelet',
            description: 'Omelet with vegetables, cheese and fresh bread',
            dietary: 'Gluten-free bread available'
          }
        ]
      },
      lunch: {
        items: [
          {
            name: 'Salmon Soup',
            description: 'Creamy salmon soup with potatoes, carrots and dill',
            dietary: 'Gluten-free, Contains fish'
          },
          {
            name: 'Pea Soup and Pancake',
            description: 'Traditional Finnish pea soup, pancake for dessert',
            dietary: 'Vegan option'
          },
          {
            name: 'Meatballs and Mashed Potatoes',
            description: 'Finnish meatballs, mashed potatoes, lingonberry jam and gravy',
            dietary: ''
          },
          {
            name: 'Vegetable Patties',
            description: 'Vegetable patties, fresh vegetables and rice',
            dietary: 'Vegan, Gluten-free'
          },
          {
            name: 'Chicken Breast',
            description: 'Grilled chicken breast, vegetables and potatoes',
            dietary: 'Gluten-free'
          },
          {
            name: 'Vegetable Soup',
            description: 'Rich vegetable soup, fresh bread',
            dietary: 'Vegan, Gluten-free bread available'
          },
          {
            name: 'Fried Whitefish',
            description: 'Fried whitefish, white sauce, potatoes and salad',
            dietary: 'Gluten-free, Contains fish'
          },
          {
            name: 'Ground Beef Patties',
            description: 'Ground beef patties, potatoes, gravy and vegetables',
            dietary: ''
          }
        ]
      },
      snacks: {
        items: [
          {
            name: 'Cinnamon Roll',
            description: 'Fresh cinnamon roll and coffee',
            dietary: ''
          },
          {
            name: 'Blueberry Pie',
            description: 'Homemade blueberry pie with whipped cream',
            dietary: 'Vegan option'
          },
          {
            name: 'Sandwich',
            description: 'Fresh sandwich, cheese, cold cuts, vegetables',
            dietary: 'Gluten-free bread available'
          },
          {
            name: 'Fruit Salad',
            description: 'Fresh local and international fruits',
            dietary: 'Vegan, Gluten-free'
          },
          {
            name: 'Cheese and Crackers',
            description: 'Selection of Finnish cheeses, crackers and jam',
            dietary: 'Gluten-free option'
          },
          {
            name: 'Yogurt and Granola',
            description: 'Finnish yogurt, granola and berries',
            dietary: 'Gluten-free granola available'
          }
        ]
      }
    },
    sv: {
      title: 'Meny',
      subtitle: 'Njut av vår utsökta och näringsrika mat',
      categories: {
        breakfast: 'Frukost',
        lunch: 'Lunch',
        snacks: 'Mellanmål'
      },
      breakfast: {
        items: [
          {
            name: 'Traditionell Finsk Frukost',
            description: 'Färskt bröd, smör, ost, kallskuret, bärsylt',
            dietary: 'Glutenfritt alternativ'
          },
          {
            name: 'Havregrynsgröt',
            description: 'Finsk havre, bär, nötter och honung',
            dietary: 'Vegansk, Glutenfri'
          },
          {
            name: 'Karelska Pirog',
            description: 'Traditionell karelska pirog med äggsmör och ost',
            dietary: 'Laktosfritt alternativ'
          },
          {
            name: 'Smoothie Bowl',
            description: 'Färska bär, yoghurt, granola och frön',
            dietary: 'Veganskt alternativ'
          },
          {
            name: 'Pannkakor',
            description: 'Hemlagade pannkakor med sylt och grädde',
            dietary: ''
          },
          {
            name: 'Frukostomelett',
            description: 'Omelett med grönsaker, ost och färskt bröd',
            dietary: 'Glutenfritt bröd tillgängligt'
          }
        ]
      },
      lunch: {
        items: [
          {
            name: 'Laxsoppa',
            description: 'Krämig laxsoppa med potatis, morötter och dill',
            dietary: 'Glutenfri, Innehåller fisk'
          },
          {
            name: 'Ärtsoppa och Pannkaka',
            description: 'Traditionell finsk ärtsoppa, pannkaka som efterrätt',
            dietary: 'Veganskt alternativ'
          },
          {
            name: 'Köttbullar och Potatismos',
            description: 'Finska köttbullar, potatismos, lingonsylt och sås',
            dietary: ''
          },
          {
            name: 'Grönsaksplättar',
            description: 'Grönsaksplättar, färska grönsaker och ris',
            dietary: 'Vegansk, Glutenfri'
          },
          {
            name: 'Kycklingfilé',
            description: 'Grillad kycklingfilé, grönsaker och potatis',
            dietary: 'Glutenfri'
          },
          {
            name: 'Grönsakssoppa',
            description: 'Rik grönsakssoppa, färskt bröd',
            dietary: 'Vegansk, Glutenfritt bröd tillgängligt'
          },
          {
            name: 'Stekt Sik',
            description: 'Stekt sik, vit sås, potatis och sallad',
            dietary: 'Glutenfri, Innehåller fisk'
          },
          {
            name: 'Köttfärsbiffar',
            description: 'Köttfärsbiffar, potatis, sås och grönsaker',
            dietary: ''
          }
        ]
      },
      snacks: {
        items: [
          {
            name: 'Kanelbulle',
            description: 'Färsk kanelbulle och kaffe',
            dietary: ''
          },
          {
            name: 'Blåbärspaj',
            description: 'Hemlagad blåbärspaj med grädde',
            dietary: 'Veganskt alternativ'
          },
          {
            name: 'Smörgås',
            description: 'Färsk smörgås, ost, kallskuret, grönsaker',
            dietary: 'Glutenfritt bröd tillgängligt'
          },
          {
            name: 'Fruktsallad',
            description: 'Färska lokala och internationella frukter',
            dietary: 'Vegansk, Glutenfri'
          },
          {
            name: 'Ost och Kex',
            description: 'Urval av finska ostar, kex och sylt',
            dietary: 'Glutenfritt alternativ'
          },
          {
            name: 'Yoghurt och Granola',
            description: 'Finsk yoghurt, granola och bär',
            dietary: 'Glutenfri granola tillgänglig'
          }
        ]
      }
    }
  };

  const menu = menuTranslations[language];

  return (
    <div className="mt-20 py-20 bg-gradient-to-br from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">{menu.title}</h1>
          <p className="text-xl text-gray-600">{menu.subtitle}</p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12 space-x-4">
          <button
            onClick={() => setActiveCategory('breakfast')}
            className={`px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
              activeCategory === 'breakfast'
                ? 'bg-[#4E008E] text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-[#4E008E]'
            }`}
          >
            {menu.categories.breakfast}
          </button>
          <button
            onClick={() => setActiveCategory('lunch')}
            className={`px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
              activeCategory === 'lunch'
                ? 'bg-[#4E008E] text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-[#4E008E]'
            }`}
          >
            {menu.categories.lunch}
          </button>
          <button
            onClick={() => setActiveCategory('snacks')}
            className={`px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
              activeCategory === 'snacks'
                ? 'bg-[#4E008E] text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-[#4E008E]'
            }`}
          >
            {menu.categories.snacks}
          </button>
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 gap-6">
          {menu[activeCategory].items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-2 border-[#E0AAFF]"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
              </div>
              <p className="text-gray-600 mb-3 leading-relaxed">{item.description}</p>
              {item.dietary && (
                <div className="inline-block bg-[#E0AAFF]/30 text-[#4E008E] text-sm font-semibold px-3 py-1 rounded-full border border-[#E0AAFF]">
                  {item.dietary}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-16 text-center bg-white p-8 rounded-2xl shadow-lg border-2 border-[#E0AAFF]">
          <p className="text-gray-600 mb-4">
            {language === 'fi' && 'Erikoisruokavaliot huomioidaan. Ota yhteyttä lisätietoja varten.'}
            {language === 'en' && 'Special diets are accommodated. Contact us for more information.'}
            {language === 'sv' && 'Specialdieter beaktas. Kontakta oss för mer information.'}
          </p>
          <p className="text-[#4E008E] font-semibold">
            {language === 'fi' && '📞 Tilaukset: +358 XX XXX XXXX'}
            {language === 'en' && '📞 Orders: +358 XX XXX XXXX'}
            {language === 'sv' && '📞 Beställningar: +358 XX XXX XXXX'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
