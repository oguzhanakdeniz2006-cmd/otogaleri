'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type Language = 'en' | 'tr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.inventory': 'Inventory',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.whatsapp': 'WhatsApp',
    'nav.viewCars': 'View Cars',

    // Hero
    'hero.tagline': 'Premium Automotive Gallery',
    'hero.title': 'Exceptional Automobiles For Discerning Clients',
    'hero.subtitle': "Curated selection of the world's most prestigious vehicles. Where exceptional craftsmanship meets unparalleled performance.",
    'hero.cta1': 'View Inventory',
    'hero.cta2': 'Contact on WhatsApp',
    'hero.stat1.vehicles': 'Vehicles Sold',
    'hero.stat2.years': 'Years Experience',
    'hero.stat3.satisfaction': 'Satisfaction',
    'hero.scroll': 'Scroll',

    // Featured
    'featured.title': 'Featured Vehicles',
    'featured.subtitle': 'Our handpicked collection represents the finest in automotive excellence. Each vehicle has been meticulously inspected and prepared to the highest standards.',
    'featured.link': 'View Complete Inventory',
    'featured.curated': 'Curated Selection',

    // Inventory
    'inventory.title': 'Explore Our Inventory',
    'inventory.collection': 'Our Collection',
    'inventory.filter.brand': 'Brand',
    'inventory.filter.fuel': 'Fuel Type',
    'inventory.filter.year': 'Year',
    'inventory.filter.price': 'Price Range',
    'inventory.clear': 'CLEAR FILTERS',
    'inventory.reset': 'Reset Filters',
    'inventory.showing': 'Showing',
    'inventory.of': 'of',
    'inventory.noResults': 'No vehicles match your criteria',

    // Trust
    'trust.title': 'Why Choose Us',
    'trust.subtitle': 'Built on Trust & Excellence',
    'trust.1.title': 'Inspected Excellence',
    'trust.1.desc': 'Every vehicle undergoes a comprehensive 150-point inspection by certified technicians. We ensure pristine condition and full service history.',
    'trust.2.title': 'Transparent History',
    'trust.2.desc': 'Complete vehicle history reports for every car. No hidden past, no unpleasant surprises. What you see is exactly what you get.',
    'trust.3.title': 'Secure Transaction',
    'trust.3.desc': 'Bank-grade security for every transaction. Flexible financing options with competitive rates. Your peace of mind is our priority.',
    'trust.4.title': 'Expert Guidance',
    'trust.4.desc': 'Our specialists provide personalized consultation. We understand that buying a premium vehicle is a significant decision. We are here to help.',
    'trust.stat1': 'Point Inspection',
    'trust.stat2': 'Transparent History',
    'trust.stat3': 'Warranty Options',
    'trust.stat4': 'Support Available',

    // Gallery
    'gallery.title': 'A Glimpse Into Excellence',
    'gallery.subtitle': "Step into a world where automotive dreams become reality. Our showroom represents the pinnacle of luxury automotive retail.",
    'gallery.cta': 'Schedule a Private Viewing',
    'gallery.showroom': 'Our Showroom',

    // About
    'about.title': 'A Legacy of Excellence',
    'about.story': 'Our Story',
    'about.p1': 'For over fifteen years, we have dedicated ourselves to a singular mission: connecting discerning clients with the world\'s most exceptional automobiles.',
    'about.p2': 'Our philosophy is simple. We do not simply sell cars; we curate experiences. Each vehicle in our collection represents the pinnacle of automotive engineering, chosen for its lineage, condition, and potential to bring joy to its next owner.',
    'about.p3': 'We understand that acquiring a premium vehicle is more than a transaction—it is the beginning of a relationship. Our commitment to transparency, integrity, and exceptional service ensures that every client receives the attention and expertise they deserve.',
    'about.years': 'Years',
    'about.clients': 'Clients',
    'about.satisfaction': 'Satisfaction',

    // Contact
    'contact.title': 'Start Your Journey',
    'contact.getInTouch': 'Get In Touch',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.message': 'Message',
    'contact.send': 'SEND MESSAGE',
    'contact.phoneLabel': 'Phone',
    'contact.emailLabel': 'Email',
    'contact.addressLabel': 'Address',
    'contact.whatsapp': 'Prefer WhatsApp?',
    'contact.whatsappCta': 'Chat on WhatsApp',
    'contact.mapPlaceholder': 'Map Placeholder',

    // Vehicle Detail
    'vehicle.specs': 'Specifications',
    'vehicle.about': 'About This Vehicle',
    'vehicle.features': 'Features & Equipment',
    'vehicle.price': 'Price',
    'vehicle.status': 'Status',
    'vehicle.cta1': 'Contact on WhatsApp',
    'vehicle.cta2': 'Request Information',
    'vehicle.cta3': 'Schedule Test Drive',
    'vehicle.preferCall': 'Prefer to call?',
    'vehicle.back': 'Back to Inventory',

    // Car Card
    'carcard.viewDetails': 'VIEW DETAILS',

    // Footer
    'footer.tagline': "Curating the world's finest automobiles for discerning clients since 2009. Excellence is not just our standard—it is our promise.",
    'footer.navigation': 'Navigation',
    'footer.brands': 'Brands',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.copyright': '© 2024 OTOGALERİ. All rights reserved.',
  },
  tr: {
    // Navbar
    'nav.home': 'Anasayfa',
    'nav.inventory': 'Stok',
    'nav.about': 'Hakkımızda',
    'nav.gallery': 'Galeri',
    'nav.contact': 'İletişim',
    'nav.whatsapp': 'WhatsApp',
    'nav.viewCars': 'Arabaları Gör',

    // Hero
    'hero.tagline': 'Otomotiv Galerisi',
    'hero.title': 'Olağanüstü Otomobiller Seçkin Müşteriler İçin',
    'hero.subtitle': "Dünyanın en prestijli araçlarının özenle seçilmiş koleksiyonu. Olağanüstü zanaat performansla buluşuyor.",
    'hero.cta1': 'Stoğu Gör',
    'hero.cta2': 'WhatsApp ile İletişim',
    'hero.stat1.vehicles': 'Satılan Araç',
    'hero.stat2.years': 'Yıllık Deneyim',
    'hero.stat3.satisfaction': 'Memnuniyet',
    'hero.scroll': 'Aşağı',

    // Featured
    'featured.title': 'Öne Çıkan Araçlar',
    'featured.subtitle': 'Özenle seçtiğimiz koleksiyonumuz, otomotiv mükemmelliğinin en iyisini temsil eder. Her araç en yüksek standartlarda incelenmiş ve hazırlanmıştır.',
    'featured.link': 'Tüm Stoğu Gör',
    'featured.curated': 'Özenle Seçilmiş',

    // Inventory
    'inventory.title': 'Stoğumuzu Keşfedin',
    'inventory.collection': 'Koleksiyonumuz',
    'inventory.filter.brand': 'Marka',
    'inventory.filter.fuel': 'Yakıt Tipi',
    'inventory.filter.year': 'Yıl',
    'inventory.filter.price': 'Fiyat Aralığı',
    'inventory.clear': 'FİLTRELEMEİ TEMİZLE',
    'inventory.reset': 'Filtreleri Sıfırla',
    'inventory.showing': 'Gösterilen',
    'inventory.of': '/',
    'inventory.noResults': 'Kriterlerinize uyan araç bulunamadı',

    // Trust
    'trust.title': 'Neden Biz',
    'trust.subtitle': 'Güven ve Mükemmellik Üzerine Kurulu',
    'trust.1.title': 'Denetlenmiş Mükemmellik',
    'trust.1.desc': 'Her araç, sertifikalı teknisyenler tarafından kapsamlı 150 puanlık bir incelemeden geçer. Kusursuz durumu ve tam servis geçmişini garanti ediyoruz.',
    'trust.2.title': 'Şeffaf Geçmiş',
    'trust.2.desc': 'Her araç için tam araç geçmiş raporları. Gizli geçmiş yok, sürpriz yok. Gördüğünüz şey tam olarak aldığınız şeydir.',
    'trust.3.title': 'Güvenli İşlem',
    'trust.3.desc': 'Her işlem için banka düzeyinde güvenlik. Rekabetçi oranlarla esnek finansman seçenekleri. Huzurunuz önceliğimizdir.',
    'trust.4.title': 'Uzman Rehberliği',
    'trust.4.desc': 'Uzmanlarımız kişisel danışmanlık sağlar. Bir premium araç satın almanın önemli bir karar olduğunu biliyoruz. Yardımcı olmak için buradayız.',
    'trust.stat1': 'Puanlık İnceleme',
    'trust.stat2': 'Şeffaf Geçmiş',
    'trust.stat3': 'Garanti Seçenekleri',
    'trust.stat4': 'Destek Mevcut',

    // Gallery
    'gallery.title': "Mükemmelliğe Bir Bakış",
    'gallery.subtitle': 'Otomotiv hayallerinizin gerçeğe döndüğü bir dünyaya adım atın. Showroomumuz lüks otomotiv perakendeciliğinin zirvesini temsil ediyor.',
    'gallery.cta': 'Özel Görüntüleme Planlayın',
    'gallery.showroom': 'Showroomumuz',

    // About
    'about.title': 'Mükemmellik Mirası',
    'about.story': 'Hikayemiz',
    'about.p1': 'On beş yılı aşkın süredir, tek bir misyona adandık: seçkin müşterileri dünyanın en olağanüstü otomobilleriyle buluşturmak.',
    'about.p2': 'Felsefemiz basittir. Sadece araç satmıyoruz; deneyim kuruyoruz. Koleksiyonumuzdaki her araç, satırına, durumuna ve gelecekteki sahibine vereceği mutluluğa göre seçilmiş otomotiv mühendisliğinin zirvesini temsil eder.',
    'about.p3': 'Bir premium araç edinmenin bir işlemden daha fazlası olduğunu biliyoruz — bu bir ilişkinin başlangıcıdır. Şeffaflık, dürüstlük ve olağanüstü hizmet taahhüdümüz, her müşterinin hak ettiği ilgiyi ve uzmanlığı almasını sağlar.',
    'about.years': 'Yıl',
    'about.clients': 'Müşteri',
    'about.satisfaction': 'Memnuniyet',

    // Contact
    'contact.title': 'Yolculuğunuzu Başlatın',
    'contact.getInTouch': 'Bizimle İletişime Geçin',
    'contact.name': 'İsim',
    'contact.email': 'E-posta',
    'contact.phone': 'Telefon',
    'contact.message': 'Mesaj',
    'contact.send': 'MESAJ GÖNDER',
    'contact.phoneLabel': 'Telefon',
    'contact.emailLabel': 'E-posta',
    'contact.addressLabel': 'Adres',
    'contact.whatsapp': 'WhatsApp mı tercih edersiniz?',
    'contact.whatsappCta': 'WhatsApp ile Sohbet Et',
    'contact.mapPlaceholder': 'Harita Yer Tutucu',

    // Vehicle Detail
    'vehicle.specs': 'Özellikler',
    'vehicle.about': 'Bu Araç Hakkında',
    'vehicle.features': 'Özellikler ve Ekipman',
    'vehicle.price': 'Fiyat',
    'vehicle.status': 'Durum',
    'vehicle.cta1': 'WhatsApp ile İletişim',
    'vehicle.cta2': 'Bilgi Talep Et',
    'vehicle.cta3': 'Test Sürüşü Planla',
    'vehicle.preferCall': 'Telefon mu tercih edersiniz?',
    'vehicle.back': 'Stoka Geri Dön',

    // Car Card
    'carcard.viewDetails': 'DETAYLARI GÖR',

    // Footer
    'footer.tagline': "2009'dan bu yana dünyanın en fine otomobillerini seçkin müşteriler için sunuyoruz. Mükemmellik sadece standardımız değil — sözümüzdür.",
    'footer.navigation': 'Navigasyon',
    'footer.brands': 'Markalar',
    'footer.contact': 'İletişim',
    'footer.privacy': 'Gizlilik Politikası',
    'footer.terms': 'Kullanım Şartları',
    'footer.copyright': '© 2024 OTOGALERİ. Tüm hakları saklıdır.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const lang = pathname.startsWith('/tr') ? 'tr' : 'en';
    setLanguageState(lang);
  }, [pathname]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    const currentPath = pathname;
    const pathWithoutLang = currentPath.replace(/^\/(en|tr)/, '') || '/';
    router.push(`/${lang}${pathWithoutLang}`);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function usePathnameWithLang() {
  const pathname = usePathname();
  return pathname;
}
