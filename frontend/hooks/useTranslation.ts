import { useCallback, useEffect } from 'react';
import { useAuthStore } from '../store/auth-store';
import { getTranslation, isSupportedLanguage, SupportedLanguage } from '../lib/i18n';

export function useTranslation() {
  const rawLanguage = useAuthStore((state) => state.selectedLanguage);
  const setStoreLanguage = useAuthStore((state) => state.setLanguage);

  const language: SupportedLanguage = isSupportedLanguage(rawLanguage) ? rawLanguage : 'en';

  // Sanitize stored unsupported locale in state/storage to English
  useEffect(() => {
    if (rawLanguage && !isSupportedLanguage(rawLanguage)) {
      setStoreLanguage('en');
    }
  }, [rawLanguage, setStoreLanguage]);

  const setLanguage = useCallback(
    (code: string) => {
      const safeCode: SupportedLanguage = isSupportedLanguage(code) ? code : 'en';
      setStoreLanguage(safeCode);
    },
    [setStoreLanguage]
  );

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      return getTranslation(language, key, params);
    },
    [language]
  );

  return {
    t,
    language,
    setLanguage,
  };
}

export default useTranslation;
