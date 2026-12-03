import { MenuItemFlags } from '@lvce-editor/constants'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'

export const canBeFocused = (item: Pick<MenuEntry, 'flags'>): boolean => {
  switch (item.flags) {
    case MenuItemFlags.Disabled:
    case MenuItemFlags.Separator:
      return false
    default:
      return true
  }
}
