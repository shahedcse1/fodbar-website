import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Menu from './pages/Menu';

// Translation data
export const translations = {
  fi: {
    nav: {
      home: 'Etusivu',
      about: 'Meistä',
      services: 'Palvelut',
      menu: 'Ruokalista',
      team: 'Tiimimme',
      contact: 'Yhteystiedot'
    },
    hero: {
      title: 'Kokonaisvaltaiset Ruokapalveluratkaisut',
      subtitle: 'Hyvää, ravitsevaa ja laadukasta ruokaa järkevin kustannuksin',
      cta: 'Ota yhteyttä'
    },
    about: {
      title: 'Tietoa Meistä',
      content: 'Fodbar perustettiin kesäkuussa 2020 tarjoamaan kokonaisvaltaisia ruokapalveluratkaisuita julkiselle ja yksityiselle sektorille. Fodbarin synnyn taustalla on halumme tarjota hyvää, ravitsevaa ja laadukasta ruokaa järkevin kustannuksin. Konseptissamme vuosikymmenien kokemus ruuanvalmistus- ja henkilöstöalalta yhdistyy innovaatioihin.',
      mission: 'Toimintamme ytimessä on hävikin optimointi ja henkilöstökokonaisuuksien hallinta.',
      readMore: 'Lue lisää',
      experience: 'Vuotta kokemusta',
      clients: 'Tyytyväistä asiakasta',
      staff: 'Ammattitaitoista työntekijää',
      promise: 'Tämän yhdistelmän ansiosta pystymme tarjoamaan markkinoiden vaivattomimmat, laadukkaimmat ja kustannustehokkaimmat ruokapalveluratkaisut.'
    },
    services: {
      title: 'Palvelumme',
      food: {
        title: 'Ruokapalvelut',
        desc: 'Laadukkaat ja ravitsevat ruokapalveluratkaisut yrityksille ja julkiselle sektorille.',
        features: ['Päivittäinen lounaspalvelu', 'Räätälöidyt ruokalistat', 'Erikoisruokavaliot']
      },
      cleaning: {
        title: 'Siivouspalvelut',
        desc: 'Ammattimaiset siivouspalvelut toimistotiloja ja laitoksia varten.',
        features: ['Toimistotilojen siivous', 'Keittiöiden puhdistus', 'Erikoispuhdistus']
      },
      catering: {
        title: 'Catering',
        desc: 'Kokonaisvaltaiset catering-ratkaisut tapahtumiin ja tilaisuuksiin.',
        features: ['Yritystapahtumat', 'Juhlat ja tilaisuudet', 'Kokous- ja seminaaripalvelut']
      },
      viewAll: 'Näytä kaikki palvelut'
    },
    reviews: {
      title: 'Asiakasarvostelut',
      review1: {
        text: 'Fodbar on mullistanut ruokapalvelumme. Laatu on erinomainen ja henkilökunta ammattimaista.',
        author: 'Maria Korhonen',
        company: 'Helsinki Tech Oy'
      },
      review2: {
        text: 'Kustannustehokkuus ja joustavuus ovat tehneet yhteistyöstä erittäin sujuvaa.',
        author: 'Jukka Virtanen',
        company: 'Tampereen Palvelut'
      },
      review3: {
        text: 'Hävikki on vähentynyt merkittävästi ja työntekijät ovat tyytyväisiä ruokaan.',
        author: 'Anna Mäkinen',
        company: 'Vantaan Koulutuskeskus'
      }
    },
    clients: {
      title: 'Asiakkaamme'
    },
    team: {
      title: 'Tiimimme',
      ceo: {
        name: 'Mikko Nieminen',
        role: 'Toimitusjohtaja',
        bio: 'Yli 20 vuoden kokemus ravintola-alalta'
      },
      operations: {
        name: 'Laura Salminen',
        role: 'Operatiivinen johtaja',
        bio: 'Erikoistunut henkilöstöjohtamiseen'
      },
      chef: {
        name: 'Pekka Lahtinen',
        role: 'Keittiömestari',
        bio: '15 vuotta kokemusta ammattikeittiöistä'
      },
      manager: {
        name: 'Sari Koskinen',
        role: 'Palvelupäällikkö',
        bio: 'Asiantuntija asiakaspalvelussa'
      }
    },
    contact: {
      title: 'Ota Yhteyttä',
      name: 'Nimi',
      email: 'Sähköposti',
      phone: 'Puhelin',
      message: 'Viesti',
      send: 'Lähetä viesti',
      info: 'Yhteystiedot',
      address: 'Osoite',
      addressText: 'Tampere, Suomi'
    },
    footer: {
      rights: '© 2024 Fodbar. Kaikki oikeudet pidätetään.',
      quality: 'Laatua ja kestävyyttä'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      menu: 'Menu',   
      team: 'Our Team',
      contact: 'Contact'
    },
    hero: {
      title: 'Comprehensive Food Service Solutions',
      subtitle: 'Good, nutritious and quality food at reasonable costs',
      cta: 'Contact Us'
    },
    about: {
      title: 'About Us',
      content: 'Fodbar was founded in June 2020 to provide comprehensive food service solutions for the public and private sectors. Behind Fodbar\'s creation is our desire to offer good, nutritious and quality food at reasonable costs. Our concept combines decades of experience in food preparation and personnel management with innovations.',
      mission: 'At the core of our operations is waste optimization and personnel management.',
      readMore: 'Read more',
      experience: 'Years of Experience',
      clients: 'Satisfied Clients',
      staff: 'Professional Staff',
      promise: 'This combination allows us to offer the market\'s most effortless, highest quality, and most cost-effective food service solutions.'
    },
    services: {
      title: 'Our Services',
      food: {
        title: 'Food Services',
        desc: 'Quality and nutritious food service solutions for businesses and the public sector.',
        features: ['Daily lunch service', 'Customized menus', 'Special diets']
      },
      cleaning: {
        title: 'Cleaning Services',
        desc: 'Professional cleaning services for office spaces and facilities.',
        features: ['Office cleaning', 'Kitchen cleaning', 'Specialized cleaning']
      },
      catering: {
        title: 'Catering',
        desc: 'Comprehensive catering solutions for events and occasions.',
        features: ['Corporate events', 'Parties and occasions', 'Meeting and seminar services']
      },
      viewAll: 'View all services'
    },
    reviews: {
      title: 'Client Reviews',
      review1: {
        text: 'Fodbar has revolutionized our food services. The quality is excellent and the staff is professional.',
        author: 'Maria Korhonen',
        company: 'Helsinki Tech Ltd'
      },
      review2: {
        text: 'Cost-efficiency and flexibility have made the collaboration very smooth.',
        author: 'Jukka Virtanen',
        company: 'Tampere Services'
      },
      review3: {
        text: 'Waste has decreased significantly and employees are satisfied with the food.',
        author: 'Anna Mäkinen',
        company: 'Vantaa Education Center'
      }
    },
    clients: {
      title: 'Our Clients'
    },
    team: {
      title: 'Our Team',
      ceo: {
        name: 'Mikko Nieminen',
        role: 'CEO',
        bio: 'Over 20 years of experience in the restaurant industry'
      },
      operations: {
        name: 'Laura Salminen',
        role: 'Operations Manager',
        bio: 'Specialized in personnel management'
      },
      chef: {
        name: 'Pekka Lahtinen',
        role: 'Head Chef',
        bio: '15 years of experience in professional kitchens'
      },
      manager: {
        name: 'Sari Koskinen',
        role: 'Service Manager',
        bio: 'Expert in customer service'
      }
    },
    contact: {
      title: 'Contact Us',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      send: 'Send message',
      info: 'Contact Information',
      address: 'Address',
      addressText: 'Tampere, Finland'
    },
    footer: {
      rights: '© 2024 Fodbar. All rights reserved.',
      quality: 'Quality and sustainability'
    }
  },
  sv: {
    nav: {
      home: 'Hem',
      about: 'Om Oss',
      services: 'Tjänster',
      menu: 'Meny', 
      team: 'Vårt Team',
      contact: 'Kontakt'
    },
    hero: {
      title: 'Heltäckande Matleveranslösningar',
      subtitle: 'God, näringsrik och kvalitativ mat till rimliga kostnader',
      cta: 'Kontakta Oss'
    },
    about: {
      title: 'Om Oss',
      content: 'Fodbar grundades i juni 2020 för att erbjuda heltäckande matleveranslösningar för offentlig och privat sektor. Bakom Fodbars tillkomst ligger vår önskan att erbjuda god, näringsrik och kvalitativ mat till rimliga kostnader. Vårt koncept kombinerar decennier av erfarenhet inom matlagning och personalhantering med innovationer.',
      mission: 'I kärnan av vår verksamhet ligger optimering av svinn och personalhantering.',
      readMore: 'Läs mer',
      experience: 'Års erfarenhet',
      clients: 'Nöjda kunder',
      staff: 'Professionell personal',
      promise: 'Denna kombination gör det möjligt för oss att erbjuda marknadens mest bekväma, högkvalitativa och mest kostnadseffektiva matleveranslösningar.'
    },
    services: {
      title: 'Våra Tjänster',
      food: {
        title: 'Mattjänster',
        desc: 'Kvalitativa och näringsrika matleveranslösningar för företag och offentlig sektor.',
        features: ['Daglig lunchtjänst', 'Anpassade menyer', 'Specialdiet']
      },
      cleaning: {
        title: 'Städtjänster',
        desc: 'Professionella städtjänster för kontorsutrymmen och anläggningar.',
        features: ['Kontorsstädning', 'Köksstädning', 'Specialstädning']
      },
      catering: {
        title: 'Catering',
        desc: 'Heltäckande cateringlösningar för evenemang och tillställningar.',
        features: ['Företagsevenemang', 'Fester och tillställningar', 'Mötes- och seminartjänster']
      },
      viewAll: 'Visa alla tjänster'
    },
    reviews: {
      title: 'Kundrecensioner',
      review1: {
        text: 'Fodbar har revolutionerat våra mattjänster. Kvaliteten är utmärkt och personalen är professionell.',
        author: 'Maria Korhonen',
        company: 'Helsinki Tech Ab'
      },
      review2: {
        text: 'Kostnadseffektivitet och flexibilitet har gjort samarbetet mycket smidigt.',
        author: 'Jukka Virtanen',
        company: 'Tammerfors Tjänster'
      },
      review3: {
        text: 'Svinnet har minskat avsevärt och medarbetarna är nöjda med maten.',
        author: 'Anna Mäkinen',
        company: 'Vanda Utbildningscenter'
      }
    },
    clients: {
      title: 'Våra Kunder'
    },
    team: {
      title: 'Vårt Team',
      ceo: {
        name: 'Mikko Nieminen',
        role: 'VD',
        bio: 'Över 20 års erfarenhet inom restaurangbranschen'
      },
      operations: {
        name: 'Laura Salminen',
        role: 'Driftschef',
        bio: 'Specialiserad på personalledning'
      },
      chef: {
        name: 'Pekka Lahtinen',
        role: 'Köksmästare',
        bio: '15 års erfarenhet av professionella kök'
      },
      manager: {
        name: 'Sari Koskinen',
        role: 'Servicechef',
        bio: 'Expert inom kundservice'
      }
    },
    contact: {
      title: 'Kontakta Oss',
      name: 'Namn',
      email: 'E-post',
      phone: 'Telefon',
      message: 'Meddelande',
      send: 'Skicka meddelande',
      info: 'Kontaktinformation',
      address: 'Adress',
      addressText: 'Tammerfors, Finland'
    },
    footer: {
      rights: '© 2024 Fodbar. Alla rättigheter förbehållna.',
      quality: 'Kvalitet och hållbarhet'
    }
  }
};

function App() {
  const [language, setLanguage] = useState('fi');

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar language={language} setLanguage={setLanguage} />
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/services" element={<Services language={language} />} />
          <Route path="/menu" element={<Menu language={language} />} />
          <Route path="/team" element={<Team language={language} />} />
          <Route path="/contact" element={<Contact language={language} />} />
        </Routes>
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;
