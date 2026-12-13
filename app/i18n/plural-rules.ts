/**
 * Picks the form of a `a | b | c` message for `$t(key, count)`. A two-form
 * message is singular | plural in every locale. With three forms, English is
 * singular | plural | plural and Czech is 1 | 2–4 | 0 and 5+ ("1 sloupec,
 * 3 sloupce, 6 sloupců"); a Czech fraction takes the 2–4 form ("2,5 hodiny")
 */
export const pluralRules = {
  'cs-CZ': (choice: number, choicesLength = 3) => {
    const count = Math.abs(choice)

    if (count === 1) {
      return 0
    }

    if (choicesLength < 3) {
      return 1
    }

    if (!Number.isInteger(count)) {
      return 1
    }

    return count >= 2 && count <= 4 ? 1 : 2
  },
  'en-US': (choice: number) => Math.abs(choice) === 1 ? 0 : 1,
}
