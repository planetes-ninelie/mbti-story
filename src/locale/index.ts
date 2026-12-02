import { createI18n } from 'vue-i18n'

export type AppLocale = 'zh-CN' | 'en'

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN' as AppLocale,
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      home: '首页',
      settings: '设置',
      language: '语言',
      notFound: '页面不存在',
    },
    en: {
      home: 'Home',
      settings: 'Settings',
      language: 'Language',
      notFound: 'Page not found',
    },
  },
})
