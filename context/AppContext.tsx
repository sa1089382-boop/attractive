
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, Currency, Theme, UserProfile, PageView } from '../types';
import { TRANSLATIONS, CURRENCY_RATES } from '../constants';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: any;
  convertPrice: (priceIdr: number) => string;
  user: UserProfile;
  addPoints: (amount: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activePage: PageView;
  navigateTo: (page: PageView) => void;
  bookingPackageId: string | null;
  setBookingPackageId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation State
  const [activePage, setActivePage] = useState<PageView>('home');

  const navigateTo = (page: PageView) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePage(page);
  };

  // Language
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('language');
        if (saved) return saved as Language;
        return navigator.language.startsWith('id') ? 'id' : 'en';
    }
    return 'en';
  });

  // Theme
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('theme');
        return (saved as Theme) || 'dark';
    }
    return 'dark';
  });

  // Currency
  const [currency, setCurrency] = useState<Currency>('IDR');

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Booking Pre-fill State
  const [bookingPackageId, setBookingPackageId] = useState<string | null>(null);

  // Mock User
  const [user, setUser] = useState<UserProfile>({
    name: 'Guest Traveler',
    points: 150,
    tier: 'Silver',
    memberId: 'LMBK-8821'
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const convertPrice = (priceIdr: number): string => {
    const rate = CURRENCY_RATES[currency];
    const converted = priceIdr * rate;
    
    return new Intl.NumberFormat(language === 'id' ? 'id-ID' : 'en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(converted);
  };

  const addPoints = (amount: number) => {
    setUser(prev => ({ ...prev, points: prev.points + amount }));
  };

  const t = TRANSLATIONS[language];

  return (
    <AppContext.Provider value={{
      language, setLanguage,
      currency, setCurrency,
      theme, toggleTheme,
      t,
      convertPrice,
      user, addPoints,
      searchQuery, setSearchQuery,
      activePage, navigateTo,
      bookingPackageId, setBookingPackageId
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
