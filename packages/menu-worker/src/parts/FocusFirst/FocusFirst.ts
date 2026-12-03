import type { OpenMenu } from '../InternalMenuState/InternalMenuState.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { canBeFocused } from '../CanBeFocused/CanBeFocused.ts'
import { focusIndex } from '../FocusIndex/FocusIndex.ts'
import { getAll, getCount } from '../InternalMenuState/InternalMenuState.ts'
import * as Logger from '../Logger/Logger.ts'

export const getCurrentMenu = (): OpenMenu | undefined => {
  if (getCount() === 0) {
    Logger.warn('menu not available')
  }
  return getAll().at(-1)
}

export const getIndexToFocusNextStartingAt = (items: readonly Pick<MenuEntry, 'flags'>[], startIndex: number): number => {
  for (let i = startIndex; i < startIndex + items.length; i++) {
    const index = i % items.length
    const item = items[index]
    if (canBeFocused(item)) {
      return index
    }
  }
  return -1
}

export const getIndexToFocusFirst = (items: readonly Pick<MenuEntry, 'flags'>[]): number => {
  return getIndexToFocusNextStartingAt(items, 0)
}

export const focusFirst = async (): Promise<void> => {
  const menu = getCurrentMenu()
  if (!menu) {
    return
  }
  const indexToFocus = getIndexToFocusFirst(menu.items)
  await focusIndex(menu, indexToFocus)
}
