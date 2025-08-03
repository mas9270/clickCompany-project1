import { create } from 'zustand';
import i18n from '../i18n';

type Language = { type: 'en' | 'fa', rtl: boolean };

interface LanguageState {
  language: Language;
  changeLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  language: { type: "fa", rtl: true },
  changeLanguage: (lang) => {
    i18n.changeLanguage(lang.type);
    set({ language: lang });
  },
}));