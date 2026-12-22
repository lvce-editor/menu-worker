import { expect, jest, test } from '@jest/globals'

jest.unstable_mockModule('../src/parts/GetMenuMeasuredWidth/GetMenuMeasuredWidth.ts', () => {
  return {
    getMenuMeasuredWidth: jest.fn(() => 150),
  }
})

const GetMenuBounds = await import('../src/parts/GetMenuBounds/GetMenuBounds.ts')

const viewport = { height: 400, width: 500, x: 600, y: 80 }
const items = [{ flags: 0, label: 'Sign Out' }]

test('keeps a menu beside its target within the owning viewport', async () => {
  expect(await GetMenuBounds.getMenuBounds({ items, viewport, x: 700, y: 120 })).toStrictEqual({
    height: 34,
    width: 150,
    x: 700,
    y: 120,
  })
})

test('positions a menu to the left and above a target near the bottom right edge', async () => {
  expect(await GetMenuBounds.getMenuBounds({ items, viewport, x: 1090, y: 470 })).toStrictEqual({
    height: 34,
    width: 150,
    x: 935,
    y: 436,
  })
})

test('clamps to the owning viewport, including when the menu is larger than it', async () => {
  const bounds = await GetMenuBounds.getMenuBounds({ items, viewport: { ...viewport, height: 20, width: 100 }, x: 610, y: 90 })
  expect(bounds.x).toBe(600)
  expect(bounds.y).toBe(80)
})

test('positions a dropdown below its target', async () => {
  const bounds = await GetMenuBounds.getMenuBounds({ items, openBelow: true, viewport, x: 1090, y: 470 })
  expect(bounds.x).toBe(935)
  expect(bounds.y).toBe(470)
})

test('uses refreshed viewport dimensions after a divider move', async () => {
  const resized = { height: 300, width: 200, x: 900, y: 100 }
  const bounds = await GetMenuBounds.getMenuBounds({ items, viewport: resized, x: 1000, y: 390 })
  expect(bounds.x).toBe(900)
  expect(bounds.y).toBe(356)
})
