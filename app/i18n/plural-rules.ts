/** Czech 1 | 2–4 | 0 and 5+ ("1 sloupec, 3 sloupce, 6 sloupců"); a fraction takes the 2–4 form ("2,5 hodiny") */
function czechForm(count: number) {
  if (count === 1) {
    return 0
  }

  return !Number.isInteger(count) || (count >= 2 && count <= 4) ? 1 : 2
}

/**
 * Picks the form of a `a | b | c` message for `$t(key, count)`. A two-form message is singular | plural in every
 * locale. Three English forms are zero | one | many ("No seats left | 1 seat left | {n} seats left"), as vue-i18n
 * reads them. Three Czech forms are 1 | 2–4 | 0 and 5+, and a fourth in front adds the zero case
 * ("Žádné volné místo | 1 volné místo | {n} volná místa | {n} volných míst")
 */
export const pluralRules = {
  'cs-CZ': (choice: number, choicesLength = 3) => {
    const count = Math.abs(choice)

    if (choicesLength < 3) {
      return count === 1 ? 0 : 1
    }

    if (choicesLength >= 4) {
      return count === 0 ? 0 : 1 + czechForm(count)
    }

    return czechForm(count)
  },
  'en-US': (choice: number, choicesLength = 2) => {
    const count = Math.abs(choice)

    if (choicesLength >= 3) {
      return count === 0 ? 0 : count === 1 ? 1 : 2
    }

    return count === 1 ? 0 : 1
  },
}
