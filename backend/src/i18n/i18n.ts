import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
const path = require('path');

i18next
    .use(Backend)
    .init({
        fallbackLng: 'en',
        supportedLngs: ['en', 'zh', 'hi', 'es', 'bn', 'fr', 'ru', 'pt', 'id', 'de', 'ja', 'ko'],
        backend: {
            loadPath: path.join(__dirname, '..', '..', 'locales', '{{lng}}', 'translation.json'),
        },
    });

export { i18next };
