import type { Locale } from '#i18n'
import { availableLocales, datetimeFormats, pluralRules } from './app/i18n'

type DatetimeFormat = Record<string, Intl.DateTimeFormatOptions>

const DATETIME_FORMAT_BY_LANG = availableLocales.reduce((agg, lang) => {
  agg[lang as Locale] = datetimeFormats

  return agg
}, {} as Record<Locale, DatetimeFormat>)

export default defineI18nConfig(() => ({
  fallbackLocale: 'en-US',
  // The messages list their forms as 1 | 2–4 | 5+ (Czech) and singular | plural (English), which vue-i18n's default
  // rule (0 | 1 | 2+) reads wrong: `$t('general.column', 1)` was "Sloupce", `$t('general.row', 1)` "Rows"
  pluralRules,
  datetimeFormats: DATETIME_FORMAT_BY_LANG,
  warnHtmlInMessage: false,
  missingWarn: false,
  warnHtmlMessage: false,
  fallbackWarn: false,
}))
