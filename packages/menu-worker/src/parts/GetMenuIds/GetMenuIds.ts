import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { menus } from '../Menus/Menus.ts'

export const getMenuIds = (): readonly number[] => {
  return menus.map((menu) => menu.id)
}

export const getMenuEntries = (id: number, platform: number): readonly MenuEntry[] | Promise<readonly MenuEntry[]> => {
  const menu = menus.find((item) => item.id === id)
  if (!menu) {
    return []
  }
  return menu.getMenuEntries(platform)
}
