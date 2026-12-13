import { effectScope, nextTick } from 'vue'
import { describe, expect, it } from 'vitest'

import { useHoverTextScroll } from '../app/composables/useHoverTextScroll'

/** A text element that overflows by 100px and counts writes to `scrollLeft` */
function createText() {
  const el = document.createElement('span')
  let scrollLeft = 0
  const writes: number[] = []

  Object.defineProperties(el, {
    clientWidth: { get: () => 100 },
    scrollWidth: { get: () => 200 },
    scrollLeft: {
      get: () => scrollLeft,
      set: (value: number) => {
        writes.push(value)
        scrollLeft = value
      },
    },
  })
  document.body.append(el)

  return { el, writes }
}

describe('useHoverTextScroll', () => {
  // Virtual lists dispose many rows per scrolled frame; a `scrollLeft` write forces a style recalculation each time
  it('leaves an element that was never hovered untouched when it is disposed', () => {
    const { el, writes } = createText()
    const scope = effectScope()

    scope.run(() => useHoverTextScroll(el))
    scope.stop()

    expect(writes).toEqual([])
    expect(el.getAttribute('style')).toBeNull()
    el.remove()
  })

  it('resets a hovered element when it is disposed', async () => {
    const { el, writes } = createText()
    const scope = effectScope()

    const result = scope.run(() => useHoverTextScroll(el, { respectReducedMotion: false }))
    el.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()

    expect(result?.isOverflowing.value).toBe(true)
    expect(el.hasAttribute('data-hover-text-scroll')).toBe(true)

    scope.stop()

    expect(writes.at(-1)).toBe(0)
    expect(el.hasAttribute('data-hover-text-scroll')).toBe(false)
    expect(el.style.overflowX).toBe('')
    el.remove()
  })
})
