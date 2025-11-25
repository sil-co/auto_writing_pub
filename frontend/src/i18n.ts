import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
    .use(HttpApi) // Load translation files
    .use(LanguageDetector) // Detect the user's browser language
    .use(initReactI18next) // Enable i18n usage in React
    .init({
        supportedLngs: ['en', 'zh', 'hi', 'es', 'bn', 'fr', 'ru', 'pt', 'id', 'de', 'ja', 'ko'], // Supported languages
        fallbackLng: 'en', // Default language if the target language is not found
        detection: {
            order: ['localStorage', 'cookie', 'navigator'], // Language detection order
            caches: ['localStorage', 'cookie'] // Where detected language is stored
        },
        backend: {
            loadPath: '/locales/{{lng}}/translation.json' // Path to translation files
        },
        react: {
            useSuspense: false // Disable Suspense
        }
    });

export default i18n;
