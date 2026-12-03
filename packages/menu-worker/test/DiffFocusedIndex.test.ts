import { expect, test } from '@jest/globals'
import type { MenuState } from '../src/parts/MenuState/MenuState.ts'
import * as DiffFocusedIndex from '../src/parts/DiffFocusedIndex/DiffFocusedIndex.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'

const createMenuState = (focusedIndex: number, isMenuOpen: boolean): MenuState => {
  return {
    focusedIndex,
    height: 0,
    isMenuOpen,
    labelFontFamily: '',
    labelFontSize: 0,
    labelFontWeight: 0,
    labelLetterSpacing: 0,
    labelPadding: 0,
    menus: [],
    titleBarEntries: [],
    titleBarHeight: 0,
    uid: 0,
    width: 0,
    x: 0,
    y: 0,
  }
}

test('diffType', () => {
  expect(DiffFocusedIndex.diffType).toBe(DiffType.RenderFocusedIndex)
})

test.each([
  ['same focused index and open state', 0, false, 0, false, true],
  ['different focused index', 0, false, 1, false, false],
  ['different open state', 0, false, 0, true, false],
  ['different focused index and open state', 0, false, 1, true, false],
  ['same focused index and open state with different values', 5, true, 5, true, true],
] as const)('isEqual - %s', (_description, oldIndex, oldOpen, newIndex, newOpen, expected) => {
  const oldState = createMenuState(oldIndex, oldOpen)
  const newState = createMenuState(newIndex, newOpen)
  expect(DiffFocusedIndex.isEqual(oldState, newState)).toBe(expected)
})
