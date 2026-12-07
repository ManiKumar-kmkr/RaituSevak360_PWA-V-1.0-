import { getTranslation, isSupportedLanguage, SUPPORTED_LANGUAGES, SupportedLanguage } from '../lib/i18n';
import en from '../locales/en.json';
import te from '../locales/te.json';
import hi from '../locales/hi.json';

describe('Localization System & Supported Languages Restriction', () => {
  test('strictly supports only English, Telugu, and Hindi', () => {
    expect(SUPPORTED_LANGUAGES).toHaveLength(3);
    const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
    expect(codes).toEqual(['en', 'te', 'hi']);
  });

  test('isSupportedLanguage validates only en, te, and hi', () => {
    expect(isSupportedLanguage('en')).toBe(true);
    expect(isSupportedLanguage('te')).toBe(true);
    expect(isSupportedLanguage('hi')).toBe(true);

    // Unsupported languages must return false
    expect(isSupportedLanguage('ta')).toBe(false);
    expect(isSupportedLanguage('kn')).toBe(false);
    expect(isSupportedLanguage('mr')).toBe(false);
    expect(isSupportedLanguage('bn')).toBe(false);
    expect(isSupportedLanguage('gu')).toBe(false);
    expect(isSupportedLanguage('fr')).toBe(false);
    expect(isSupportedLanguage('')).toBe(false);
    expect(isSupportedLanguage(undefined)).toBe(false);
    expect(isSupportedLanguage(null)).toBe(false);
  });

  test('getTranslation works correctly in all 3 supported languages', () => {
    // English
    expect(getTranslation('en', 'common.appName')).toBe('RaituSevak360');
    expect(getTranslation('en', 'login.welcomeTitle')).toBe('Welcome Back');
    expect(getTranslation('en', 'login.signInButton')).toBe('Sign In');
    expect(getTranslation('en', 'login.continueWithGoogle')).toBe('Continue with Google');

    // Telugu
    expect(getTranslation('te', 'common.appName')).toBe('రైతుసేవక్360');
    expect(getTranslation('te', 'login.welcomeTitle')).toBe('తిరిగి స్వాగతం');
    expect(getTranslation('te', 'login.continueWithGoogle')).toBe('Google తో కొనసాగండి');

    // Hindi
    expect(getTranslation('hi', 'common.appName')).toBe('रैतुसेवक360');
    expect(getTranslation('hi', 'login.welcomeTitle')).toBe('वापस स्वागत है');
    expect(getTranslation('hi', 'login.continueWithGoogle')).toBe('Google के साथ जारी रखें');
  });

  test('unsupported locale safely falls back to English', () => {
    expect(getTranslation('ta', 'login.signInButton')).toBe('Sign In');
    expect(getTranslation('kn', 'login.signInButton')).toBe('Sign In');
    expect(getTranslation('mr', 'login.signInButton')).toBe('Sign In');
    expect(getTranslation('random_lang', 'login.signInButton')).toBe('Sign In');
  });

  test('verifies 100% key parity across en.json, te.json, and hi.json', () => {
    function getLeafKeys(obj: Record<string, unknown>, prefix = ''): string[] {
      let keys: string[] = [];
      for (const k of Object.keys(obj)) {
        const full = prefix ? `${prefix}.${k}` : k;
        const val = obj[k];
        if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
          keys = keys.concat(getLeafKeys(val as Record<string, unknown>, full));
        } else {
          keys.push(full);
        }
      }
      return keys;
    }

    const enKeys = getLeafKeys(en as Record<string, unknown>).sort();
    const teKeys = getLeafKeys(te as Record<string, unknown>).sort();
    const hiKeys = getLeafKeys(hi as Record<string, unknown>).sort();

    expect(teKeys).toEqual(enKeys);
    expect(hiKeys).toEqual(enKeys);
  });

  test('ensures Mobile+Password and Google OAuth UI text exists across all 3 languages', () => {
    const langs: SupportedLanguage[] = ['en', 'te', 'hi'];
    for (const lang of langs) {
      expect(getTranslation(lang, 'login.welcomeTitle')).toBeTruthy();
      expect(getTranslation(lang, 'login.mobileLabel')).toBeTruthy();
      expect(getTranslation(lang, 'login.passwordLabel')).toBeTruthy();
      expect(getTranslation(lang, 'login.signInButton')).toBeTruthy();
      expect(getTranslation(lang, 'login.continueWithGoogle')).toBeTruthy();
      expect(getTranslation(lang, 'register.nameLabel')).toBeTruthy();
      expect(getTranslation(lang, 'register.mobileLabel')).toBeTruthy();
      expect(getTranslation(lang, 'register.emailLabel')).toBeTruthy();
      expect(getTranslation(lang, 'register.passwordLabel')).toBeTruthy();
      expect(getTranslation(lang, 'register.confirmPasswordLabel')).toBeTruthy();
      expect(getTranslation(lang, 'completeProfile.title')).toBeTruthy();
      expect(getTranslation(lang, 'forgotPassword.title')).toBeTruthy();
    }
  });
});
