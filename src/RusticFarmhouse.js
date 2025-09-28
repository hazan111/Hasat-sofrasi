import React, { useState, useEffect } from 'react';
import { Coffee, MapPin, Clock, Menu, X, ChevronDown, Facebook, Instagram, Twitter, Linkedin, Phone, Mail, Leaf, Wheat, Sun, Heart, Star, Award } from 'lucide-react';
import './RusticFarmhouse.css';

const RusticFarmhouseCafe = () => {
  const [language, setLanguage] = useState('en');
  const [showMenuPage, setShowMenuPage] = useState(false);
  const [activeCategory, setActiveCategory] = useState('breakfast');
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const translations = {
    en: {
      home: 'Home',
      about: 'Our Farm',
      branches: 'Locations',
      menu: 'Menu',
      social: 'Community',
      contact: 'Visit Us',
      heroTitle: 'The Harvest Table',
      heroSubtitle: 'From our farm to your family',
      viewMenu: 'Explore Our Menu',
      ourStory: 'Our Farm Story',
      storySubtitle: 'Cultivating traditions since 1892',
      aboutText1: 'Welcome to The Harvest Table, where every ingredient tells a story of our land. Our family farm has been growing organic produce and raising happy animals for over five generations. We believe in the simple pleasure of honest food, prepared with love.',
      aboutText2: 'From sunrise harvests to grandmother\'s recipes, everything we serve comes from our 120-acre farm or neighboring family farms. Our rustic kitchen transforms these fresh ingredients into wholesome meals that nourish both body and soul. Come taste the difference that farm-fresh makes.',
      ourLocations: 'Visit Our Farmhouse Cafes',
      findUs: 'Three countryside locations',
      connectWithUs: 'Join Our Farm Family',
      followJourney: 'Share in our harvest journey',
      getInTouch: 'Come Say Hello',
      loveToHear: 'We\'d love to welcome you',
      yourName: 'Your Name',
      yourEmail: 'Your Email',
      yourMessage: 'Your Message',
      sendMessage: 'Send Message',
      headOffice: 'Original Farmhouse',
      businessHours: 'Farm Hours',
      weekdays: 'Monday - Friday: 7am - 8pm',
      weekends: 'Saturday - Sunday: 8am - 9pm',
      backToHome: '← Back to Farm',
      ourMenu: 'Seasonal Menu',
      menuSubtitle: 'Fresh from our fields today',
      breakfast: 'Morning Harvest',
      lunch: 'Midday Table',
      desserts: 'Sweet Treats',
      beverages: 'Farm Drinks',
      breakfastMenu: 'Morning Harvest',
      lunchMenu: 'Midday Table',
      dessertsMenu: 'Sweet Treats',
      beveragesMenu: 'Farm Drinks',
      special: 'TODAY\'S HARVEST',
      organic: '100% ORGANIC',
      established: 'EST. 1892',
      freshToday: 'Picked Fresh Today',
      localPartners: 'Local Farm Partners'
    },
    tr: {
      home: 'Ana Sayfa',
      about: 'Çiftliğimiz',
      branches: 'Şubeler',
      menu: 'Menü',
      social: 'Topluluk',
      contact: 'Ziyaret',
      heroTitle: 'Hasat Sofrası',
      heroSubtitle: 'Çiftliğimizden sofranıza',
      viewMenu: 'Menümüzü Keşfedin',
      ourStory: 'Çiftlik Hikayemiz',
      storySubtitle: '1892\'den beri gelenek yetiştiriyoruz',
      aboutText1: 'Hasat Sofrası\'na hoş geldiniz, her malzeme topraklarımızın hikayesini anlatıyor. Aile çiftliğimiz beş nesildir organik ürünler yetiştiriyor ve mutlu hayvanlar büyütüyor. Sevgiyle hazırlanan dürüst yemeğin sade keyfine inanıyoruz.',
      aboutText2: 'Gün doğumu hasatlarından büyükannenin tariflerine, servis ettiğimiz her şey 120 dönümlük çiftliğimizden veya komşu aile çiftliklerinden geliyor. Rustik mutfağımız bu taze malzemeleri hem bedeni hem ruhu besleyen sağlıklı yemeklere dönüştürüyor. Çiftlik tazeliğinin farkını tadın.',
      ourLocations: 'Çiftlik Kafelerimizi Ziyaret Edin',
      findUs: 'Üç kırsal lokasyon',
      connectWithUs: 'Çiftlik Ailemize Katılın',
      followJourney: 'Hasat yolculuğumuzu paylaşın',
      getInTouch: 'Merhaba Deyin',
      loveToHear: 'Sizi ağırlamayı çok isteriz',
      yourName: 'Adınız',
      yourEmail: 'E-postanız',
      yourMessage: 'Mesajınız',
      sendMessage: 'Mesaj Gönder',
      headOffice: 'Ana Çiftlik',
      businessHours: 'Çalışma Saatleri',
      weekdays: 'Pazartesi - Cuma: 7:00 - 20:00',
      weekends: 'Cumartesi - Pazar: 8:00 - 21:00',
      backToHome: '← Çiftliğe Dön',
      ourMenu: 'Mevsimlik Menü',
      menuSubtitle: 'Bugün tarlalarımızdan taze',
      breakfast: 'Sabah Hasadı',
      lunch: 'Öğle Sofrası',
      desserts: 'Tatlılar',
      beverages: 'İçecekler',
      breakfastMenu: 'Sabah Hasadı',
      lunchMenu: 'Öğle Sofrası',
      dessertsMenu: 'Tatlılar',
      beveragesMenu: 'Çiftlik İçecekleri',
      special: 'GÜNÜN HASADI',
      organic: '%100 ORGANİK',
      established: 'KURULUŞ 1892',
      freshToday: 'Bugün Toplanmış',
      localPartners: 'Yerel Çiftlik Ortakları'
    }
  };

  const t = translations[language];

  const menuItems = {
    breakfast: [
      { name: { en: 'Farm Fresh Eggs Benedict', tr: 'Çiftlik Yumurtalı Benedict' }, desc: { en: 'Free-range eggs, homemade hollandaise, farm bacon', tr: 'Serbest gezen tavuk yumurtası, ev yapımı sos, çiftlik pastırması' }, price: '$14', organic: true },
      { name: { en: 'Harvest Grain Bowl', tr: 'Hasat Tahıl Kasesi' }, desc: { en: 'Ancient grains, seasonal berries, raw honey, almonds', tr: 'Kadim tahıllar, mevsim meyveleri, ham bal, badem' }, price: '$12', organic: true },
      { name: { en: 'Farmhouse Pancakes', tr: 'Çiftlik Evi Pankeki' }, desc: { en: 'Buttermilk pancakes, maple syrup, fresh butter', tr: 'Ayran pankek, akçaağaç şurubu, taze tereyağı' }, price: '$11' },
      { name: { en: 'Garden Vegetable Frittata', tr: 'Bahçe Sebzeli Frittata' }, desc: { en: 'Today\'s vegetables, goat cheese, fresh herbs', tr: 'Günün sebzeleri, keçi peyniri, taze otlar' }, price: '$13', organic: true },
      { name: { en: 'Country Breakfast Platter', tr: 'Köy Kahvaltısı' }, desc: { en: 'Local cheeses, olives, tomatoes, fresh bread, honey', tr: 'Yerel peynirler, zeytinler, domatesler, taze ekmek, bal' }, price: '$18', organic: true }
    ],
    lunch: [
      { name: { en: 'Harvest Salad', tr: 'Hasat Salatası' }, desc: { en: 'Mixed greens, roasted vegetables, pumpkin seeds, herb dressing', tr: 'Karışık yeşillikler, közlenmiş sebzeler, kabak çekirdeği, ot sosu' }, price: '$15', organic: true },
      { name: { en: 'Farm Burger', tr: 'Çiftlik Burger' }, desc: { en: 'Grass-fed beef, aged cheddar, pickled vegetables, brioche', tr: 'Otla beslenen dana, olgun çedar, turşu sebzeler, brioche' }, price: '$18' },
      { name: { en: 'Seasonal Soup & Bread', tr: 'Mevsim Çorbası & Ekmek' }, desc: { en: 'Daily soup with fresh-baked sourdough', tr: 'Günün çorbası, taze pişmiş ekşi maya ekmek' }, price: '$12', organic: true },
      { name: { en: 'Roasted Chicken Bowl', tr: 'Közlenmiş Tavuk Kasesi' }, desc: { en: 'Free-range chicken, root vegetables, quinoa, tahini', tr: 'Serbest gezen tavuk, kök sebzeler, kinoa, tahin' }, price: '$16', organic: true },
      { name: { en: 'Farmer\'s Sandwich', tr: 'Çiftçi Sandviçi' }, desc: { en: 'Smoked turkey, apple, brie, arugula, whole grain', tr: 'Füme hindi, elma, brie, roka, tam tahıl' }, price: '$14' }
    ],
    desserts: [
      { name: { en: 'Apple Pie', tr: 'Elmalı Turta' }, desc: { en: 'Grandma\'s recipe with orchard apples', tr: 'Büyükannenin tarifi, bahçe elmaları' }, price: '$8', organic: true },
      { name: { en: 'Honey Lavender Cake', tr: 'Ballı Lavanta Keki' }, desc: { en: 'Light sponge with lavender honey cream', tr: 'Lavanta ballı kremli hafif kek' }, price: '$9', organic: true },
      { name: { en: 'Berry Crumble', tr: 'Meyveli Crumble' }, desc: { en: 'Seasonal berries with oat topping', tr: 'Mevsim meyveleri, yulaf üstü' }, price: '$8', organic: true },
      { name: { en: 'Farm Cheese Plate', tr: 'Çiftlik Peynir Tabağı' }, desc: { en: 'Local cheeses, honey, preserves, crackers', tr: 'Yerel peynirler, bal, reçel, kraker' }, price: '$16' }
    ],
    beverages: [
      { name: { en: 'Fresh Pressed Juice', tr: 'Taze Sıkılmış Meyve Suyu' }, desc: { en: 'Apple, carrot, or seasonal blend', tr: 'Elma, havuç veya mevsim karışımı' }, price: '$6', organic: true },
      { name: { en: 'Farm Coffee', tr: 'Çiftlik Kahvesi' }, desc: { en: 'Fair-trade, locally roasted', tr: 'Adil ticaret, yerel kavrulmuş' }, price: '$4' },
      { name: { en: 'Herbal Tea Selection', tr: 'Bitki Çayı Seçkisi' }, desc: { en: 'Garden herbs: mint, sage, chamomile', tr: 'Bahçe otları: nane, adaçayı, papatya' }, price: '$5', organic: true },
      { name: { en: 'Raw Milk Latte', tr: 'Çiğ Süt Latte' }, desc: { en: 'Creamy whole milk from our cows', tr: 'İneklerimizden kremsi tam yağlı süt' }, price: '$6', organic: true },
      { name: { en: 'Elderflower Lemonade', tr: 'Mürver Çiçeği Limonatası' }, desc: { en: 'Homemade with garden elderflowers', tr: 'Bahçe mürver çiçekleriyle ev yapımı' }, price: '$5', organic: true }
    ]
  };

  const branches = [
    { 
      name: { en: 'Original Farm', tr: 'Ana Çiftlik' },
      address: 'Valley Road 1892, Countryside',
      hours: { en: 'Daily: 7am - 9pm', tr: 'Her gün: 7:00 - 21:00' },
      phone: '+1 555 FARM 001',
      special: true
    },
    {
      name: { en: 'Mill House', tr: 'Değirmen Evi' },
      address: 'Old Mill Lane 45, Riverside',
      hours: { en: 'Daily: 8am - 8pm', tr: 'Her gün: 8:00 - 20:00' },
      phone: '+1 555 FARM 002'
    },
    {
      name: { en: 'Orchard Barn', tr: 'Meyve Bahçesi' },
      address: 'Apple Grove 78, Hillside',
      hours: { en: 'Daily: 8am - 7pm', tr: 'Her gün: 8:00 - 19:00' },
      phone: '+1 555 FARM 003'
    }
  ];

  const handleNavClick = (sectionId) => {
    if (sectionId === 'menu') {
      setShowMenuPage(true);
    } else {
      setShowMenuPage(false);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setMobileNavOpen(false);
  };

  if (showMenuPage) {
    return (
      <div className="rustic-menu-page">
        <header className={`rustic-header ${scrolled ? 'scrolled' : ''}`}>
          <div className="rustic-header-content">
            <div className="rustic-logo-group">
              <Wheat className="logo-icon" size={28} />
              <h1 className="rustic-logo">The Harvest Table</h1>
            </div>
            <div className="menu-header-actions">
              <button
                onClick={() => setShowMenuPage(false)}
                className="rustic-back-button"
              >
                {t.backToHome}
              </button>
              <div className="rustic-lang-switcher">
                <button
                  onClick={() => setLanguage('en')}
                  className={`rustic-lang-btn ${language === 'en' ? 'active' : ''}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('tr')}
                  className={`rustic-lang-btn ${language === 'tr' ? 'active' : ''}`}
                >
                  TR
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="rustic-menu-content">
          <div className="rustic-menu-hero">
            <h1 className="rustic-menu-title">{t.ourMenu}</h1>
            <p className="rustic-menu-subtitle">{t.menuSubtitle}</p>
            <div className="decorative-line">
              <Leaf size={20} />
            </div>
          </div>

          <div className="rustic-category-tabs">
            {['breakfast', 'lunch', 'desserts', 'beverages'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rustic-category-btn ${activeCategory === cat ? 'active' : ''}`}
              >
                {t[cat]}
              </button>
            ))}
          </div>

          <div className="rustic-menu-board">
            <div className="chalkboard-header">
              <h3>{t[`${activeCategory}Menu`]}</h3>
              <p className="fresh-badge">{t.freshToday}</p>
            </div>
            <div className="rustic-items-list">
              {menuItems[activeCategory]?.map((item, index) => (
                <div key={index} className="rustic-menu-item">
                  <div className="item-info">
                    <div className="item-header">
                      <h4>{item.name[language]}</h4>
                      {item.organic && <span className="organic-badge">organic</span>}
                    </div>
                    <p className="item-description">{item.desc[language]}</p>
                  </div>
                  <div className="price-section">
                    <span className="item-price">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rustic-app">
      <header className={`rustic-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="rustic-header-content">
          <div className="rustic-logo-group">
            <Wheat className="logo-icon" size={28} />
            <h1 className="rustic-logo">The Harvest Table</h1>
          </div>
          
          <nav className="rustic-desktop-nav">
            <ul>
              {['home', 'about', 'branches', 'social', 'contact', 'menu'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleNavClick(item)}
                    className="rustic-nav-link"
                  >
                    {t[item]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rustic-lang-switcher">
            <button
              onClick={() => setLanguage('en')}
              className={`rustic-lang-btn ${language === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('tr')}
              className={`rustic-lang-btn ${language === 'tr' ? 'active' : ''}`}
            >
              TR
            </button>
          </div>

          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="rustic-mobile-menu-btn"
          >
            {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileNavOpen && (
          <nav className="rustic-mobile-nav">
            <ul>
              {['home', 'about', 'branches', 'social', 'contact', 'menu'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleNavClick(item)}
                    className="rustic-nav-link"
                  >
                    {t[item]}
                  </button>
                </li>
              ))}
            </ul>
            <div className="rustic-mobile-lang">
              <button
                onClick={() => setLanguage('en')}
                className={`rustic-lang-btn ${language === 'en' ? 'active' : ''}`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('tr')}
                className={`rustic-lang-btn ${language === 'tr' ? 'active' : ''}`}
              >
                Türkçe
              </button>
            </div>
          </nav>
        )}
      </header>

      <section id="home" className="rustic-hero">
        <div className="hero-overlay"></div>
        <div className="rustic-hero-content">
          <div className="hero-badge">{t.established}</div>
          <h1 className="rustic-hero-title">{t.heroTitle}</h1>
          <div className="decorative-divider">
            <Wheat size={30} />
          </div>
          <p className="rustic-hero-subtitle">{t.heroSubtitle}</p>
          <button
            onClick={() => setShowMenuPage(true)}
            className="rustic-cta-button"
          >
            <Leaf size={18} />
            {t.viewMenu}
          </button>
        </div>
        <div className="scroll-indicator">
          <ChevronDown size={24} />
        </div>
      </section>

      <section id="about" className="rustic-about">
        <div className="rustic-container">
          <div className="section-header">
            <h2 className="rustic-title">{t.ourStory}</h2>
            <div className="title-decoration">
              <span></span>
              <Leaf size={20} />
              <span></span>
            </div>
            <p className="rustic-subtitle">{t.storySubtitle}</p>
          </div>
          
          <div className="rustic-about-content">
            <div className="about-text-section">
              <p className="rustic-text">{t.aboutText1}</p>
              <p className="rustic-text">{t.aboutText2}</p>
              <div className="about-badges">
                <div className="badge-item">
                  <Award size={20} />
                  <span>{t.organic}</span>
                </div>
                <div className="badge-item">
                  <Heart size={20} />
                  <span>{t.localPartners}</span>
                </div>
              </div>
            </div>
            <div className="about-image-section">
              <div className="rustic-frame">
                <div className="frame-content">
                  <Sun size={60} />
                  <p className="frame-text">Farm Fresh Daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="branches" className="rustic-branches">
        <div className="rustic-container">
          <div className="section-header">
            <h2 className="rustic-title">{t.ourLocations}</h2>
            <div className="title-decoration">
              <span></span>
              <MapPin size={20} />
              <span></span>
            </div>
            <p className="rustic-subtitle">{t.findUs}</p>
          </div>
          
          <div className="rustic-branches-grid">
            {branches.map((branch, index) => (
              <div key={index} className="rustic-branch-card">
                {branch.special && <div className="special-ribbon">Original</div>}
                <div className="branch-icon">
                  <MapPin size={24} />
                </div>
                <h3 className="branch-name">{branch.name[language]}</h3>
                <div className="branch-info">
                  <p className="branch-address">{branch.address}</p>
                  <p className="branch-hours">{branch.hours[language]}</p>
                  <p className="branch-phone">
                    <Phone size={16} />
                    {branch.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="social" className="rustic-social">
        <div className="rustic-container">
          <div className="section-header">
            <h2 className="rustic-title">{t.connectWithUs}</h2>
            <div className="title-decoration">
              <span></span>
              <Heart size={20} />
              <span></span>
            </div>
            <p className="rustic-subtitle">{t.followJourney}</p>
          </div>
          
          <div className="rustic-social-links">
            <a href="#" className="rustic-social-link">
              <Facebook size={22} />
            </a>
            <a href="#" className="rustic-social-link">
              <Instagram size={22} />
            </a>
            <a href="#" className="rustic-social-link">
              <Twitter size={22} />
            </a>
            <a href="#" className="rustic-social-link">
              <Linkedin size={22} />
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="rustic-contact">
        <div className="rustic-container">
          <div className="section-header">
            <h2 className="rustic-title">{t.getInTouch}</h2>
            <div className="title-decoration">
              <span></span>
              <Mail size={20} />
              <span></span>
            </div>
            <p className="rustic-subtitle">{t.loveToHear}</p>
          </div>
          
          <div className="rustic-contact-content">
            <div className="rustic-contact-form">
              <input
                type="text"
                placeholder={t.yourName}
                className="rustic-input"
              />
              <input
                type="email"
                placeholder={t.yourEmail}
                className="rustic-input"
              />
              <textarea
                rows="5"
                placeholder={t.yourMessage}
                className="rustic-textarea"
              ></textarea>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert(language === 'en' ? 'Thank you for your message!' : 'Mesajınız için teşekkürler!');
                }}
                className="rustic-submit-btn"
              >
                <Mail size={18} />
                {t.sendMessage}
              </button>
            </div>
            
            <div className="rustic-contact-info">
              <div className="info-block">
                <h3>
                  <MapPin size={20} />
                  {t.headOffice}
                </h3>
                <p>Valley Road 1892, Countryside</p>
                <p>hello@harvesttable.farm</p>
                <p>+1 555 FARM 001</p>
              </div>
              
              <div className="info-block">
                <h3>
                  <Clock size={20} />
                  {t.businessHours}
                </h3>
                <p>{t.weekdays}</p>
                <p>{t.weekends}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};  

export default RusticFarmhouseCafe;