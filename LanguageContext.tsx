import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi';

type Dictionary = {
  [key: string]: string;
};

const translations: Record<Language, Dictionary> = {
  en: {
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.categories': 'Categories',
    'nav.sell': 'Sell Books',
    'nav.contact': 'Contact',
    'nav.pickup': 'Pickup & Delivery',
    'hero.finest': "GORAKHPUR'S FINEST ONLINE BOOKSTORE",
    'hero.welcome': 'Welcome to VIDYAVISTAR',
    'hero.title': 'India’s Trusted Premium Book Marketplace',
    'hero.subtitle': 'Buy, Sell, Exchange & Deliver Books Across India',
    'hero.description': "We will Take Your Old Book and Give New Book in Better market Price upto 50% Discount. We Take Your Book According To The Condition Of Your Book And Give upto 10-90% price of your book. We Also Give Old Book Which Is In Best Condition And we Give You at Best Market Price. We give You book upto 50-90% Discount on each book. This is only Limited for Gorakhpur People At this time we will expand further in whole india in future.",
    'btn.buy_new': 'Buy New Books',
    'btn.sell_old': 'Sell Old Books',
    'btn.pickup': 'Request Pickup',
    'btn.shop_now': 'Shop Now',
    'search.placeholder': 'Search by Book Name, Author, ISBN, Class...',
    'cat.school': 'School Books',
    'cat.ncert': 'NCERT',
    'cat.upsc': 'UPSC',
    'cat.ssc': 'SSC',
    'cat.neet': 'NEET/JEE',
    'cat.engineering': 'Engineering',
    'cat.medical': 'Medical',
    'cat.story': 'Story Books',
    'cat.old': 'Old Books',
    'section.featured': 'Featured Categories',
    'section.community': 'Join Our Community',
    'community.whatsapp': 'Join WhatsApp Channel',
    'community.telegram': 'Join Telegram Community',
    'footer.tagline': 'Knowledge Without Limits',
    'contact.address': 'Gorakhpur, Uttar Pradesh, India',
    'checkout.payment': 'Payment Methods',
    'checkout.upi': 'Pay via UPI / QR Code',
    'checkout.cod': 'Cash on Delivery',
  },
  hi: {
    'nav.home': 'होम',
    'nav.shop': 'दुकान',
    'nav.categories': 'श्रेणियाँ',
    'nav.sell': 'किताबें बेचें',
    'nav.contact': 'संपर्क करें',
    'nav.pickup': 'पिकअप और डिलीवरी',
    'hero.finest': 'गोरखपुर का सबसे बेहतरीन ऑनलाइन बुकस्टोर',
    'hero.welcome': 'विद्याविस्तार में आपका स्वागत है',
    'hero.title': 'भारत का विश्वसनीय प्रीमियम पुस्तक बाज़ार',
    'hero.subtitle': 'पूरे भारत में किताबें खरीदें, बेचें, बदलें और डिलीवर करवाएं',
    'hero.description': "हम आपकी पुरानी किताब लेंगे और आपको बेहतर बाज़ार मूल्य पर 50% तक की छूट के साथ नई किताब देंगे। हम आपकी किताब की स्थिति के अनुसार आपकी किताब का 10-90% मूल्य देते हैं। हम बेहतरीन स्थिति वाली पुरानी किताबें भी देते हैं और वो भी सबसे अच्छे बाज़ार मूल्य पर। हम आपको हर किताब पर 50-90% तक की छूट देते हैं। यह सुविधा वर्तमान में केवल गोरखपुर के लोगों के लिए सीमित है, भविष्य में हम पूरे भारत में विस्तार करेंगे।",
    'btn.buy_new': 'नई किताबें खरीदें',
    'btn.sell_old': 'पुरानी किताबें बेचें',
    'btn.pickup': 'पिकअप अनुरोध करें',
    'btn.shop_now': 'अभी खरीदें',
    'search.placeholder': 'किताब का नाम, लेखक, ISBN, कक्षा से खोजें...',
    'cat.school': 'स्कूली किताबें',
    'cat.ncert': 'NCERT',
    'cat.upsc': 'UPSC',
    'cat.ssc': 'SSC',
    'cat.neet': 'NEET/JEE',
    'cat.engineering': 'इंजीनियरिंग',
    'cat.medical': 'मेडिकल',
    'cat.story': 'कहानियों की किताबें',
    'cat.old': 'पुरानी किताबें',
    'section.featured': 'प्रमुख श्रेणियाँ',
    'section.community': 'हमारे समुदाय से जुड़ें',
    'community.whatsapp': 'व्हाट्सएप चैनल से जुड़ें',
    'community.telegram': 'टेलीग्राम समुदाय से जुड़ें',
    'footer.tagline': 'ज्ञान बिना सीमाओं के',
    'contact.address': 'गोरखपुर, उत्तर प्रदेश, भारत',
    'checkout.payment': 'भुगतान प्रणाली',
    'checkout.upi': 'UPI / QR कोड द्वारा भुगतान करें',
    'checkout.cod': 'कैश ऑन डिलीवरी',
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
