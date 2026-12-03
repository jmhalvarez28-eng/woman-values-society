import { createI18n } from 'vue-i18n'
import enMessages from '../assets/i18n/en.js'
import esMessages from '../assets/i18n/es.js'

export default ({ app }) => {
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
      en: enMessages,
      es: esMessages,
    },
    missingWarn: false,
    fallbackWarn: false,
  })

  app.use(i18n)
}
