import en from '../locales/en.json';
import te from '../locales/te.json';
import hi from '../locales/hi.json';

export type SupportedLanguage = 'en' | 'te' | 'hi';

export interface SupportedLanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  englishLabel: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', englishLabel: 'English (EN)' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', englishLabel: 'Telugu' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', englishLabel: 'Hindi' },
];

export const isSupportedLanguage = (lang: string | null | undefined): lang is SupportedLanguage => {
  return lang === 'en' || lang === 'te' || lang === 'hi';
};

// Dictionaries map strictly supporting English, Telugu, and Hindi
const dictionaries: Record<SupportedLanguage, Record<string, any>> = {
  en,
  te,
  hi,
};

export function getTranslation(
  lang: string,
  key: string,
  params?: Record<string, string | number>
): string {
  const safeLang: SupportedLanguage = isSupportedLanguage(lang) ? lang : 'en';
  const selectedDict = dictionaries[safeLang] || dictionaries.en;
  const fallbackDict = dictionaries.en;

  const resolveKey = (dict: Record<string, any>, path: string): any => {
    return path.split('.').reduce((obj, segment) => (obj ? obj[segment] : undefined), dict);
  };

  let value = resolveKey(selectedDict, key);
  if (value === undefined) {
    value = resolveKey(fallbackDict, key);
  }

  if (typeof value !== 'string') {
    if (value && typeof value === 'object' && typeof value.title === 'string') {
      value = value.title;
    } else {
      return key;
    }
  }

  if (params) {
    Object.entries(params).forEach(([paramKey, paramVal]) => {
      value = value.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(paramVal));
    });
  }

  return value;
}

export default getTranslation;
