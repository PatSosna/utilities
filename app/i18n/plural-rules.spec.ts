import { describe, expect, it } from 'vitest'
import { pluralRules } from './plural-rules'

const FORMS = {
  'cs-CZ': ['Sloupec', 'Sloupce', 'Sloupců'],
  'en-US': ['Column', 'Columns', 'Columns'],
}

function pick(locale: keyof typeof pluralRules, count: number, forms: string[] = FORMS[locale]) {
  return forms[pluralRules[locale](count, forms.length)]
}

describe('pluralRules', () => {
  it('picks the Czech form for 1, 2–4 and 0 or 5+', () => {
    expect([0, 1, 2, 4, 5, 6, 21].map(count => pick('cs-CZ', count)))
      .toEqual(['Sloupců', 'Sloupec', 'Sloupce', 'Sloupce', 'Sloupců', 'Sloupců', 'Sloupců'])
  })

  it('takes the 2–4 form for a Czech fraction', () => {
    expect(pick('cs-CZ', 2.5, ['Hodina', 'Hodiny', 'Hodin'])).toBe('Hodiny')
  })

  it('reads a two-form message as singular | plural', () => {
    expect([0, 1, 2, 7].map(count => pick('cs-CZ', count, ['Soubor', 'Soubory'])))
      .toEqual(['Soubory', 'Soubor', 'Soubory', 'Soubory'])
    expect([0, 1, 2].map(count => pick('en-US', count, ['File', 'Files'])))
      .toEqual(['Files', 'File', 'Files'])
  })

  it('picks the English singular only for 1', () => {
    expect([0, 1, 2, -1].map(count => pick('en-US', count))).toEqual(['Columns', 'Column', 'Columns', 'Column'])
  })
})
